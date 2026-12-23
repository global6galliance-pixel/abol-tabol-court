import { useCallback, useEffect, useRef, useState } from 'react';
import { CharacterExpression, CharacterId } from '../characters/characterTypes';
import {
  AnimationTriggerState,
  DialoguePerformanceIntent,
  MouthViseme,
} from '../characters/puppetRigTypes';
import { RigCommandOverrides } from '../characters/puppetController';
import { AudioPreferences, getEffectiveDialogueVolume } from './audioPreferences';
import { DialogueSequence, DialogueTurn } from './dialogueTypes';
import { SPEECH_VISEME_INTERVAL_MS, buildVisemeTimeline } from './lipSync';
import { VoicePlaybackMode, voiceEngine } from './voiceEngine';

interface UseDialogueSequenceParams {
  sequence: DialogueSequence;
  audioPrefs: AudioPreferences;
  hasUserInteracted: boolean;
  isMotionPaused: boolean;
  triggerDialogueEvent: (
    characterId: CharacterId,
    intent: DialoguePerformanceIntent,
    overrides?: RigCommandOverrides
  ) => void;
  setCharacterAnimation: (
    characterId: CharacterId,
    state: AnimationTriggerState,
    overrides?: RigCommandOverrides
  ) => void;
  setCharacterMouthViseme: (
    characterId: CharacterId,
    viseme: MouthViseme
  ) => void;
  settleCharacterSpeaking: (characterId: CharacterId) => void;
  settleAllSpeaking: (exceptCharacterId?: CharacterId) => void;
}

interface SequenceCursorState {
  sequenceId: string;
  turnIndex: number;
  replayNonce: number;
  settledBySkip: boolean;
}

interface ActiveVisemeContext {
  sessionId: number;
  speaker: CharacterId;
  frames: MouthViseme[];
  frameCursor: number;
  active: boolean;
}

const INTER_TURN_PAUSE_MS = 350;

function mapExpressionToRigFacial(
  emotion: CharacterExpression
): RigCommandOverrides {
  switch (emotion) {
    case 'angry':
      return { facialExpression: 'ANGRY', poseVariant: 'demand-hand' };
    case 'shocked':
      return { facialExpression: 'SHOCKED' };
    case 'amused':
    case 'excited':
    case 'announcing':
    case 'overconfident':
      return { facialExpression: 'HAPPY' };
    case 'suspicious':
      return { facialExpression: 'SUSPICIOUS' };
    case 'facepalm':
      return { facialExpression: 'EMBARRASSED', poseVariant: 'facepalm' };
    case 'confused':
      return { facialExpression: 'CONFUSED' };
    case 'nervous':
      return { facialExpression: 'WORRIED' };
    case 'pleading':
      return { facialExpression: 'PLEADING' };
    case 'alert':
    case 'neutral':
    default:
      return { facialExpression: 'NEUTRAL' };
  }
}

export function useDialogueSequence({
  sequence,
  audioPrefs,
  hasUserInteracted,
  isMotionPaused,
  triggerDialogueEvent,
  setCharacterAnimation,
  setCharacterMouthViseme,
  settleCharacterSpeaking,
  settleAllSpeaking,
}: UseDialogueSequenceParams) {
  const [cursor, setCursor] = useState<SequenceCursorState>(() => ({
    sequenceId: sequence.sequenceId,
    turnIndex: 0,
    replayNonce: 0,
    settledBySkip: false,
  }));
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSequenceComplete, setIsSequenceComplete] = useState(
    sequence.turns.length === 0
  );
  const [playbackMode, setPlaybackMode] =
    useState<VoicePlaybackMode>('silent-visual');
  const [hasBengaliVoice, setHasBengaliVoice] = useState<boolean>(() =>
    voiceEngine.hasBengaliSpeechSupport()
  );

  // Synchronously resolve effective cursor for the current sequenceId
  // so there is zero 1-frame stale turnIndex flash when switching sequences.
  const isMatchingSequence = cursor.sequenceId === sequence.sequenceId;
  const maxTurnIndex = Math.max(0, sequence.turns.length - 1);
  const effectiveTurnIndex = isMatchingSequence
    ? Math.min(cursor.turnIndex, maxTurnIndex)
    : 0;
  const effectiveReplayNonce = isMatchingSequence ? cursor.replayNonce : 0;
  const effectiveSettled = isMatchingSequence ? cursor.settledBySkip : false;

  const visemeTimerRef = useRef<number | null>(null);
  const advanceTimerRef = useRef<number | null>(null);
  const activeSessionRef = useRef<number>(0);
  const activeSpeakerRef = useRef<CharacterId | null>(null);
  const activeVisemeContextRef = useRef<ActiveVisemeContext | null>(null);

  // Latest-value refs so ordinary React rerenders or callback changes never interrupt active audio
  const sequenceRef = useRef<DialogueSequence>(sequence);
  const audioPrefsRef = useRef<AudioPreferences>(audioPrefs);
  const hasUserInteractedRef = useRef<boolean>(hasUserInteracted);
  const isMotionPausedRef = useRef<boolean>(isMotionPaused);
  const triggerDialogueEventRef = useRef(triggerDialogueEvent);
  const setCharacterAnimationRef = useRef(setCharacterAnimation);
  const setCharacterMouthVisemeRef = useRef(setCharacterMouthViseme);
  const settleCharacterSpeakingRef = useRef(settleCharacterSpeaking);
  const settleAllSpeakingRef = useRef(settleAllSpeaking);

  sequenceRef.current = sequence;
  audioPrefsRef.current = audioPrefs;
  hasUserInteractedRef.current = hasUserInteracted;
  isMotionPausedRef.current = isMotionPaused;
  triggerDialogueEventRef.current = triggerDialogueEvent;
  setCharacterAnimationRef.current = setCharacterAnimation;
  setCharacterMouthVisemeRef.current = setCharacterMouthViseme;
  settleCharacterSpeakingRef.current = settleCharacterSpeaking;
  settleAllSpeakingRef.current = settleAllSpeaking;

  const clearVisemeTimer = useCallback(() => {
    if (visemeTimerRef.current !== null) {
      window.clearInterval(visemeTimerRef.current);
      visemeTimerRef.current = null;
    }
  }, []);

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  const clearAllTimers = useCallback(() => {
    clearVisemeTimer();
    clearAdvanceTimer();
  }, [clearVisemeTimer, clearAdvanceTimer]);

  const startVisemeLoop = useCallback(
    (ctx: ActiveVisemeContext) => {
      clearVisemeTimer();
      if (!ctx.active || isMotionPausedRef.current) return;
      if (activeSessionRef.current !== ctx.sessionId) return;

      const firstViseme = ctx.frames[ctx.frameCursor] ?? 'ah';
      setCharacterMouthVisemeRef.current(ctx.speaker, firstViseme);

      visemeTimerRef.current = window.setInterval(() => {
        if (!ctx.active || activeSessionRef.current !== ctx.sessionId) {
          clearVisemeTimer();
          return;
        }
        ctx.frameCursor = (ctx.frameCursor + 1) % ctx.frames.length;
        setCharacterMouthVisemeRef.current(
          ctx.speaker,
          ctx.frames[ctx.frameCursor] ?? 'ah'
        );
      }, SPEECH_VISEME_INTERVAL_MS);
    },
    [clearVisemeTimer]
  );

  // Preload manifest & monitor browser voice list availability once on mount
  useEffect(() => {
    voiceEngine.preloadManifest().catch(() => {});
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const updateVoices = () => {
      setHasBengaliVoice(voiceEngine.hasBengaliSpeechSupport());
    };
    updateVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', updateVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', updateVoices);
    };
  }, []);

  // Sync cursor state whenever sequenceId changes
  useEffect(() => {
    setCursor((prev) => {
      if (prev.sequenceId === sequence.sequenceId) return prev;
      return {
        sequenceId: sequence.sequenceId,
        turnIndex: 0,
        replayNonce: 0,
        settledBySkip: false,
      };
    });
  }, [sequence.sequenceId]);

  // Adjust active voice volume or switch cleanly to silent caption pacing on mute/voice-off mid-line
  useEffect(() => {
    const effectiveVolume = hasUserInteractedRef.current
      ? getEffectiveDialogueVolume(audioPrefs)
      : 0;
    voiceEngine.updateActivePlayback({
      effectiveVolume,
      voiceEnabled: audioPrefs.voiceEnabled,
      muted: audioPrefs.muted,
    });
  }, [
    audioPrefs.muted,
    audioPrefs.voiceEnabled,
    audioPrefs.masterVolume,
    audioPrefs.dialogueVolume,
  ]);

  // Pause or resume mouth viseme interval cleanly if motion preference/tab visibility changes
  useEffect(() => {
    const ctx = activeVisemeContextRef.current;
    if (!ctx || !ctx.active) return;

    if (isMotionPaused) {
      clearVisemeTimer();
      setCharacterMouthVisemeRef.current(ctx.speaker, 'rest');
    } else {
      startVisemeLoop(ctx);
    }
  }, [isMotionPaused, clearVisemeTimer, startVisemeLoop]);

  const currentTurn: DialogueTurn | null =
    sequence.turns[effectiveTurnIndex] ?? null;

  const turnExecutionKey = `${sequence.sequenceId}::${effectiveTurnIndex}::${
    currentTurn?.id ?? 'none'
  }::${effectiveReplayNonce}::${effectiveSettled ? 'skip' : 'play'}`;

  // Execute only when the active turn identity, replay nonce, or skip status changes.
  // Unrelated React state rerenders (sliders, inputs, jury votes, callback identities) never restart playback.
  useEffect(() => {
    clearAllTimers();
    activeSessionRef.current += 1;
    const sessionId = activeSessionRef.current;
    let disposed = false;

    const seq = sequenceRef.current;
    const turn = seq.turns[effectiveTurnIndex] ?? null;

    if (!turn || effectiveSettled) {
      activeVisemeContextRef.current = null;
      activeSpeakerRef.current = null;
      voiceEngine.stop();
      settleAllSpeakingRef.current();
      setIsSpeaking(false);
      setIsSequenceComplete(true);
      return () => {
        disposed = true;
        activeSessionRef.current += 1;
        clearAllTimers();
      };
    }

    const speaker = turn.speaker;
    activeSpeakerRef.current = speaker;
    setIsSequenceComplete(false);
    setIsSpeaking(false);

    // Ensure no two characters are ever left in a speaking state simultaneously
    settleAllSpeakingRef.current(speaker);
    // Keep mouth closed until actual speech/presentation begins (`onStart`)
    setCharacterMouthVisemeRef.current(speaker, 'rest');

    const visemeFrames = buildVisemeTimeline(turn.text);
    const visemeCtx: ActiveVisemeContext = {
      sessionId,
      speaker,
      frames: visemeFrames,
      frameCursor: 0,
      active: false,
    };
    activeVisemeContextRef.current = visemeCtx;

    const effectiveVolume = hasUserInteractedRef.current
      ? getEffectiveDialogueVolume(audioPrefsRef.current)
      : 0;

    voiceEngine
      .playDialogueLine({
        speaker,
        text: turn.text,
        voiceAssetId: turn.voiceAssetId,
        voiceAssetPath: turn.voiceAssetPath,
        canUsePrerecordedAudio: turn.canUsePrerecordedAudio,
        effectiveVolume,
        fallbackDurationMs: turn.durationMs,
        onStart: (mode) => {
          if (disposed || activeSessionRef.current !== sessionId) return;

          setPlaybackMode(mode);
          setIsSpeaking(true);

          const facialOverrides = mapExpressionToRigFacial(turn.emotion);
          triggerDialogueEventRef.current(speaker, turn.dialogueIntent, {
            ...facialOverrides,
            mouthViseme: 'rest',
            settleAfterMs: null,
            force: true,
          });

          // Apply non-speaking listening/supporting cues to other cast members
          if (turn.reactionToOthers) {
            (Object.keys(turn.reactionToOthers) as CharacterId[]).forEach(
              (otherId) => {
                if (otherId === speaker) return;
                const cue = turn.reactionToOthers?.[otherId];
                if (!cue) return;
                const cueBody = cue.bodyBehaviour ?? 'HEAD_TILT';
                setCharacterAnimationRef.current(otherId, cueBody, {
                  facialExpression: cue.facialExpression,
                  eyeGaze: cue.eyeGaze,
                  poseVariant: cue.poseVariant,
                  dialogueIntent:
                    cueBody === 'BREATHING' || cueBody === 'IDLE'
                      ? 'LISTENING'
                      : 'REACTING',
                  mouthViseme: 'rest',
                  settleAfterMs: 1400,
                  force: true,
                });
              }
            );
          }

          visemeCtx.active = true;
          startVisemeLoop(visemeCtx);
        },
        onComplete: () => {
          if (disposed || activeSessionRef.current !== sessionId) return;

          visemeCtx.active = false;
          if (activeVisemeContextRef.current?.sessionId === sessionId) {
            activeVisemeContextRef.current = null;
          }
          clearVisemeTimer();
          settleCharacterSpeakingRef.current(speaker);
          setIsSpeaking(false);

          const latestSeq = sequenceRef.current;
          if (effectiveTurnIndex < latestSeq.turns.length - 1) {
            clearAdvanceTimer();
            advanceTimerRef.current = window.setTimeout(() => {
              if (disposed || activeSessionRef.current !== sessionId) return;
              setCursor((prev) => {
                if (prev.sequenceId !== latestSeq.sequenceId) return prev;
                const nextIdx = prev.turnIndex + 1;
                if (nextIdx >= latestSeq.turns.length) return prev;
                return {
                  sequenceId: latestSeq.sequenceId,
                  turnIndex: nextIdx,
                  replayNonce: 0,
                  settledBySkip: false,
                };
              });
            }, INTER_TURN_PAUSE_MS);
          } else {
            setIsSequenceComplete(true);
          }
        },
      })
      .catch(() => {
        if (disposed || activeSessionRef.current !== sessionId) return;
        visemeCtx.active = false;
        clearVisemeTimer();
        settleCharacterSpeakingRef.current(speaker);
        setIsSpeaking(false);
      });

    return () => {
      disposed = true;
      visemeCtx.active = false;
      activeSessionRef.current += 1;
      clearAllTimers();
      voiceEngine.stop();
      settleCharacterSpeakingRef.current(speaker);
      activeSpeakerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turnExecutionKey]);

  // Final cleanup safety on unmount
  useEffect(() => {
    return () => {
      activeSessionRef.current += 1;
      activeVisemeContextRef.current = null;
      clearAllTimers();
      voiceEngine.stop();
      settleAllSpeakingRef.current();
    };
  }, [clearAllTimers]);

  const nextTurn = useCallback(() => {
    const seq = sequenceRef.current;
    const total = seq.turns.length;
    if (total === 0) return;

    clearAllTimers();
    activeSessionRef.current += 1;
    if (activeVisemeContextRef.current) {
      activeVisemeContextRef.current.active = false;
    }
    voiceEngine.stop();
    settleAllSpeakingRef.current();
    setIsSpeaking(false);

    setCursor((prev) => {
      const currentIdx = prev.sequenceId === seq.sequenceId ? prev.turnIndex : 0;
      if (currentIdx < total - 1) {
        return {
          sequenceId: seq.sequenceId,
          turnIndex: currentIdx + 1,
          replayNonce: 0,
          settledBySkip: false,
        };
      }
      setIsSequenceComplete(true);
      return {
        sequenceId: seq.sequenceId,
        turnIndex: total - 1,
        replayNonce: prev.replayNonce,
        settledBySkip: true,
      };
    });
  }, [clearAllTimers]);

  const skipSequence = useCallback(() => {
    const seq = sequenceRef.current;
    const total = seq.turns.length;
    if (total === 0) return;

    clearAllTimers();
    activeSessionRef.current += 1;
    if (activeVisemeContextRef.current) {
      activeVisemeContextRef.current.active = false;
    }
    voiceEngine.stop();
    settleAllSpeakingRef.current();
    setIsSpeaking(false);
    setIsSequenceComplete(true);

    setCursor({
      sequenceId: seq.sequenceId,
      turnIndex: total - 1,
      replayNonce: 0,
      settledBySkip: true,
    });
  }, [clearAllTimers]);

  const replayCurrentTurn = useCallback(() => {
    const seq = sequenceRef.current;
    const total = seq.turns.length;
    if (total === 0) return;

    clearAllTimers();
    activeSessionRef.current += 1;
    if (activeVisemeContextRef.current) {
      activeVisemeContextRef.current.active = false;
    }
    voiceEngine.stop();
    settleAllSpeakingRef.current();
    setIsSequenceComplete(false);

    setCursor((prev) => {
      const isSame = prev.sequenceId === seq.sequenceId;
      const currentIdx = isSame
        ? Math.min(prev.turnIndex, Math.max(0, total - 1))
        : 0;
      return {
        sequenceId: seq.sequenceId,
        turnIndex: currentIdx,
        replayNonce: (isSame ? prev.replayNonce : 0) + 1,
        settledBySkip: false,
      };
    });
  }, [clearAllTimers]);

  const replaySequence = useCallback(() => {
    const seq = sequenceRef.current;
    const total = seq.turns.length;
    if (total === 0) return;

    clearAllTimers();
    activeSessionRef.current += 1;
    if (activeVisemeContextRef.current) {
      activeVisemeContextRef.current.active = false;
    }
    voiceEngine.stop();
    settleAllSpeakingRef.current();
    setIsSequenceComplete(false);

    setCursor((prev) => ({
      sequenceId: seq.sequenceId,
      turnIndex: 0,
      replayNonce: (prev.sequenceId === seq.sequenceId ? prev.replayNonce : 0) + 1,
      settledBySkip: false,
    }));
  }, [clearAllTimers]);

  return {
    currentTurn,
    turnIndex: effectiveTurnIndex,
    totalTurns: sequence.turns.length,
    isSpeaking,
    isSequenceComplete,
    playbackMode,
    hasBengaliVoice,
    nextTurn,
    skipSequence,
    replayCurrentTurn,
    replaySequence,
  };
}

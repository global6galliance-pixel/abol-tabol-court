import { useCallback, useEffect, useRef, useState } from 'react';
import { CharacterId } from './characterTypes';
import {
  CHARACTER_BLINK_CADENCES,
  RigCommandOverrides,
  createInitialRigMap,
  setCharacterAnimationInMap,
  setCharacterDialogueEventInMap,
  setCharacterMouthVisemeInMap,
  settleAllSpeakingInMap,
  settleCharacterBodyToIdle,
  settleCharacterSpeakingInMap,
} from './puppetController';
import {
  AnimationTriggerState,
  DialoguePerformanceIntent,
  MouthViseme,
  SceneRigMap,
} from './puppetRigTypes';

const ALL_CHARACTER_IDS: CharacterId[] = [
  'judge',
  'announcer',
  'bailiff',
  'defendant',
];

function computeNextBlinkDelay(id: CharacterId, isInitial: boolean): number {
  const spec = CHARACTER_BLINK_CADENCES[id];
  const spread = spec.maxIntervalMs - spec.minIntervalMs;
  const jitter = Math.round(Math.random() * spread);
  return isInitial
    ? spec.minIntervalMs + spec.initialOffsetMs + Math.round(jitter * 0.5)
    : spec.minIntervalMs + jitter;
}

export function usePuppetAnimationController(initialMap?: SceneRigMap) {
  const [rigMap, setRigMap] = useState<SceneRigMap>(
    () => initialMap ?? createInitialRigMap()
  );
  const [isPageHidden, setIsPageHidden] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    () =>
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );

  const settleTimersRef = useRef<Partial<Record<CharacterId, number>>>({});
  const blinkWaitTimersRef = useRef<Partial<Record<CharacterId, number>>>({});
  const blinkEndTimersRef = useRef<Partial<Record<CharacterId, number>>>({});

  const clearSettleTimer = useCallback((characterId: CharacterId) => {
    const existing = settleTimersRef.current[characterId];
    if (existing) {
      window.clearTimeout(existing);
      delete settleTimersRef.current[characterId];
    }
  }, []);

  const scheduleSettleTimer = useCallback(
    (characterId: CharacterId, settleAfterMs: number | null) => {
      clearSettleTimer(characterId);
      if (settleAfterMs && settleAfterMs > 0) {
        settleTimersRef.current[characterId] = window.setTimeout(() => {
          setRigMap((prev) => settleCharacterBodyToIdle(prev, characterId));
          delete settleTimersRef.current[characterId];
        }, settleAfterMs);
      }
    },
    [clearSettleTimer]
  );

  const setCharacterAnimation = useCallback(
    (
      characterId: CharacterId,
      state: AnimationTriggerState,
      overrides?: RigCommandOverrides
    ) => {
      setRigMap((prev) => {
        const next = setCharacterAnimationInMap(
          prev,
          characterId,
          state,
          overrides
        );
        if (next === prev) return prev;
        scheduleSettleTimer(characterId, next[characterId].settleAfterMs);
        return next;
      });
    },
    [scheduleSettleTimer]
  );

  const triggerDialogueEvent = useCallback(
    (
      characterId: CharacterId,
      intent: DialoguePerformanceIntent,
      overrides?: RigCommandOverrides
    ) => {
      setRigMap((prev) => {
        const next = setCharacterDialogueEventInMap(
          prev,
          characterId,
          intent,
          overrides
        );
        if (next === prev) return prev;
        scheduleSettleTimer(characterId, next[characterId].settleAfterMs);
        return next;
      });
    },
    [scheduleSettleTimer]
  );

  const applyRigMap = useCallback(
    (nextMap: SceneRigMap) => {
      ALL_CHARACTER_IDS.forEach((id) => {
        scheduleSettleTimer(id, nextMap[id].settleAfterMs);
      });
      setRigMap(nextMap);
    },
    [scheduleSettleTimer]
  );

  const resetAllRigs = useCallback(() => {
    ALL_CHARACTER_IDS.forEach(clearSettleTimer);
    setRigMap(createInitialRigMap());
  }, [clearSettleTimer]);

  const setCharacterMouthViseme = useCallback(
    (characterId: CharacterId, viseme: MouthViseme) => {
      setRigMap((prev) => setCharacterMouthVisemeInMap(prev, characterId, viseme));
    },
    []
  );

  const settleCharacterSpeaking = useCallback(
    (characterId: CharacterId) => {
      clearSettleTimer(characterId);
      setRigMap((prev) => settleCharacterSpeakingInMap(prev, characterId));
    },
    [clearSettleTimer]
  );

  const settleAllSpeaking = useCallback(
    (exceptCharacterId?: CharacterId) => {
      ALL_CHARACTER_IDS.forEach((id) => {
        if (id !== exceptCharacterId) {
          clearSettleTimer(id);
        }
      });
      setRigMap((prev) => settleAllSpeakingInMap(prev, exceptCharacterId));
    },
    [clearSettleTimer]
  );

  // Listen to page visibility & reduced-motion media changes cleanly
  useEffect(() => {
    if (typeof document === 'undefined' || typeof window === 'undefined') {
      return;
    }

    const handleVisibility = () => {
      setIsPageHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery?.addEventListener?.('change', handleMotionChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      mediaQuery?.removeEventListener?.('change', handleMotionChange);
    };
  }, []);

  // Natural asynchronous blinking per character (paused when tab hidden or reduced-motion)
  useEffect(() => {
    if (isPageHidden || prefersReducedMotion) {
      setRigMap((prev) => {
        let changed = false;
        const next = { ...prev };
        for (const id of ALL_CHARACTER_IDS) {
          if (prev[id].isBlinking) {
            next[id] = { ...prev[id], isBlinking: false };
            changed = true;
          }
        }
        return changed ? next : prev;
      });
      return;
    }

    let cancelled = false;

    const scheduleBlinkForCharacter = (id: CharacterId, isInitial: boolean) => {
      if (cancelled) return;
      const waitMs = computeNextBlinkDelay(id, isInitial);
      blinkWaitTimersRef.current[id] = window.setTimeout(() => {
        if (cancelled) return;

        setRigMap((prev) => {
          if (
            prev[id].facialExpression === 'SHOCKED' &&
            id !== 'defendant'
          ) {
            return prev;
          }
          return {
            ...prev,
            [id]: { ...prev[id], isBlinking: true },
          };
        });

        blinkEndTimersRef.current[id] = window.setTimeout(() => {
          if (cancelled) return;
          setRigMap((prev) => ({
            ...prev,
            [id]: { ...prev[id], isBlinking: false },
          }));
          scheduleBlinkForCharacter(id, false);
        }, CHARACTER_BLINK_CADENCES[id].durationMs);
      }, waitMs);
    };

    ALL_CHARACTER_IDS.forEach((id) => scheduleBlinkForCharacter(id, true));

    return () => {
      cancelled = true;
      ALL_CHARACTER_IDS.forEach((id) => {
        const w = blinkWaitTimersRef.current[id];
        if (w) {
          window.clearTimeout(w);
          delete blinkWaitTimersRef.current[id];
        }
        const e = blinkEndTimersRef.current[id];
        if (e) {
          window.clearTimeout(e);
          delete blinkEndTimersRef.current[id];
        }
      });
    };
  }, [isPageHidden, prefersReducedMotion]);

  // Clean up settle timers on unmount
  useEffect(() => {
    return () => {
      ALL_CHARACTER_IDS.forEach(clearSettleTimer);
    };
  }, [clearSettleTimer]);

  return {
    rigMap,
    setCharacterAnimation,
    triggerDialogueEvent,
    setCharacterMouthViseme,
    settleCharacterSpeaking,
    settleAllSpeaking,
    applyRigMap,
    resetAllRigs,
    isPaused: isPageHidden || prefersReducedMotion,
  };
}

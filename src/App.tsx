/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import {
  AudioPreferences,
  loadAudioPreferences,
  saveAudioPreferences,
} from './dialogue/audioPreferences';
import {
  CompletedCaseRecord,
  INITIAL_HALL_OF_SHAME,
} from './engine/comedyEngine';
import { soundFX } from './engine/soundEffects';
import { HallOfShameView } from './components/HallOfShameView';
import { LawBookView } from './components/LawBookView';
import { TrialStage, TrialStep } from './components/TrialStage';

type AppTab = 'COURTROOM' | 'HALL_OF_SHAME' | 'LAW_BOOK';

const STORAGE_KEY = 'abol_tabol_hall_of_shame_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('COURTROOM');
  const [trialStep, setTrialStep] = useState<TrialStep>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'REGISTER_CRIME';
    }
    return 'TITLE_MENU';
  });
  const [audioPrefs, setAudioPrefs] = useState<AudioPreferences>(() =>
    loadAudioPreferences()
  );
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [prefillCrime, setPrefillCrime] = useState('');
  const [inspectedRecord, setInspectedRecord] =
    useState<CompletedCaseRecord | null>(null);
  const [trialResetNonce, setTrialResetNonce] = useState(0);

  const [hallOfShame, setHallOfShame] = useState<CompletedCaseRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to seeded precedents
    }
    return INITIAL_HALL_OF_SHAME;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(hallOfShame));
    } catch {
      // Ignore storage quota errors
    }
  }, [hallOfShame]);

  useEffect(() => {
    soundFX.setMuted(audioPrefs.muted);
    soundFX.setMasterVolume(audioPrefs.masterVolume);
    soundFX.setMusicEnabled(audioPrefs.musicEnabled);
    saveAudioPreferences(audioPrefs);
  }, [audioPrefs]);

  useEffect(() => {
    if (!hasUserInteracted) return;
    if (!audioPrefs.muted && audioPrefs.musicEnabled) {
      soundFX.startMusic();
    } else {
      soundFX.stopMusic();
    }
  }, [hasUserInteracted, audioPrefs.muted, audioPrefs.musicEnabled, audioPrefs.masterVolume]);

  useEffect(() => {
    return () => {
      soundFX.setCharacterSpeaking(false);
      soundFX.stopMusic();
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || hasUserInteracted) return;
    const unlock = () => setHasUserInteracted(true);
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [hasUserInteracted]);

  const handleUpdateAudioPrefs = (patch: Partial<AudioPreferences>) => {
    setHasUserInteracted(true);
    setAudioPrefs((prev) => ({ ...prev, ...patch }));
  };

  const handleToggleMute = () => {
    const nextMuted = !audioPrefs.muted;
    handleUpdateAudioPrefs({ muted: nextMuted });
    if (!nextMuted) {
      soundFX.setMuted(false);
      soundFX.playClick();
    }
  };

  const handleSaveCase = (record: CompletedCaseRecord) => {
    setHallOfShame((prev) => [record, ...prev]);
  };

  const handleClearHistory = () => {
    setHallOfShame([]);
  };

  const handleStartNewTrial = () => {
    soundFX.playClick();
    setInspectedRecord(null);
    setTrialResetNonce((n) => n + 1);
    setActiveTab('COURTROOM');
    setTrialStep('REGISTER_CRIME');
  };

  const handleInspectCertificate = (record: CompletedCaseRecord) => {
    setInspectedRecord(record);
    setActiveTab('COURTROOM');
    setTrialStep('CERTIFICATE');
  };

  const handleTrySampleCrime = (sample: string) => {
    setInspectedRecord(null);
    setPrefillCrime(sample);
    setActiveTab('COURTROOM');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Three-Zone Top Bar Contract */}
      <header className="border-b border-[#d4a853]/20 bg-[#1a0f0c]/95 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              setInspectedRecord(null);
              setActiveTab('COURTROOM');
              setTrialStep('TITLE_MENU');
            }}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#f6efe0] hover:text-[#d4a853] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Abol Tabol Court
          </button>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setActiveTab('COURTROOM');
              }}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                activeTab === 'COURTROOM'
                  ? 'text-[#d4a853] border-b border-[#d4a853]'
                  : 'text-[#cbbba0] hover:text-[#f6efe0]'
              }`}
            >
              Courtroom
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setActiveTab('HALL_OF_SHAME');
              }}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                activeTab === 'HALL_OF_SHAME'
                  ? 'text-[#d4a853] border-b border-[#d4a853]'
                  : 'text-[#cbbba0] hover:text-[#f6efe0]'
              }`}
            >
              Hall of Shame
            </button>

            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                setActiveTab('LAW_BOOK');
              }}
              className={`whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                activeTab === 'LAW_BOOK'
                  ? 'text-[#d4a853] border-b border-[#d4a853]'
                  : 'text-[#cbbba0] hover:text-[#f6efe0]'
              }`}
            >
              Statute Book
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={audioPrefs.muted ? 'Unmute courtroom audio' : 'Mute courtroom audio'}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 text-[#cbbba0] hover:text-[#f6efe0] transition-colors cursor-pointer"
            >
              {audioPrefs.muted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#d4a853]" />
              )}
              {audioPrefs.muted ? 'Audio Off' : 'Audio On'}
            </button>
            <button
              type="button"
              onClick={() => handleUpdateAudioPrefs({ musicEnabled: !audioPrefs.musicEnabled })}
              aria-pressed={audioPrefs.musicEnabled}
              aria-label={audioPrefs.musicEnabled ? 'Turn courtroom music off' : 'Turn courtroom music on'}
              className="whitespace-nowrap shrink-0 py-1 text-[#cbbba0] hover:text-[#f6efe0] transition-colors cursor-pointer"
            >
              {audioPrefs.musicEnabled ? 'Music On' : 'Music Off'}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleStartNewTrial}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#b91c1c] hover:bg-[#991b1b] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              New Trial
            </button>
          </div>
        </div>

        {/* Mobile compact nav row (only on small screens) */}
        <div className="flex md:hidden items-center justify-between border-t border-[#d4a853]/15 px-4 py-2 text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveTab('COURTROOM')}
            className={`whitespace-nowrap ${activeTab === 'COURTROOM' ? 'text-[#d4a853]' : 'text-[#cbbba0]'}`}
          >
            Courtroom
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('HALL_OF_SHAME')}
            className={`whitespace-nowrap ${activeTab === 'HALL_OF_SHAME' ? 'text-[#d4a853]' : 'text-[#cbbba0]'}`}
          >
            Hall of Shame
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('LAW_BOOK')}
            className={`whitespace-nowrap ${activeTab === 'LAW_BOOK' ? 'text-[#d4a853]' : 'text-[#cbbba0]'}`}
          >
            Statute Book
          </button>
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={audioPrefs.muted ? 'Unmute courtroom audio' : 'Mute courtroom audio'}
            className={`whitespace-nowrap ${audioPrefs.muted ? 'text-[#fca5a5]' : 'text-[#cbbba0]'}`}
          >
            {audioPrefs.muted ? 'Muted' : 'Audio On'}
          </button>
          <button
            type="button"
            onClick={() => handleUpdateAudioPrefs({ musicEnabled: !audioPrefs.musicEnabled })}
            aria-pressed={audioPrefs.musicEnabled}
            className="whitespace-nowrap text-[#cbbba0]"
          >
            {audioPrefs.musicEnabled ? 'Music On' : 'Music Off'}
          </button>
        </div>
      </header>

      {/* Main Court Stage */}
      <main className="flex-1 px-4 sm:px-6 py-5 sm:py-7">
        {activeTab === 'COURTROOM' && (
          <TrialStage
            step={trialStep}
            setStep={setTrialStep}
            trialResetNonce={trialResetNonce}
            prefillCrime={prefillCrime}
            onClearPrefill={() => setPrefillCrime('')}
            onSaveCase={handleSaveCase}
            inspectedRecord={inspectedRecord}
            onStartNewTrial={handleStartNewTrial}
            hallCount={hallOfShame.length}
            onOpenHallOfShame={() => setActiveTab('HALL_OF_SHAME')}
            audioPrefs={audioPrefs}
            onUpdateAudioPrefs={handleUpdateAudioPrefs}
            hasUserInteracted={hasUserInteracted}
            onMarkUserInteracted={() => setHasUserInteracted(true)}
          />
        )}

        {activeTab === 'HALL_OF_SHAME' && (
          <HallOfShameView
            records={hallOfShame}
            onInspectCertificate={handleInspectCertificate}
            onClearHistory={handleClearHistory}
            onStartNewTrial={handleStartNewTrial}
          />
        )}

        {activeTab === 'LAW_BOOK' && (
          <LawBookView onTrySampleCrime={handleTrySampleCrime} />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#6e4726]/20 py-5 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5c3a28]">
          <span>
            Abol Tabol Court · The Supreme Court of Nonsense · Hojohborolo (Kernel 1.0)
          </span>
          <span className="font-bengali font-semibold text-[#8b261d]">
            আপনার ছোট্ট অপরাধ, আমাদের বিশাল বিচার!
          </span>
        </div>
      </footer>
    </div>
  );
}

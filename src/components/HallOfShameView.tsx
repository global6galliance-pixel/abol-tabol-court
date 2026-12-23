import React from 'react';
import { Award, Trash2 } from 'lucide-react';
import { CompletedCaseRecord } from '../engine/comedyEngine';
import { soundFX } from '../engine/soundEffects';

interface HallOfShameViewProps {
  records: CompletedCaseRecord[];
  onInspectCertificate: (record: CompletedCaseRecord) => void;
  onClearHistory: () => void;
  onStartNewTrial: () => void;
}

export const HallOfShameView: React.FC<HallOfShameViewProps> = ({
  records,
  onInspectCertificate,
  onClearHistory,
  onStartNewTrial,
}) => {
  return (
    <section className="max-w-5xl mx-auto animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#6e4726]/25">
        <div>
          <p className="text-xs font-semibold text-[#8b261d]">Royal Judicial Archives</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#291811] mt-1 text-balance">
            Hall of Shame
          </h2>
          <p className="text-sm text-[#5c3a28] mt-1">
            Landmark convictions delivered by Justice Hojoborolo Ray · {records.length} recorded trials
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {records.length > 0 && (
            <button
              type="button"
              onClick={() => {
                soundFX.playClick();
                onClearHistory();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#6e4726]/30 text-xs font-semibold text-[#291811] hover:bg-[#6e4726]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Reset Records
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              soundFX.playClick();
              onStartNewTrial();
            }}
            className="px-4 py-2 rounded-lg bg-[#b91c1c] hover:bg-[#991b1b] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            New Trial
          </button>
        </div>
      </div>

      {records.length === 0 ? (
        <div className="mt-8 rounded-xl bg-[#2a1812] border border-[#d4a853]/20 p-10 text-center">
          <p className="font-display text-xl text-[#f6efe0]">The Royal Docket Is Empty</p>
          <p className="text-sm text-[#cbbba0] mt-2">
            No ordinary habits have been convicted yet. Register a crime to make history.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {records.map((rec) => (
            <article
              key={rec.id}
              className="rounded-xl bg-[#2a1812] border border-[#d4a853]/20 p-6 flex flex-col justify-between gap-4 hover:border-[#d4a853]/45 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#cbbba0] font-mono-tabular">
                  <span>
                    {rec.caseNumber} · {rec.sectionCode}
                  </span>
                  <span>{rec.timestamp}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#f6efe0] mt-2">
                  {rec.defendantName}
                </h3>

                <p className="text-sm text-[#e8dcc8] mt-1.5 font-medium">
                  “{rec.rawCrime}”
                </p>

                {rec.additionalSections && rec.additionalSections.length > 0 && (
                  <p className="text-[11px] font-mono-tabular text-[#d4a853]/85 mt-1.5">
                    Related: {rec.additionalSections.map((s) => s.sectionCode).join(' · ')}
                  </p>
                )}

                <p className="text-xs text-[#cbbba0] mt-3 leading-relaxed">
                  Sentence: {rec.punishment}
                </p>
              </div>

              <div className="pt-4 border-t border-[#d4a853]/15 flex items-center justify-between gap-3">
                <span className="text-xs font-semibold text-[#d4a853] truncate">
                  {rec.verdictTitle}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundFX.playClick();
                    onInspectCertificate(rec);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#362018] hover:bg-[#492c21] text-[#f6efe0] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Award className="w-3.5 h-3.5 text-[#d4a853]" />
                  View Certificate
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

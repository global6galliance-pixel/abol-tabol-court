import React from 'react';
import { Gavel } from 'lucide-react';
import { ALL_STATUTES } from '../engine/statutes';
import { soundFX } from '../engine/soundEffects';

interface LawBookViewProps {
  onTrySampleCrime: (sampleCrime: string) => void;
}

export const LawBookView: React.FC<LawBookViewProps> = ({ onTrySampleCrime }) => {
  return (
    <section className="max-w-5xl mx-auto animate-slide-up">
      <div className="pb-6 border-b border-[#6e4726]/25">
        <p className="text-xs font-semibold text-[#8b261d]">Royal Penal Code of Nonsense</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#291811] mt-1 text-balance">
          The Abol Tabol Statute Book
        </h2>
        <p className="text-sm text-[#5c3a28] mt-1">
          All {ALL_STATUTES.length} official fictional statutes · Click any statute to stand trial
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {ALL_STATUTES.map((law) => (
          <article
            key={law.categoryId}
            className="parchment-surface rounded-xl border border-[#b8893a] p-6 flex flex-col justify-between gap-4"
          >
            <div>
              <p className="font-mono-tabular text-xs font-bold text-[#991b1b]">
                {law.sectionCode} · {law.gravity}
              </p>
              <h3 className="font-display text-xl font-bold text-[#291811] mt-1.5">
                {law.actTitle}
              </h3>
              <p className="text-xs font-semibold text-[#6e4726] mt-1">{law.categoryLabel}</p>
              <p className="text-sm text-[#3e2723] mt-3 leading-relaxed">
                {law.lawExplanation}
              </p>
            </div>

            <div className="pt-4 border-t border-[#6e4726]/20 flex items-center justify-between gap-3">
              <span className="text-xs text-[#5c3a28] truncate">
                Example: {law.exampleCrime}
              </span>
              <button
                type="button"
                onClick={() => {
                  soundFX.playClick();
                  onTrySampleCrime(law.exampleCrime);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#291811] hover:bg-[#42261b] text-[#f7efe0] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Gavel className="w-3.5 h-3.5 text-[#d4a853]" />
                Stand Trial
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { CompletedCaseRecord } from '../engine/comedyEngine';
import { soundFX } from '../engine/soundEffects';
import { COURT_ASSETS, CourtImage } from './CourtArtwork';

interface CertificateCardProps {
  record: CompletedCaseRecord;
  onStartNewTrial: () => void;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
  }
  return currentY + lineHeight;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  record,
  onStartNewTrial,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const outcome = record.verdictOutcome ?? 'guilty';
  const certificateTitle =
    outcome === 'acquitted'
      ? 'Certificate of Acquittal'
      : outcome === 'investigation'
      ? 'Certificate of Investigation'
      : outcome === 'mercy'
      ? 'Certificate of Mercy'
      : 'Certificate of Guilt';
  const outcomeLabel =
    outcome === 'acquitted'
      ? 'ACQUITTED'
      : outcome === 'investigation'
      ? 'UNDER INVESTIGATION'
      : outcome === 'mercy'
      ? 'MERCY GRANTED'
      : 'GUILTY';

  const handleCopySummary = async () => {
    soundFX.playClick();
    const relatedText =
      record.additionalSections && record.additionalSections.length > 0
        ? `Related Supported Statute(s): ${record.additionalSections
            .map((s) => `${s.sectionCode} — ${s.actTitle}`)
            .join('; ')}`
        : null;
    const text = [
      `ABOL TABOL COURT — ${certificateTitle.toUpperCase()}`,
      `Case No: ${record.caseNumber}`,
      `Defendant: ${record.defendantName}`,
      `Crime: "${record.rawCrime}"`,
      `Violated Law: ${record.sectionCode} — ${record.actTitle}`,
      ...(relatedText ? [relatedText] : []),
      ...(record.verdictSummary ? [`Finding: ${record.verdictSummary}`] : []),
      `Defence Plea: ${record.selectedDefence}`,
      `Verdict: ${record.verdictTitle}`,
      `Punishment: ${record.punishment}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadPng = async () => {
    soundFX.playClick();
    setDownloading(true);

    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 920;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Royal parchment background
      ctx.fillStyle = '#F7EFE0';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle warm vignette
      const grad = ctx.createRadialGradient(640, 460, 120, 640, 460, 740);
      grad.addColorStop(0, 'rgba(255, 250, 240, 0.5)');
      grad.addColorStop(1, 'rgba(182, 140, 82, 0.18)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Outer ornate double frame
      ctx.strokeStyle = '#6E4726';
      ctx.lineWidth = 6;
      ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

      ctx.strokeStyle = '#B8893A';
      ctx.lineWidth = 2;
      ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);

      // Header
      ctx.textAlign = 'center';
      ctx.fillStyle = '#7C2D12';
      ctx.font = 'bold 20px Georgia, serif';
      ctx.fillText('THE SUPREME COURT OF NONSENSE · CALCUTTA', 640, 96);

      ctx.fillStyle = '#291811';
      ctx.font = 'bold 46px Georgia, serif';
      ctx.fillText(certificateTitle.toUpperCase(), 640, 150);

      ctx.fillStyle = '#5C3A28';
      ctx.font = 'italic 18px Georgia, serif';
      ctx.fillText(`Case No. ${record.caseNumber}  ·  Issued ${record.timestamp}`, 640, 186);

      // Divider
      ctx.strokeStyle = 'rgba(110, 71, 38, 0.3)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(140, 210);
      ctx.lineTo(1140, 210);
      ctx.stroke();

      // Defendant
      ctx.textAlign = 'left';
      ctx.fillStyle = '#7C2D12';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText('CONVICTED DEFENDANT', 96, 256);

      ctx.fillStyle = '#1C100B';
      ctx.font = 'bold 34px Georgia, serif';
      ctx.fillText(record.defendantName, 96, 298);

      // Crime
      ctx.fillStyle = '#7C2D12';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText('ALLEGED EVERYDAY CRIME', 96, 352);

      ctx.fillStyle = '#291811';
      ctx.font = '22px Georgia, serif';
      let nextY = wrapCanvasText(ctx, `"${record.rawCrime}"`, 96, 386, 740, 30);

      // Law & Section
      nextY += 16;
      ctx.fillStyle = '#7C2D12';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText('VIOLATED ROYAL STATUTE', 96, nextY);
      nextY += 28;
      ctx.fillStyle = '#291811';
      ctx.font = 'bold 20px Georgia, serif';
      const statuteSummary =
        record.additionalSections && record.additionalSections.length > 0
          ? `${record.sectionCode}: ${record.actTitle} (Related: ${record.additionalSections
              .map((s) => s.sectionCode)
              .join(', ')})`
          : `${record.sectionCode}: ${record.actTitle}`;
      nextY = wrapCanvasText(ctx, statuteSummary, 96, nextY, 740, 28);

      // Defence
      nextY += 14;
      ctx.fillStyle = '#7C2D12';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText('DEFENCE ARGUMENT OFFERED', 96, nextY);
      nextY += 28;
      ctx.fillStyle = '#3E2723';
      ctx.font = 'italic 19px Georgia, serif';
      nextY = wrapCanvasText(ctx, record.selectedDefence, 96, nextY, 740, 26);

      // Punishment box
      const boxY = Math.max(nextY + 20, 580);
      ctx.fillStyle = 'rgba(185, 28, 28, 0.08)';
      ctx.fillRect(96, boxY, 1088, 122);
      ctx.strokeStyle = 'rgba(185, 28, 28, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(96, boxY, 1088, 122);

      ctx.fillStyle = '#991B1B';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText(`FINAL SENTENCE · ${record.verdictTitle}`, 120, boxY + 34);

      ctx.fillStyle = '#1C100B';
      ctx.font = 'bold 22px Georgia, serif';
      wrapCanvasText(ctx, record.punishment, 120, boxY + 72, 1040, 30);

      // Seal on right side
      try {
        const sealImg = new Image();
        sealImg.crossOrigin = 'anonymous';
        await new Promise<void>((resolve, reject) => {
          sealImg.onload = () => resolve();
          sealImg.onerror = () => reject(new Error('Seal failed'));
          sealImg.src = COURT_ASSETS.seal;
        });
        ctx.save();
        ctx.beginPath();
        ctx.arc(1030, 370, 118, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(sealImg, 905, 245, 250, 250);
        ctx.restore();
      } catch {
        ctx.strokeStyle = '#B8893A';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(1030, 370, 100, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Guilty Ink Stamp tilted
      ctx.save();
      ctx.translate(1025, 515);
      ctx.rotate(-0.14);
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 4;
      ctx.strokeRect(-125, -28, 250, 56);
      ctx.fillStyle =
        outcome === 'acquitted'
          ? '#047857'
          : outcome === 'investigation'
          ? '#7C2D12'
          : '#B91C1C';
      ctx.textAlign = 'center';
      ctx.font = 'bold 24px monospace';
      ctx.fillText(`${outcomeLabel} · SEALED`, 0, 9);
      ctx.restore();

      // Signatures at bottom
      ctx.textAlign = 'left';
      ctx.fillStyle = '#5C3A28';
      ctx.font = '15px sans-serif';
      ctx.fillText(`Jury Choice: ${record.juryMajority}`, 96, 800);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#291811';
      ctx.font = 'italic bold 26px Georgia, serif';
      ctx.fillText('Justice Hojoborolo Ray', 1184, 795);
      ctx.font = '14px sans-serif';
      ctx.fillStyle = '#5C3A28';
      ctx.fillText('Chief Justice, Abol Tabol Court', 1184, 822);

      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = `abol-tabol-certificate-${record.caseNumber.toLowerCase()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="animate-slide-up max-w-4xl mx-auto">
      <div className="parchment-surface rounded-xl border-2 border-[#b8893a] shadow-2xl p-6 sm:p-10 relative overflow-hidden">
        {/* Inner ornamental hairline */}
        <div className="border border-[#6e4726]/25 rounded-lg p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b border-[#6e4726]/20">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#991b1b] uppercase">
                The Supreme Court of Nonsense · Official Decree
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#291811] mt-1 text-balance">
                {certificateTitle}
              </h2>
              <p className="font-mono-tabular text-xs text-[#5c3a28] mt-2">
                {record.caseNumber} · {record.timestamp} · Jury Sentiment: {record.juryMajority}
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#b8893a] shadow-sm bg-[#efe2c6]">
                <CourtImage
                  src={COURT_ASSETS.seal}
                  alt="Official Royal Seal of Abol Tabol Court"
                  className="w-full h-full object-cover"
                  fallbackTitle="Royal Seal"
                />
              </div>
              <div className={`animate-stamp-slam border-2 px-3 py-1.5 rounded font-mono-tabular text-xs font-bold tracking-widest select-none ${
                outcome === 'acquitted'
                  ? 'border-emerald-700 text-emerald-800'
                  : outcome === 'investigation'
                  ? 'border-[#d4a853] text-[#7c2d12]'
                  : 'border-[#b91c1c] text-[#b91c1c]'
              }`}>
                {outcomeLabel}
              </div>
            </div>
          </div>

          {/* Body Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-6">
            <div>
              <p className="text-xs font-semibold text-[#7c2d12]">
                {outcome === 'acquitted'
                  ? 'Accused Citizen'
                  : outcome === 'investigation'
                  ? 'Defendant Under Investigation'
                  : 'Convicted Defendant'}
              </p>
              <p className="font-display text-2xl font-bold text-[#1c100b] mt-1">
                {record.defendantName}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#7c2d12]">Violated Statute</p>
              <p className="font-semibold text-[#1c100b] mt-1">
                <span className="font-mono-tabular text-[#991b1b]">{record.sectionCode}</span>
                {' · '}
                {record.actTitle}
              </p>
              {record.additionalSections && record.additionalSections.length > 0 && (
                <p className="text-xs text-[#5c3a28] mt-1.5 font-mono-tabular">
                  Related:{' '}
                  {record.additionalSections
                    .map((s) => `${s.sectionCode} (${s.chargeTitle})`)
                    .join(' · ')}
                </p>
              )}
            </div>

            <div>
              <p className="text-xs font-semibold text-[#7c2d12]">Alleged Everyday Crime</p>
              <p className="text-base text-[#291811] mt-1 font-medium">
                “{record.rawCrime}”
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#7c2d12]">Defence Argument Presented</p>
              <p className="text-base italic text-[#4a2e20] mt-1">
                {record.selectedDefence}
              </p>
            </div>
          </div>

          {/* Punishment Block */}
          <div className="rounded-lg bg-[#b91c1c]/8 border border-[#b91c1c]/25 p-5 mt-2">
            <p className="text-xs font-bold text-[#991b1b] tracking-wide">
              {record.verdictTitle} · COURT-ORDERED PUNISHMENT
            </p>
            <p className="font-display text-xl sm:text-2xl font-bold text-[#1c100b] mt-1.5 text-balance">
              {record.punishment}
            </p>
            {record.verdictSummary && (
              <p className="text-xs text-[#5c3a28] mt-2">
                {record.verdictSummary}
              </p>
            )}
          </div>

          {/* Signature Footer */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-8 mt-6 border-t border-[#6e4726]/20">
            <div className="text-xs text-[#5c3a28]">
              <p className="font-bengali text-sm font-bold text-[#7c2d12]">
                “আপনার ছোট্ট অপরাধ, আমাদের বিশাল বিচার!”
              </p>
              <p className="mt-1">Recorded permanently in the Royal Hall of Shame.</p>
            </div>

            <div className="sm:text-right">
              <p className="font-display italic text-2xl font-bold text-[#291811]">
                Justice Hojoborolo Ray
              </p>
              <p className="text-xs text-[#5c3a28]">
                Chief Justice · Abol Tabol Supreme Court
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={downloading}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#d4a853] hover:bg-[#e1b866] text-[#1a0f0c] font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
        >
          <Download className="w-4 h-4" />
          {downloading ? 'Preparing Image...' : 'Download Certificate'}
        </button>

        <button
          type="button"
          onClick={handleCopySummary}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#362018] hover:bg-[#472b21] border border-[#d4a853]/30 text-[#f6efe0] font-medium text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-[#d4a853]" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Copied Summary' : 'Copy Result'}
        </button>

        <button
          type="button"
          onClick={() => {
            soundFX.playClick();
            onStartNewTrial();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#b91c1c] hover:bg-[#991b1b] text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Try Another Crime
        </button>
      </div>
    </div>
  );
};

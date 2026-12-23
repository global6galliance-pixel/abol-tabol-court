import React, { useState } from 'react';
import { Scale } from 'lucide-react';

export const COURT_ASSETS = {
  backdrop: '/src/assets/images/courtroom_royal_backdrop_1797496484658.jpg',
  judgeNeutral: '/src/assets/images/judge_maharaja_neutral_1797496483522.jpg',
  judgeShocked: '/src/assets/images/judge_maharaja_shocked_1797496485811.jpg',
  seal: '/src/assets/images/royal_court_seal_1797496486220.jpg',
  announcerNeutral: '/src/assets/images/announcer_neutral_1797503773439.jpg',
  bailiffNeutral: '/src/assets/images/bailiff_neutral_1797503775229.jpg',
  bailiffConfused: '/src/assets/images/bailiff_confused_1797503775562.jpg',
  defendantNeutral: '/src/assets/images/defendant_neutral_1797503774776.jpg',
  defendantPleading: '/src/assets/images/defendant_pleading_1797503775422.jpg',
} as const;

interface CourtImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const CourtImage: React.FC<CourtImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Abol Tabol Court',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3a1f16] to-[#1d0f0b] text-[#d4a853] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scale className="w-10 h-10 mb-2 opacity-80" />
        <span className="font-display text-sm font-semibold">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const RoyalGavelIcon: React.FC<{ striking?: boolean; className?: string }> = ({
  striking = false,
  className = 'w-8 h-8',
}) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${striking ? 'animate-gavel-strike' : ''}`}
    aria-hidden="true"
  >
    <rect
      x="16"
      y="10"
      width="24"
      height="13"
      rx="3"
      transform="rotate(-30 16 10)"
      fill="#8B4513"
      stroke="#D4A853"
      strokeWidth="2"
    />
    <rect
      x="28"
      y="20"
      width="6"
      height="30"
      rx="3"
      transform="rotate(-30 28 20)"
      fill="#A0522D"
      stroke="#D4A853"
      strokeWidth="2"
    />
    <rect x="14" y="50" width="36" height="6" rx="2" fill="#4A2511" stroke="#D4A853" strokeWidth="1.5" />
  </svg>
);

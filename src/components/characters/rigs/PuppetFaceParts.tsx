import React from 'react';
import {
  EyeGazeDirection,
  FacialExpressionState,
  MouthViseme,
} from '../../../characters/puppetRigTypes';

interface PuppetFacePartsProps {
  idPrefix: string;
  facialExpression: FacialExpressionState;
  mouthViseme?: MouthViseme;
  isBlinking: boolean;
  eyeGaze: EyeGazeDirection;
  skinTone: string;
  browColor: string;
  leftEyeX?: number;
  rightEyeX?: number;
  eyeY?: number;
  browY?: number;
  mouthX?: number;
  mouthY?: number;
  browThick?: number;
  eyeScale?: number;
  spectacles?: boolean;
  moustache?: React.ReactNode;
}

function resolveGazeOffset(gaze: EyeGazeDirection): { dx: number; dy: number } {
  switch (gaze) {
    case 'left':
      return { dx: -2.4, dy: 0.2 };
    case 'right':
      return { dx: 2.4, dy: 0.2 };
    case 'judge':
      return { dx: -2.6, dy: -0.9 };
    case 'up':
      return { dx: 0, dy: -1.7 };
    default:
      return { dx: 0, dy: 0 };
  }
}

export const PuppetFaceParts: React.FC<PuppetFacePartsProps> = ({
  idPrefix,
  facialExpression,
  mouthViseme,
  isBlinking,
  eyeGaze,
  skinTone,
  browColor,
  leftEyeX = 95,
  rightEyeX = 125,
  eyeY = 92,
  browY = 81,
  mouthX = 110,
  mouthY = 118,
  browThick = 3.2,
  eyeScale = 1,
  spectacles = false,
  moustache,
}) => {
  const closed = isBlinking || facialExpression === 'BLINK';
  const gaze = resolveGazeOffset(eyeGaze);

  const isShocked = facialExpression === 'SHOCKED';
  const isAngry = facialExpression === 'ANGRY';
  const isSuspicious = facialExpression === 'SUSPICIOUS';
  const isHappy = facialExpression === 'HAPPY';
  const isWorried = facialExpression === 'WORRIED';
  const isPleading = facialExpression === 'PLEADING';
  const isConfused = facialExpression === 'CONFUSED';
  const isEmbarrassed = facialExpression === 'EMBARRASSED';

  // Eye geometry by expression
  const scleraRx = (isShocked ? 7.7 : isPleading ? 7.0 : 6.4) * eyeScale;
  const scleraRy = (isShocked ? 7.7 : isPleading ? 6.7 : 5.4) * eyeScale;
  const pupilR = (isShocked ? 2.3 : isPleading ? 3.5 : 3.0) * eyeScale;

  // Upper eyelid drop (0 = open, 1 = fully shut)
  let upperLidRatio = 0.08;
  if (closed) upperLidRatio = 1.08;
  else if (isAngry) upperLidRatio = 0.44;
  else if (isSuspicious) upperLidRatio = 0.5;
  else if (isEmbarrassed) upperLidRatio = 0.34;
  else if (isWorried) upperLidRatio = 0.16;

  // Lower lid raise for HAPPY / SUSPICIOUS squint
  const lowerLidRatio = isHappy && !closed ? 0.44 : isSuspicious && !closed ? 0.22 : 0;

  // Eyebrow transforms (independent left & right asymmetry for comic character)
  let leftBrowTransform = 'translate(0px, 0px) rotate(0deg)';
  let rightBrowTransform = 'translate(0px, 0px) rotate(0deg)';

  if (isAngry) {
    leftBrowTransform = 'translate(0px, 2.8px) rotate(17deg)';
    rightBrowTransform = 'translate(0px, 2.8px) rotate(-17deg)';
  } else if (isShocked) {
    leftBrowTransform = 'translate(0px, -4.8px) rotate(-8deg)';
    rightBrowTransform = 'translate(0px, -4.8px) rotate(8deg)';
  } else if (isConfused) {
    leftBrowTransform = 'translate(0px, -3.8px) rotate(-11deg)';
    rightBrowTransform = 'translate(0px, 2.2px) rotate(-8deg)';
  } else if (isWorried || isPleading) {
    leftBrowTransform = 'translate(0px, -1.6px) rotate(-15deg)';
    rightBrowTransform = 'translate(0px, -1.6px) rotate(15deg)';
  } else if (isSuspicious) {
    leftBrowTransform = 'translate(0px, 2.8px) rotate(8deg)';
    rightBrowTransform = 'translate(0px, -2.8px) rotate(6deg)';
  } else if (isEmbarrassed) {
    leftBrowTransform = 'translate(0px, -2.2px) rotate(-12deg)';
    rightBrowTransform = 'translate(0px, -2.2px) rotate(12deg)';
  } else if (isHappy) {
    leftBrowTransform = 'translate(0px, -2.2px) rotate(-4deg)';
    rightBrowTransform = 'translate(0px, -2.2px) rotate(4deg)';
  }

  const renderEye = (cx: number, side: 'left' | 'right') => {
    const clipId = `${idPrefix}-eye-clip-${side}`;
    const lidHeight = scleraRy * 2.2 * upperLidRatio;
    const bottomLidHeight = scleraRy * 2.2 * lowerLidRatio;

    return (
      <g
        key={side}
        data-rig-part={`eye-${side}`}
        className="rig-eye-group"
      >
        <defs>
          <clipPath id={clipId}>
            <ellipse cx={cx} cy={eyeY} rx={scleraRx} ry={scleraRy} />
          </clipPath>
        </defs>

        {/* Sclera */}
        <ellipse
          cx={cx}
          cy={eyeY}
          rx={scleraRx}
          ry={scleraRy}
          fill="#fbf5e8"
          stroke="#1f120c"
          strokeWidth="1.6"
        />

        {/* Iris, Pupil & Catchlight clipped cleanly inside sclera */}
        <g clipPath={`url(#${clipId})`}>
          <g
            style={{
              transform: `translate(${gaze.dx}px, ${gaze.dy}px)`,
            }}
            className="rig-pupil-track"
          >
            <circle cx={cx} cy={eyeY} r={pupilR + 1.1} fill="#3d2317" />
            <circle cx={cx} cy={eyeY} r={pupilR} fill="#140c08" />
            <circle
              cx={cx - 1.1}
              cy={eyeY - 1.2}
              r={isPleading ? 1.4 : 0.95}
              fill="#fffaf0"
            />
          </g>

          {/* Upper Eyelid */}
          <rect
            data-rig-part={`eyelid-${side}`}
            x={cx - scleraRx - 2}
            y={eyeY - scleraRy - 1}
            width={scleraRx * 2 + 4}
            height={Math.max(0.5, lidHeight)}
            fill={skinTone}
            stroke="#1f120c"
            strokeWidth={closed || upperLidRatio > 0.2 ? '1.3' : '0'}
            className="rig-eyelid"
          />

          {/* Lower Cheek-Squint Lid */}
          {lowerLidRatio > 0 && (
            <rect
              x={cx - scleraRx - 2}
              y={eyeY + scleraRy - bottomLidHeight + 1}
              width={scleraRx * 2 + 4}
              height={bottomLidHeight + 2}
              fill={skinTone}
              stroke="#1f120c"
              strokeWidth="1.2"
              className="rig-eyelid"
            />
          )}
        </g>

        {/* Crisp curved lash line when blinking */}
        {closed && (
          <path
            d={`M ${cx - scleraRx + 0.5} ${eyeY + 1} Q ${cx} ${eyeY + 3.6} ${cx + scleraRx - 0.5} ${eyeY + 1}`}
            fill="none"
            stroke="#1b100b"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        )}
      </g>
    );
  };

  /**
   * Viseme-aware mouth renderer:
   * Preserves strong expression silhouettes while allowing future Bengali-English
   * speech tracks to swap visemes ('ah', 'oh', 'ee', 'mm', 'oo', 'smile', 'frown', 'rest').
   */
  const renderMouth = () => {
    // Expressive overrides for non-neutral emotional extremes unless speech explicitly sets an open viseme
    if (
      mouthViseme &&
      (mouthViseme === 'ah' ||
        mouthViseme === 'oh' ||
        mouthViseme === 'ee' ||
        mouthViseme === 'mm' ||
        mouthViseme === 'oo')
    ) {
      switch (mouthViseme) {
        case 'ah':
          if (isAngry) {
            return (
              <g data-viseme="ah">
                <path
                  d={`M ${mouthX - 10} ${mouthY + 4.5} Q ${mouthX} ${mouthY - 7.5} ${mouthX + 10} ${mouthY + 4.5} Q ${mouthX} ${mouthY + 8} ${mouthX - 10} ${mouthY + 4.5} Z`}
                  fill="#4d1212"
                  stroke="#1b100b"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d={`M ${mouthX - 6.5} ${mouthY + 1.8} L ${mouthX + 6.5} ${mouthY + 1.8}`}
                  stroke="#f7efe0"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>
            );
          }
          return (
            <g data-viseme="ah">
              <path
                d={`M ${mouthX - 8.5} ${mouthY - 1} Q ${mouthX} ${mouthY - 3} ${mouthX + 8.5} ${mouthY - 1} Q ${mouthX + 7} ${mouthY + 8.5} ${mouthX} ${mouthY + 8.5} Q ${mouthX - 7} ${mouthY + 8.5} ${mouthX - 8.5} ${mouthY - 1} Z`}
                fill="#591515"
                stroke="#1b100b"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d={`M ${mouthX - 4.5} ${mouthY + 5.5} Q ${mouthX} ${mouthY + 3.5} ${mouthX + 4.5} ${mouthY + 5.5}`}
                fill="none"
                stroke="#c95454"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          );

        case 'oh':
          return (
            <ellipse
              data-viseme="oh"
              cx={mouthX}
              cy={mouthY + 2}
              rx="6.2"
              ry="7.8"
              fill="#4d1212"
              stroke="#1b100b"
              strokeWidth="1.9"
            />
          );

        case 'ee':
          return (
            <g data-viseme="ee">
              <path
                d={`M ${mouthX - 9.5} ${mouthY} Q ${mouthX} ${mouthY + 5.5} ${mouthX + 9.5} ${mouthY} Q ${mouthX} ${mouthY - 2} ${mouthX - 9.5} ${mouthY} Z`}
                fill="#f5ecdc"
                stroke="#1b100b"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <line
                x1={mouthX - 7}
                y1={mouthY + 1.2}
                x2={mouthX + 7}
                y2={mouthY + 1.2}
                stroke="#3a1c15"
                strokeWidth="1"
              />
            </g>
          );

        case 'oo':
          if (isConfused || isEmbarrassed) {
            return (
              <path
                data-viseme="oo"
                d={`M ${mouthX - 8} ${mouthY + 1} Q ${mouthX - 3} ${mouthY - 2.5} ${mouthX} ${mouthY + 1} Q ${mouthX + 4} ${mouthY + 4.5} ${mouthX + 8} ${mouthY}`}
                fill="none"
                stroke="#1b100b"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            );
          }
          return (
            <ellipse
              data-viseme="oo"
              cx={mouthX}
              cy={mouthY + 1.5}
              rx="3.8"
              ry="4.5"
              fill="#4d1212"
              stroke="#1b100b"
              strokeWidth="1.8"
            />
          );

        case 'mm':
          if (isSuspicious) {
            return (
              <path
                data-viseme="mm"
                d={`M ${mouthX - 7} ${mouthY + 1} Q ${mouthX + 2} ${mouthY + 1} ${mouthX + 8} ${mouthY - 1.5}`}
                fill="none"
                stroke="#1b100b"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            );
          }
          return (
            <line
              data-viseme="mm"
              x1={mouthX - 6.5}
              y1={mouthY + 1}
              x2={mouthX + 6.5}
              y2={mouthY + 1}
              stroke="#1b100b"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          );
      }
    }

    switch (facialExpression) {
      case 'HAPPY':
        return (
          <path
            data-viseme="smile"
            d={`M ${mouthX - 10} ${mouthY - 1} Q ${mouthX} ${mouthY + 9} ${mouthX + 10} ${mouthY - 1} Q ${mouthX} ${mouthY + 2} ${mouthX - 10} ${mouthY - 1} Z`}
            fill="#6b1b1b"
            stroke="#1b100b"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        );
      case 'ANGRY':
        return (
          <g data-viseme="ah">
            <path
              d={`M ${mouthX - 10} ${mouthY + 4.5} Q ${mouthX} ${mouthY - 7.5} ${mouthX + 10} ${mouthY + 4.5} Q ${mouthX} ${mouthY + 8} ${mouthX - 10} ${mouthY + 4.5} Z`}
              fill="#4d1212"
              stroke="#1b100b"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d={`M ${mouthX - 6.5} ${mouthY + 1.8} L ${mouthX + 6.5} ${mouthY + 1.8}`}
              stroke="#f7efe0"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        );
      case 'SHOCKED':
        return (
          <ellipse
            data-viseme="oh"
            cx={mouthX}
            cy={mouthY + 2}
            rx="6.2"
            ry="7.8"
            fill="#4d1212"
            stroke="#1b100b"
            strokeWidth="1.9"
          />
        );
      case 'CONFUSED':
        return (
          <path
            data-viseme="oo"
            d={`M ${mouthX - 8} ${mouthY + 1} Q ${mouthX - 3} ${mouthY - 2.5} ${mouthX} ${mouthY + 1} Q ${mouthX + 4} ${mouthY + 4.5} ${mouthX + 8} ${mouthY}`}
            fill="none"
            stroke="#1b100b"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        );
      case 'WORRIED':
        return (
          <path
            data-viseme="frown"
            d={`M ${mouthX - 8} ${mouthY + 3.5} Q ${mouthX} ${mouthY - 3.5} ${mouthX + 8} ${mouthY + 3.5}`}
            fill="none"
            stroke="#1b100b"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        );
      case 'SUSPICIOUS':
        return (
          <path
            data-viseme="mm"
            d={`M ${mouthX - 7} ${mouthY + 1} Q ${mouthX + 2} ${mouthY + 1} ${mouthX + 8} ${mouthY - 1.5}`}
            fill="none"
            stroke="#1b100b"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        );
      case 'EMBARRASSED':
        return (
          <path
            data-viseme="oo"
            d={`M ${mouthX - 8} ${mouthY + 1} Q ${mouthX - 2} ${mouthY + 4} ${mouthX + 2} ${mouthY} Q ${mouthX + 5} ${mouthY + 3} ${mouthX + 8} ${mouthY + 0.5}`}
            fill="none"
            stroke="#1b100b"
            strokeWidth="2"
            strokeLinecap="round"
          />
        );
      case 'PLEADING':
        return (
          <path
            data-viseme="frown"
            d={`M ${mouthX - 7} ${mouthY + 2} Q ${mouthX} ${mouthY - 4} ${mouthX + 7} ${mouthY + 2} Q ${mouthX} ${mouthY + 6} ${mouthX - 7} ${mouthY + 2} Z`}
            fill="#5e1d1d"
            stroke="#1b100b"
            strokeWidth="1.7"
          />
        );
      case 'NEUTRAL':
      case 'BLINK':
      default:
        return (
          <path
            data-viseme="rest"
            d={`M ${mouthX - 7} ${mouthY + 0.5} Q ${mouthX} ${mouthY + 3.2} ${mouthX + 7} ${mouthY + 0.5}`}
            fill="none"
            stroke="#1b100b"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        );
    }
  };

  return (
    <g data-rig-part="face">
      {/* Subtle embarrassed blush ovals */}
      {isEmbarrassed && (
        <g opacity="0.48">
          <ellipse cx={leftEyeX - 4} cy={eyeY + 13} rx="6.5" ry="3.6" fill="#d96356" />
          <ellipse cx={rightEyeX + 4} cy={eyeY + 13} rx="6.5" ry="3.6" fill="#d96356" />
        </g>
      )}

      {/* Subtle worried sweat drop */}
      {(isWorried || isPleading) && (
        <path
          d={`M ${rightEyeX + 14} ${eyeY - 9} Q ${rightEyeX + 17.5} ${eyeY - 3} ${rightEyeX + 14} ${eyeY - 0.5} Q ${rightEyeX + 10.5} ${eyeY - 3} ${rightEyeX + 14} ${eyeY - 9} Z`}
          fill="#93c5fd"
          stroke="#1b100b"
          strokeWidth="1"
          opacity="0.9"
        />
      )}

      {/* Eyes */}
      {renderEye(leftEyeX, 'left')}
      {renderEye(rightEyeX, 'right')}

      {/* Wire-rimmed spectacles (Judge) */}
      {spectacles && (
        <g data-rig-part="spectacles" className="rig-spectacles">
          <circle
            cx={leftEyeX}
            cy={eyeY + 1}
            r={9.6}
            fill="rgba(255,248,220,0.08)"
            stroke="#d4a853"
            strokeWidth="1.7"
          />
          <circle
            cx={rightEyeX}
            cy={eyeY + 1}
            r={9.6}
            fill="rgba(255,248,220,0.08)"
            stroke="#d4a853"
            strokeWidth="1.7"
          />
          <path
            d={`M ${leftEyeX + 9.6} ${eyeY + 0.5} Q ${mouthX} ${eyeY - 2} ${rightEyeX - 9.6} ${eyeY + 0.5}`}
            fill="none"
            stroke="#d4a853"
            strokeWidth="1.7"
          />
        </g>
      )}

      {/* Eyebrows (independently animated) */}
      <g
        data-rig-part="eyebrow-left"
        className="rig-brow"
        style={{ transform: leftBrowTransform }}
      >
        <path
          d={`M ${leftEyeX - 9} ${browY + 1} Q ${leftEyeX} ${browY - 4} ${leftEyeX + 8.5} ${browY + 0.5}`}
          fill="none"
          stroke={browColor}
          strokeWidth={browThick}
          strokeLinecap="round"
        />
      </g>
      <g
        data-rig-part="eyebrow-right"
        className="rig-brow"
        style={{ transform: rightBrowTransform }}
      >
        <path
          d={`M ${rightEyeX - 8.5} ${browY + 0.5} Q ${rightEyeX} ${browY - 4} ${rightEyeX + 9} ${browY + 1}`}
          fill="none"
          stroke={browColor}
          strokeWidth={browThick}
          strokeLinecap="round"
        />
      </g>

      {/* Nose */}
      <path
        d={`M ${mouthX} ${eyeY + 1} Q ${mouthX + 3.5} ${eyeY + 10} ${mouthX} ${eyeY + 13} Q ${mouthX - 3.5} ${eyeY + 12.5} ${mouthX - 4} ${eyeY + 11}`}
        fill="none"
        stroke="#2d1810"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Mouth (viseme-capable) */}
      <g data-rig-part="mouth" className="rig-mouth">
        {renderMouth()}
      </g>

      {/* Optional Moustache layered naturally above upper lip */}
      {moustache}
    </g>
  );
};

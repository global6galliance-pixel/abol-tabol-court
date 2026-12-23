import React from 'react';
import { CharacterRigState } from '../../../characters/puppetRigTypes';
import { PuppetFaceParts } from './PuppetFaceParts';

interface RigProps {
  rigState: CharacterRigState;
}

export const JudgePuppetRig: React.FC<RigProps> = ({ rigState }) => {
  const {
    facialExpression,
    bodyBehaviour,
    eyeGaze,
    poseVariant,
    mouthViseme,
    isBlinking,
  } = rigState;

  const isAngryPose = poseVariant === 'demand-hand' || bodyBehaviour === 'ANGRY';
  const isGavelRaise =
    poseVariant === 'gavel-raise' || bodyBehaviour === 'SHOCKED';
  const isFacepalm =
    poseVariant === 'facepalm' || facialExpression === 'EMBARRASSED';
  const isDisapproving =
    poseVariant === 'disapprove-hand' ||
    facialExpression === 'SUSPICIOUS' ||
    bodyBehaviour === 'HEAD_TILT';
  const isShockedLeanBack = bodyBehaviour === 'SHOCKED';

  const torsoTransform = isAngryPose
    ? 'translateY(2px) scale(1.035)'
    : isShockedLeanBack
    ? 'translateY(-3.5px) scale(0.975)'
    : undefined;

  const leftArmTransform = isGavelRaise
    ? 'translate(-3px, -22px) rotate(24deg)'
    : isAngryPose
    ? 'translate(-2px, -11px) rotate(14deg)'
    : isDisapproving
    ? 'translate(0px, -4px) rotate(5deg)'
    : 'translate(0px, 0px) rotate(0deg)';

  const rightArmTransform = isAngryPose
    ? 'translate(-3px, -12px) rotate(-14deg)'
    : isDisapproving
    ? 'translate(-2px, -8px) rotate(-10deg)'
    : isGavelRaise
    ? 'translate(4px, -10px) rotate(-10deg)'
    : 'translate(0px, 0px) rotate(0deg)';

  const rightForearmTransform = isDisapproving
    ? 'rotate(12deg) translateY(-4px)'
    : isAngryPose
    ? 'rotate(-6deg) translateY(-3px)'
    : 'rotate(0deg)';

  const leftForearmTransform = isGavelRaise
    ? 'rotate(-10deg)'
    : isAngryPose
    ? 'rotate(-6deg)'
    : 'rotate(0deg)';

  const headTransform = isFacepalm
    ? 'rotate(-4.5deg) translateY(2.5px)'
    : isDisapproving
    ? 'rotate(-5.5deg) translateY(1px)'
    : isAngryPose
    ? 'translateY(3.5px) rotate(2.5deg)'
    : isGavelRaise
    ? 'translateY(-3.5px) rotate(-3.5deg)'
    : undefined;

  const neckTransform = isFacepalm
    ? 'rotate(-2deg)'
    : isAngryPose
    ? 'translateY(1.5px)'
    : isGavelRaise
    ? 'translateY(-1.5px)'
    : undefined;

  return (
    <svg
      viewBox="0 0 220 240"
      className="w-full h-full select-none"
      role="img"
      aria-label={`Justice Hojoborolo Ray — ${facialExpression} expression`}
    >
      <defs>
        <radialGradient id="judge-bg-glow" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#5a2819" />
          <stop offset="100%" stopColor="#1b0d09" />
        </radialGradient>
        <linearGradient id="judge-pagri" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b8293d" />
          <stop offset="100%" stopColor="#771322" />
        </linearGradient>
      </defs>

      {/* Courtroom Bench Alcove Backdrop */}
      <rect width="220" height="240" fill="url(#judge-bg-glow)" />
      <path
        d="M 22 220 L 22 65 Q 110 10 198 65 L 198 220 Z"
        fill="#2b140e"
        stroke="#d4a853"
        strokeWidth="1.5"
        opacity="0.7"
      />
      {/* High-back carved royal chair silhouette */}
      <path
        d="M 54 205 L 54 118 Q 110 96 166 118 L 166 205 Z"
        fill="#441c13"
        stroke="#1b100b"
        strokeWidth="2.2"
      />
      <circle cx="54" cy="116" r="6" fill="#6f391f" stroke="#1b100b" strokeWidth="1.8" />
      <circle cx="166" cy="116" r="6" fill="#6f391f" stroke="#1b100b" strokeWidth="1.8" />

      {/* Root Puppet Body Behaviour Group */}
      <g
        data-rig-part="puppet-root"
        className={`rig-body-${bodyBehaviour.toLowerCase()}`}
      >
        <g
          className="rig-torso"
          style={torsoTransform ? { transform: torsoTransform } : undefined}
        >
          <g className="rig-torso-idle">
            {/* JUDGE RIGHT ARM (Viewer Left — Gesturing / Disapproving / Demanding Hand) */}
            {!isFacepalm && (
              <g
                data-rig-part="right-arm"
                className="rig-arm-right"
                style={{ transform: rightArmTransform }}
              >
                {/* Upper arm robe sleeve */}
                <path
                  d="M 66 142 Q 40 160 41 184 L 59 183 Q 59 167 74 153 Z"
                  fill="#231c1a"
                  stroke="#140c08"
                  strokeWidth="2.2"
                />
                {/* Forearm & Hand emerging cleanly from crimson-gold sleeve cuff */}
                <g
                  data-rig-part="right-forearm"
                  className="rig-forearm"
                  style={{ transform: rightForearmTransform }}
                >
                  <path
                    d="M 42 183 Q 38 156 44 134 L 56 136 Q 53 158 58 182 Z"
                    fill="#efe3cc"
                    stroke="#1b100b"
                    strokeWidth="2"
                  />
                  {/* Crimson & gold sleeve cuff anchored over sleeve/forearm bend */}
                  <rect
                    x="41"
                    y="175"
                    width="18"
                    height="7.5"
                    rx="2.5"
                    transform="rotate(-8 50 179)"
                    fill="#981e2e"
                    stroke="#d4a853"
                    strokeWidth="1.5"
                  />
                  {isDisapproving ? (
                    /* Disapproving Raised Index Finger / Cautioning Gesture */
                    <g>
                      <path
                        d="M 43 137 Q 41 128 46 125 L 47 115 Q 50 113 52 116 L 52 126 Q 58 128 56 137 Z"
                        fill="#d59464"
                        stroke="#1b100b"
                        strokeWidth="1.9"
                        strokeLinejoin="round"
                      />
                    </g>
                  ) : (
                    <path
                      d="M 42 136 Q 40 120 48 119 Q 55 120 56 130 Q 59 132 56 138 Z"
                      fill="#d59464"
                      stroke="#1b100b"
                      strokeWidth="1.9"
                    />
                  )}
                </g>
              </g>
            )}

            {/* JUDGE LEFT ARM (Viewer Right — Holding Carved Gavel) */}
            <g
              data-rig-part="left-arm"
              className="rig-arm-left"
              style={{ transform: leftArmTransform }}
            >
              <path
                d="M 156 144 Q 180 164 176 190 L 160 188 Q 162 170 148 154 Z"
                fill="#231c1a"
                stroke="#140c08"
                strokeWidth="2.2"
              />
              <g
                data-rig-part="left-forearm"
                className="rig-forearm"
                style={{ transform: leftForearmTransform }}
              >
                <path
                  d="M 162 189 Q 165 168 156 156 L 146 161 Q 152 172 151 190 Z"
                  fill="#efe3cc"
                  stroke="#1b100b"
                  strokeWidth="2"
                />
                {/* Carved Gavel */}
                <g
                  data-rig-part="gavel"
                  transform="translate(143, 145) rotate(-25)"
                >
                  <rect
                    x="6"
                    y="6"
                    width="5.5"
                    height="34"
                    rx="2.5"
                    fill="#7d431e"
                    stroke="#1b100b"
                    strokeWidth="1.8"
                  />
                  <rect
                    x="-3"
                    y="0"
                    width="24"
                    height="11"
                    rx="3"
                    fill="#9c5526"
                    stroke="#1b100b"
                    strokeWidth="2"
                  />
                  <line x1="2" y1="0" x2="2" y2="11" stroke="#d4a853" strokeWidth="1.6" />
                  <line x1="16" y1="0" x2="16" y2="11" stroke="#d4a853" strokeWidth="1.6" />
                </g>
                {/* Fist gripping gavel */}
                <ellipse
                  cx="148"
                  cy="159"
                  rx="8.5"
                  ry="7.5"
                  fill="#d59464"
                  stroke="#1b100b"
                  strokeWidth="1.9"
                />
              </g>
            </g>

            {/* TORSO (Royal Judge Robe & Gold Brocade) */}
            <g data-rig-part="torso">
              {/* Inner cream kurta */}
              <path
                d="M 76 138 L 144 138 L 154 214 L 66 214 Z"
                fill="#efe3cc"
                stroke="#1b100b"
                strokeWidth="2.2"
              />
              {/* Robe shoulders & main cloak */}
              <path
                d="M 60 144 Q 82 132 110 134 Q 138 132 160 144 L 168 214 L 52 214 Z"
                fill="#231c1a"
                stroke="#120b09"
                strokeWidth="2.4"
              />
              {/* Center V opening showing cream kurta */}
              <polygon
                points="92,135 128,135 110,185"
                fill="#efe3cc"
                stroke="#1b100b"
                strokeWidth="1.8"
              />
              {/* Crimson & Gold Brocade Lapel Trim */}
              <path
                d="M 88 136 L 106 186 L 97 190 L 79 140 Z"
                fill="#981e2e"
                stroke="#d4a853"
                strokeWidth="1.6"
              />
              <path
                d="M 132 136 L 114 186 L 123 190 L 141 140 Z"
                fill="#981e2e"
                stroke="#d4a853"
                strokeWidth="1.6"
              />
              {/* Kurta gold buttons */}
              <circle cx="110" cy="150" r="2.2" fill="#d4a853" stroke="#1b100b" strokeWidth="1" />
              <circle cx="110" cy="162" r="2.2" fill="#d4a853" stroke="#1b100b" strokeWidth="1" />
            </g>

            {/* NECK */}
            <g
              data-rig-part="neck"
              className="rig-neck"
              style={neckTransform ? { transform: neckTransform } : undefined}
            >
              <rect
                x="96"
                y="118"
                width="28"
                height="24"
                rx="10"
                fill="#c68557"
                stroke="#1b100b"
                strokeWidth="2"
              />
            </g>

            {/* HEAD + TURBAN + FACE + MOUSTACHE + BEARD (Idle layer separated cleanly from Pose layer) */}
            <g className="rig-head-idle">
              <g
                data-rig-part="head"
                className="rig-head"
                style={headTransform ? { transform: headTransform } : undefined}
              >
                {/* Ears */}
                <ellipse cx="74" cy="96" rx="6.5" ry="9.5" fill="#c68557" stroke="#1b100b" strokeWidth="2" />
                <ellipse cx="146" cy="96" rx="6.5" ry="9.5" fill="#c68557" stroke="#1b100b" strokeWidth="2" />

                {/* Face Base */}
                <path
                  d="M 76 74 Q 76 122 110 128 Q 144 122 144 74 Q 144 52 110 52 Q 76 52 76 74 Z"
                  fill="#d59464"
                  stroke="#1b100b"
                  strokeWidth="2.3"
                />

                {/* Iconic Curled White Beard behind mouth/moustache */}
                <path
                  d="M 75 104 Q 72 132 95 140 Q 110 144 125 140 Q 148 132 145 104 Q 128 118 110 118 Q 92 118 75 104 Z"
                  fill="#f5efe4"
                  stroke="#1b100b"
                  strokeWidth="2.2"
                />
                <path
                  d="M 85 124 Q 95 135 108 132 M 135 124 Q 125 135 112 132"
                  fill="none"
                  stroke="#8c7a6b"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />

                {/* Facial Features + Spectacles + Handlebar Moustache */}
                <PuppetFaceParts
                  idPrefix="judge"
                  facialExpression={facialExpression}
                  mouthViseme={mouthViseme}
                  isBlinking={isBlinking}
                  eyeGaze={eyeGaze}
                  skinTone="#d59464"
                  browColor="#f6f0e4"
                  leftEyeX={95}
                  rightEyeX={125}
                  eyeY={91}
                  browY={79}
                  mouthX={110}
                  mouthY={122}
                  browThick={3.8}
                  spectacles
                  moustache={
                    <g data-rig-part="moustache" className="rig-moustache">
                      <path
                        d="M 110 105 Q 92 103 77 110 Q 67 112 65 103 Q 72 104 79 99 Q 94 94 110 102 Q 126 94 141 99 Q 148 104 155 103 Q 153 112 143 110 Q 128 103 110 105 Z"
                        fill="#faf5eb"
                        stroke="#1b100b"
                        strokeWidth="2.1"
                        strokeLinejoin="round"
                      />
                    </g>
                  }
                />

                {/* ROYAL PAGRI & PLUME */}
                <g data-rig-part="turban">
                  {/* White Feather Plume with secondary spring sway */}
                  <path
                    data-rig-part="accessory-plume"
                    className="rig-plume"
                    d="M 109 36 Q 103 14 121 7 Q 130 14 117 36 Z"
                    fill="#faf4e8"
                    stroke="#1b100b"
                    strokeWidth="1.8"
                  />
                  {/* Pleated Royal Fan Crest */}
                  <path
                    d="M 124 38 L 136 17 L 154 24 L 143 46 Z"
                    fill="#a32234"
                    stroke="#d4a853"
                    strokeWidth="1.6"
                  />
                  {/* Playful miniature gavel tucked into turban */}
                  <g transform="translate(142, 31) rotate(36)">
                    <rect x="4" y="8" width="4" height="16" fill="#7d431e" stroke="#1b100b" strokeWidth="1.4" />
                    <rect x="0" y="0" width="12" height="8" rx="2" fill="#9c5526" stroke="#1b100b" strokeWidth="1.6" />
                  </g>
                  {/* Turban Folds */}
                  <path
                    d="M 70 72 Q 66 42 110 35 Q 154 42 150 72 Q 130 62 110 66 Q 90 62 70 72 Z"
                    fill="url(#judge-pagri)"
                    stroke="#1b100b"
                    strokeWidth="2.3"
                  />
                  <path
                    d="M 73 64 Q 95 48 145 55 M 78 52 Q 110 42 146 66"
                    fill="none"
                    stroke="#d4a853"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  {/* Jeweled Kalgi Medallion */}
                  <ellipse cx="110" cy="49" rx="6.5" ry="9" fill="#d4a853" stroke="#1b100b" strokeWidth="1.7" />
                  <ellipse cx="110" cy="49" rx="3.4" ry="5" fill="#9f1239" />
                  <circle cx="110" cy="39" r="2.2" fill="#15803d" />
                </g>
              </g>
            </g>

            {/* JUDGE FACEPALM FOREGROUND ARM & PALM ON BROW */}
            {isFacepalm && (
              <g data-rig-part="right-arm" className="rig-arm-right">
                <path
                  d="M 65 144 Q 44 162 49 182 L 64 180 Q 61 166 76 153 Z"
                  fill="#231c1a"
                  stroke="#140c08"
                  strokeWidth="2.2"
                />
                <g data-rig-part="right-forearm" className="rig-forearm">
                  <path
                    d="M 52 178 Q 62 140 86 98 L 99 103 Q 78 144 65 180 Z"
                    fill="#efe3cc"
                    stroke="#1b100b"
                    strokeWidth="2"
                  />
                  <rect
                    x="49"
                    y="171"
                    width="17"
                    height="7"
                    rx="2.5"
                    transform="rotate(-12 58 175)"
                    fill="#981e2e"
                    stroke="#d4a853"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 85 98 Q 82 81 91 77 Q 95 76 96 84 Q 99 74 103 77 Q 106 80 104 88 Q 109 80 112 84 Q 112 94 102 103 Q 92 105 85 98 Z"
                    fill="#d59464"
                    stroke="#1b100b"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                </g>
              </g>
            )}
          </g>
        </g>
      </g>

      {/* Stationary Carved Teakwood Judge's Bench Rail (Foreground) */}
      <g data-rig-part="bench-rail">
        <rect
          x="8"
          y="206"
          width="204"
          height="28"
          rx="4"
          fill="#63361c"
          stroke="#1b100b"
          strokeWidth="2.2"
        />
        <line x1="12" y1="212" x2="208" y2="212" stroke="#d4a853" strokeWidth="1.6" opacity="0.85" />
      </g>
    </svg>
  );
};

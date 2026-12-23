import React from 'react';
import { CharacterRigState } from '../../../characters/puppetRigTypes';
import { PuppetFaceParts } from './PuppetFaceParts';

interface RigProps {
  rigState: CharacterRigState;
}

export const BailiffPuppetRig: React.FC<RigProps> = ({ rigState }) => {
  const {
    facialExpression,
    bodyBehaviour,
    eyeGaze,
    poseVariant,
    mouthViseme,
    isBlinking,
  } = rigState;

  const isTurningToJudge =
    poseVariant === 'turn-to-judge' || bodyBehaviour === 'CONFUSED';
  const isNervous = bodyBehaviour === 'NERVOUS';
  const isSurprised =
    bodyBehaviour === 'SHOCKED' || facialExpression === 'SHOCKED';
  const isHeadTurn = bodyBehaviour === 'HEAD_TURN';

  const torsoTransform = isSurprised
    ? 'translateY(-2.5px) scale(0.98)'
    : isNervous
    ? 'translateY(1.5px)'
    : undefined;

  const headTransform = isTurningToJudge
    ? 'rotate(-7.5deg) translateX(-3px)'
    : isHeadTurn
    ? 'rotate(5.5deg) translateX(2px)'
    : isSurprised
    ? 'translateY(-2.5px) rotate(-3.5deg)'
    : isNervous
    ? 'translateY(2px) rotate(2.5deg)'
    : undefined;

  const neckTransform = isTurningToJudge
    ? 'rotate(-3deg)'
    : isHeadTurn
    ? 'rotate(2deg)'
    : undefined;

  // Small defensive / fidgeting right-arm gesture when nervous or surprised
  const rightArmTransform = isSurprised
    ? 'translate(0px, -14px) rotate(12deg)'
    : isNervous
    ? 'translate(0px, -10px) rotate(8deg)'
    : isTurningToJudge
    ? 'translate(1px, -5px) rotate(4deg)'
    : 'translate(0px, 0px) rotate(0deg)';

  const rightForearmTransform = isSurprised
    ? 'rotate(-24deg) translate(2px, -10px)'
    : isNervous
    ? 'rotate(-18deg) translate(2px, -8px)'
    : isTurningToJudge
    ? 'rotate(-8deg) translateY(-3px)'
    : 'rotate(0deg)';

  const leftArmTransform = isTurningToJudge
    ? 'rotate(4deg) translateY(1.5px)'
    : isSurprised
    ? 'rotate(-6deg) translateY(-3px)'
    : 'rotate(0deg)';

  return (
    <svg
      viewBox="0 0 220 240"
      className="w-full h-full select-none"
      role="img"
      aria-label={`Gobordhan Singh — ${facialExpression} expression`}
    >
      <defs>
        <radialGradient id="bailiff-bg-glow" cx="50%" cy="42%" r="65%">
          <stop offset="0%" stopColor="#4f3723" />
          <stop offset="100%" stopColor="#190e09" />
        </radialGradient>
        <linearGradient id="bailiff-turban" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a7242a" />
          <stop offset="100%" stopColor="#6f161b" />
        </linearGradient>
      </defs>

      {/* Sandstone Pillar Alcove Backdrop */}
      <rect width="220" height="240" fill="url(#bailiff-bg-glow)" />
      <rect x="8" y="0" width="26" height="240" fill="#5e4128" stroke="#1b100b" strokeWidth="1.8" />
      <rect x="186" y="0" width="26" height="240" fill="#5e4128" stroke="#1b100b" strokeWidth="1.8" />

      <g
        data-rig-part="puppet-root"
        className={`rig-body-${bodyBehaviour.toLowerCase()}`}
      >
        <g
          className="rig-torso"
          style={torsoTransform ? { transform: torsoTransform } : undefined}
        >
          <g className="rig-torso-idle">
            {/* TORSO (Olive-Khaki Guard Tunic & Crimson Sash) */}
            <g data-rig-part="torso">
              <path
                d="M 66 144 Q 88 134 110 136 Q 132 134 154 144 L 158 232 L 62 232 Z"
                fill="#6b5e36"
                stroke="#1b100b"
                strokeWidth="2.3"
              />
              {/* High Collar */}
              <path
                d="M 92 133 L 128 133 L 125 145 L 95 145 Z"
                fill="#5c502c"
                stroke="#d4a853"
                strokeWidth="1.6"
              />
              {/* Diagonal Crimson Leather Sash */}
              <path
                d="M 74 142 L 90 138 L 148 208 L 132 212 Z"
                fill="#8b2022"
                stroke="#1b100b"
                strokeWidth="1.8"
              />
              <rect
                x="93"
                y="164"
                width="13"
                height="14"
                rx="2"
                transform="rotate(-38 99 171)"
                fill="none"
                stroke="#d4a853"
                strokeWidth="2.4"
              />
              {/* Brass Tunic Buttons */}
              <circle cx="111" cy="153" r="2.6" fill="#d4a853" stroke="#1b100b" strokeWidth="1.1" />
              <circle cx="111" cy="166" r="2.6" fill="#d4a853" stroke="#1b100b" strokeWidth="1.1" />
              <circle cx="111" cy="179" r="2.6" fill="#d4a853" stroke="#1b100b" strokeWidth="1.1" />
              {/* Crimson Waist Cummerbund & Brass Belt Buckle */}
              <rect
                x="64"
                y="196"
                width="92"
                height="20"
                rx="3"
                fill="#8b2022"
                stroke="#1b100b"
                strokeWidth="2"
              />
              <rect
                x="98"
                y="194"
                width="24"
                height="24"
                rx="3"
                fill="#d4a853"
                stroke="#1b100b"
                strokeWidth="1.8"
              />
              <circle cx="110" cy="206" r="5" fill="#9a6b25" stroke="#1b100b" strokeWidth="1.2" />
            </g>

            {/* RIGHT ARM (Viewer Left — Defensive / Nervous Gesture in front of waist) */}
            <g
              data-rig-part="right-arm"
              className="rig-arm-right"
              style={{ transform: rightArmTransform }}
            >
              <path
                d="M 67 146 Q 48 172 52 204 L 68 202 Q 66 178 79 158 Z"
                fill="#685b35"
                stroke="#1b100b"
                strokeWidth="2.2"
              />
              <g
                data-rig-part="right-forearm"
                className="rig-forearm"
                style={{ transform: rightForearmTransform }}
              >
                <path
                  d="M 52 204 Q 76 208 106 204 L 106 216 Q 72 219 52 212 Z"
                  fill="#685b35"
                  stroke="#1b100b"
                  strokeWidth="2"
                />
                <ellipse cx="109" cy="209" rx="8.5" ry="7" fill="#cc8d60" stroke="#1b100b" strokeWidth="1.9" />
              </g>
            </g>

            {/* NECK */}
            <g
              data-rig-part="neck"
              className="rig-neck"
              style={neckTransform ? { transform: neckTransform } : undefined}
            >
              <rect
                x="97"
                y="116"
                width="26"
                height="22"
                rx="9"
                fill="#bf8055"
                stroke="#1b100b"
                strokeWidth="2"
              />
            </g>

            {/* HEAD + RED GUARD TURBAN + FACE */}
            <g className="rig-head-idle">
              <g
                data-rig-part="head"
                className="rig-head"
                style={headTransform ? { transform: headTransform } : undefined}
              >
                <ellipse cx="77" cy="95" rx="6" ry="8.5" fill="#bf8055" stroke="#1b100b" strokeWidth="1.9" />
                <ellipse cx="143" cy="95" rx="6" ry="8.5" fill="#bf8055" stroke="#1b100b" strokeWidth="1.9" />

                <path
                  d="M 79 74 Q 79 119 110 124 Q 141 119 141 74 Q 141 53 110 53 Q 79 53 79 74 Z"
                  fill="#cc8d60"
                  stroke="#1b100b"
                  strokeWidth="2.2"
                />

                <PuppetFaceParts
                  idPrefix="bailiff"
                  facialExpression={facialExpression}
                  mouthViseme={mouthViseme}
                  isBlinking={isBlinking}
                  eyeGaze={eyeGaze}
                  skinTone="#cc8d60"
                  browColor="#1b100b"
                  leftEyeX={97}
                  rightEyeX={123}
                  eyeY={89}
                  browY={78}
                  mouthX={110}
                  mouthY={113}
                  browThick={3.4}
                  moustache={
                    <g data-rig-part="moustache" className="rig-moustache">
                      <path
                        d="M 110 103 Q 95 104 82 106 Q 76 102 78 96 Q 85 101 96 98 Q 104 96 110 100 Q 116 96 124 98 Q 135 101 142 96 Q 144 102 138 106 Q 125 104 110 103 Z"
                        fill="#18100c"
                        stroke="#120b08"
                        strokeWidth="1.4"
                      />
                    </g>
                  }
                />

                {/* Guard Turban & White Plume */}
                <g data-rig-part="turban">
                  <path
                    data-rig-part="accessory-plume"
                    className="rig-plume"
                    d="M 108 38 Q 102 15 123 8 Q 132 15 117 38 Z"
                    fill="#faf4e8"
                    stroke="#1b100b"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M 73 73 Q 69 40 110 35 Q 151 40 147 73 Q 128 62 110 66 Q 92 62 73 73 Z"
                    fill="url(#bailiff-turban)"
                    stroke="#1b100b"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M 76 62 Q 102 45 144 55 M 81 49 Q 114 41 144 65"
                    fill="none"
                    stroke="#d4a853"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <ellipse cx="110" cy="49" rx="6" ry="8" fill="#d4a853" stroke="#1b100b" strokeWidth="1.6" />
                  <ellipse cx="110" cy="49" rx="3" ry="4.5" fill="#9f1239" />
                </g>
              </g>
            </g>

            {/* LEFT ARM + BRASS-TIPPED STAFF OF ORDER */}
            <g
              data-rig-part="left-arm"
              className="rig-arm-left"
              style={{ transform: leftArmTransform }}
            >
              {/* Brass-tipped Staff */}
              <g data-rig-part="staff" className="rig-staff" transform="translate(154, 48) rotate(12)">
                <rect
                  x="2"
                  y="18"
                  width="7"
                  height="182"
                  rx="3"
                  fill="#7a421f"
                  stroke="#1b100b"
                  strokeWidth="1.9"
                />
                <path
                  d="M 0 18 L 11 18 L 9 10 Q 5.5 0 2 10 Z"
                  fill="#d4a853"
                  stroke="#1b100b"
                  strokeWidth="1.7"
                />
              </g>
              {/* Upper arm & forearm gripping staff cleanly */}
              <path
                d="M 152 145 Q 174 166 168 188 L 154 185 Q 158 168 144 156 Z"
                fill="#685b35"
                stroke="#1b100b"
                strokeWidth="2.2"
              />
              <g data-rig-part="left-forearm" className="rig-forearm">
                <path
                  d="M 166 186 Q 160 164 152 151 L 142 156 Q 151 169 154 186 Z"
                  fill="#685b35"
                  stroke="#1b100b"
                  strokeWidth="2"
                />
                <ellipse cx="147" cy="148" rx="8.5" ry="7" fill="#cc8d60" stroke="#1b100b" strokeWidth="1.9" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};

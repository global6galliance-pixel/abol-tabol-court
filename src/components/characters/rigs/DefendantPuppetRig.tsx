import React from 'react';
import { CharacterRigState } from '../../../characters/puppetRigTypes';
import { PuppetFaceParts } from './PuppetFaceParts';

interface RigProps {
  rigState: CharacterRigState;
}

export const DefendantPuppetRig: React.FC<RigProps> = ({ rigState }) => {
  const {
    facialExpression,
    bodyBehaviour,
    eyeGaze,
    poseVariant,
    mouthViseme,
    isBlinking,
  } = rigState;

  const isPleading =
    poseVariant === 'plead-hands' || bodyBehaviour === 'PLEADING';
  const isExplain = poseVariant === 'explain-hands';
  const isChinUp = poseVariant === 'chin-up';
  const isDefeated =
    poseVariant === 'defeated' || facialExpression === 'EMBARRASSED';
  const isShocked = bodyBehaviour === 'SHOCKED';
  const isNervous = bodyBehaviour === 'NERVOUS';

  const torsoTransform = isDefeated
    ? 'translateY(3.5px) scaleY(0.965)'
    : isChinUp
    ? 'translateY(-2px) scale(1.02)'
    : isShocked
    ? 'translateY(-2.5px) scale(0.98)'
    : undefined;

  const headTransform = isDefeated
    ? 'translateY(6px) rotate(4deg)'
    : isPleading
    ? 'translateY(2.5px) rotate(-3.5deg)'
    : isExplain
    ? 'translateY(-1px) rotate(-3deg)'
    : isChinUp
    ? 'translateY(-3.5px) rotate(2.5deg)'
    : isShocked
    ? 'translateY(-3px) rotate(-3deg)'
    : isNervous
    ? 'translateY(1.5px) rotate(1.5deg)'
    : undefined;

  const neckTransform = isDefeated
    ? 'translateY(2.5px)'
    : isChinUp
    ? 'translateY(-1.5px)'
    : undefined;

  const rightArmTransform = isPleading
    ? 'translate(13px, -21px) rotate(-24deg)'
    : isExplain
    ? 'translate(-4px, -16px) rotate(-20deg)'
    : isShocked
    ? 'translate(-4px, -14px) rotate(-14deg)'
    : isNervous
    ? 'translate(3px, -4px) rotate(-5deg)'
    : 'translate(0px, 0px) rotate(0deg)';

  const leftArmTransform = isPleading
    ? 'translate(-13px, -21px) rotate(24deg)'
    : isExplain
    ? 'translate(4px, -16px) rotate(20deg)'
    : isShocked
    ? 'translate(4px, -14px) rotate(14deg)'
    : isNervous
    ? 'translate(-3px, -4px) rotate(5deg)'
    : 'translate(0px, 0px) rotate(0deg)';

  const rightForearmTransform = isExplain
    ? 'rotate(-16deg) translate(-4px, -4px)'
    : isPleading
    ? 'rotate(-8deg)'
    : 'rotate(0deg)';

  const leftForearmTransform = isExplain
    ? 'rotate(16deg) translate(4px, -4px)'
    : isPleading
    ? 'rotate(8deg)'
    : 'rotate(0deg)';

  return (
    <svg
      viewBox="0 0 220 240"
      className="w-full h-full select-none"
      role="img"
      aria-label={`Defendant — ${facialExpression} expression`}
    >
      <defs>
        <radialGradient id="def-bg-glow" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#4c2c1c" />
          <stop offset="100%" stopColor="#180d09" />
        </radialGradient>
      </defs>

      {/* Courtroom Wooden Gallery Backdrop */}
      <rect width="220" height="240" fill="url(#def-bg-glow)" />
      <rect
        x="16"
        y="48"
        width="188"
        height="12"
        rx="2"
        fill="#3a2013"
        stroke="#1b100b"
        strokeWidth="1.5"
        opacity="0.7"
      />

      <g
        data-rig-part="puppet-root"
        className={`rig-body-${bodyBehaviour.toLowerCase()}`}
      >
        <g
          className="rig-torso"
          style={torsoTransform ? { transform: torsoTransform } : undefined}
        >
          <g className="rig-torso-idle">
            {/* TORSO (Cream Panjabi Kurta + Earthy Brown Shawl) */}
            <g data-rig-part="torso">
              <path
                d="M 68 142 Q 88 131 110 133 Q 132 131 152 142 L 158 212 L 62 212 Z"
                fill="#f0e4ce"
                stroke="#1b100b"
                strokeWidth="2.2"
              />
              {/* Kurta Placket & Buttons */}
              <path
                d="M 103 134 L 117 134 L 117 174 L 103 174 Z"
                fill="#e3d3b6"
                stroke="#1b100b"
                strokeWidth="1.5"
              />
              <circle cx="110" cy="144" r="1.8" fill="#5b341c" />
              <circle cx="110" cy="155" r="1.8" fill="#5b341c" />
              <circle cx="110" cy="166" r="1.8" fill="#5b341c" />

              {/* Draped Brown Woven Shawl over Left Shoulder */}
              <g data-rig-part="accessory-shawl" className="rig-shawl">
                <path
                  d="M 122 132 Q 144 134 156 146 L 152 210 L 122 210 Q 124 166 122 132 Z"
                  fill="#6a4932"
                  stroke="#1b100b"
                  strokeWidth="2.1"
                />
                <path
                  d="M 132 142 L 130 205 M 141 144 L 140 205"
                  stroke="#4d3220"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* NECK */}
            <g
              data-rig-part="neck"
              className="rig-neck"
              style={neckTransform ? { transform: neckTransform } : undefined}
            >
              <rect
                x="98"
                y="114"
                width="24"
                height="22"
                rx="8"
                fill="#c38458"
                stroke="#1b100b"
                strokeWidth="2"
              />
            </g>

            {/* HEAD + WAVY DARK HAIR + FACE */}
            <g className="rig-head-idle">
              <g
                data-rig-part="head"
                className="rig-head"
                style={headTransform ? { transform: headTransform } : undefined}
              >
                <path
                  d="M 74 86 Q 68 50 108 42 Q 148 44 146 86 Z"
                  fill="#1b1512"
                  stroke="#120b09"
                  strokeWidth="2"
                />
                <ellipse cx="78" cy="91" rx="5.5" ry="8.5" fill="#c38458" stroke="#1b100b" strokeWidth="1.9" />
                <ellipse cx="142" cy="91" rx="5.5" ry="8.5" fill="#c38458" stroke="#1b100b" strokeWidth="1.9" />

                <path
                  d="M 80 72 Q 80 116 110 122 Q 140 116 140 72 Q 140 51 110 51 Q 80 51 80 72 Z"
                  fill="#ce9063"
                  stroke="#1b100b"
                  strokeWidth="2.2"
                />

                <PuppetFaceParts
                  idPrefix="defendant"
                  facialExpression={facialExpression}
                  mouthViseme={mouthViseme}
                  isBlinking={isBlinking}
                  eyeGaze={eyeGaze}
                  skinTone="#ce9063"
                  browColor="#1b120e"
                  leftEyeX={97}
                  rightEyeX={123}
                  eyeY={86}
                  browY={75}
                  mouthX={110}
                  mouthY={108}
                  browThick={3}
                  eyeScale={1.04}
                />

                <path
                  d="M 76 74 Q 77 45 106 39 Q 134 38 143 66 Q 134 55 123 61 Q 112 49 95 62 Q 84 59 76 74 Z"
                  fill="#221915"
                  stroke="#120b09"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            {/* RIGHT ARM (Viewer Left) */}
            <g
              data-rig-part="right-arm"
              className="rig-arm-right"
              style={{ transform: rightArmTransform }}
            >
              <path
                d="M 68 144 Q 52 172 58 198 L 73 195 Q 70 174 82 156 Z"
                fill="#f0e4ce"
                stroke="#1b100b"
                strokeWidth="2.1"
              />
              <g
                data-rig-part="right-forearm"
                className="rig-forearm"
                style={{ transform: rightForearmTransform }}
              >
                <path
                  d="M 59 196 Q 78 202 103 198 L 103 209 Q 76 212 58 206 Z"
                  fill="#f0e4ce"
                  stroke="#1b100b"
                  strokeWidth="2"
                />
                <ellipse
                  cx="104"
                  cy="202"
                  rx="8.5"
                  ry="7"
                  fill="#ce9063"
                  stroke="#1b100b"
                  strokeWidth="1.9"
                />
              </g>
            </g>

            {/* LEFT ARM (Viewer Right) */}
            <g
              data-rig-part="left-arm"
              className="rig-arm-left"
              style={{ transform: leftArmTransform }}
            >
              <path
                d="M 152 144 Q 168 172 162 198 L 147 195 Q 150 174 138 156 Z"
                fill="#f0e4ce"
                stroke="#1b100b"
                strokeWidth="2.1"
              />
              <g
                data-rig-part="left-forearm"
                className="rig-forearm"
                style={{ transform: leftForearmTransform }}
              >
                <path
                  d="M 161 196 Q 142 202 117 198 L 117 209 Q 144 212 162 206 Z"
                  fill="#f0e4ce"
                  stroke="#1b100b"
                  strokeWidth="2"
                />
                <ellipse
                  cx="116"
                  cy="202"
                  rx="8.5"
                  ry="7"
                  fill="#ce9063"
                  stroke="#1b100b"
                  strokeWidth="1.9"
                />
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* Stationary Carved Wooden Witness Dock Rail (Foreground) */}
      <g data-rig-part="dock-rail">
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
        <line x1="12" y1="212" x2="208" y2="212" stroke="#d4a853" strokeWidth="1.5" opacity="0.8" />
        <rect x="34" y="218" width="12" height="14" rx="2" fill="#462411" stroke="#1b100b" strokeWidth="1.4" />
        <rect x="74" y="218" width="12" height="14" rx="2" fill="#462411" stroke="#1b100b" strokeWidth="1.4" />
        <rect x="134" y="218" width="12" height="14" rx="2" fill="#462411" stroke="#1b100b" strokeWidth="1.4" />
        <rect x="174" y="218" width="12" height="14" rx="2" fill="#462411" stroke="#1b100b" strokeWidth="1.4" />
      </g>
    </svg>
  );
};

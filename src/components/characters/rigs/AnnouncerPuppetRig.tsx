import React from 'react';
import { CharacterRigState } from '../../../characters/puppetRigTypes';
import { PuppetFaceParts } from './PuppetFaceParts';

interface RigProps {
  rigState: CharacterRigState;
}

export const AnnouncerPuppetRig: React.FC<RigProps> = ({ rigState }) => {
  const {
    facialExpression,
    bodyBehaviour,
    eyeGaze,
    poseVariant,
    mouthViseme,
    isBlinking,
  } = rigState;

  const isAnnouncing = poseVariant === 'scroll-announce';
  const isWelcome = poseVariant === 'scroll-welcome';
  const isPointing = poseVariant === 'point';
  const isShocked = bodyBehaviour === 'SHOCKED';
  const isExcited = facialExpression === 'HAPPY' && bodyBehaviour === 'GESTURE';

  const torsoTransform = isExcited
    ? 'translateY(-2px) scale(1.02)'
    : isShocked
    ? 'translateY(-2px) scale(0.98)'
    : undefined;

  const leftArmTransform = isAnnouncing
    ? 'translate(-2px, -11px) rotate(11deg)'
    : isWelcome
    ? 'translate(-1px, -5px) rotate(6deg)'
    : 'translate(0px, 0px) rotate(0deg)';

  const rightArmTransform = isPointing
    ? 'translate(-7px, -18px) rotate(-14deg)'
    : isAnnouncing
    ? 'translate(-2px, -13px) rotate(-15deg)'
    : isWelcome
    ? 'translate(-3px, -8px) rotate(-10deg)'
    : 'translate(0px, 0px) rotate(0deg)';

  const rightForearmTransform = isPointing
    ? 'rotate(-16deg) translate(-6px, -6px)'
    : isAnnouncing
    ? 'rotate(8deg) translateY(-2px)'
    : isWelcome
    ? 'rotate(-6deg)'
    : 'rotate(0deg)';

  const headTransform = isPointing
    ? 'rotate(4deg) translateY(-2px)'
    : isAnnouncing
    ? 'rotate(2.5deg) translateY(-1.5px)'
    : isWelcome
    ? 'rotate(-2deg) translateY(-1px)'
    : isShocked
    ? 'rotate(-4.5deg) translateY(-3px)'
    : undefined;

  const neckTransform = isAnnouncing || isPointing
    ? 'rotate(1.5deg)'
    : isShocked
    ? 'translateY(-1px)'
    : undefined;

  return (
    <svg
      viewBox="0 0 220 240"
      className="w-full h-full select-none"
      role="img"
      aria-label={`Shyamal Chatterjee — ${facialExpression} expression`}
    >
      <defs>
        <radialGradient id="announcer-bg-glow" cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#581d18" />
          <stop offset="100%" stopColor="#190c08" />
        </radialGradient>
        <linearGradient id="announcer-pagri" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e59740" />
          <stop offset="100%" stopColor="#b45a1c" />
        </linearGradient>
      </defs>

      {/* Royal Curtain & Archway Depth */}
      <rect width="220" height="240" fill="url(#announcer-bg-glow)" />
      <path
        d="M 0 0 L 58 0 Q 42 95 26 240 L 0 240 Z"
        fill="#5b1414"
        stroke="#1b100b"
        strokeWidth="1.8"
      />
      <path
        d="M 220 0 L 162 0 Q 178 95 194 240 L 220 240 Z"
        fill="#5b1414"
        stroke="#1b100b"
        strokeWidth="1.8"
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
            {/* RIGHT ARM (Viewer Left — Expressive Theatrical Hand / Pointing) */}
            <g
              data-rig-part="right-arm"
              className="rig-arm-right"
              style={{ transform: rightArmTransform }}
            >
              <path
                d="M 69 144 Q 44 166 49 194 L 64 192 Q 62 172 78 156 Z"
                fill="#6c1c22"
                stroke="#1b100b"
                strokeWidth="2.2"
              />
              <g
                data-rig-part="right-forearm"
                className="rig-forearm"
                style={{ transform: rightForearmTransform }}
              >
                <path
                  d="M 49 192 Q 55 170 72 161 L 78 172 Q 65 178 63 194 Z"
                  fill="#7c2228"
                  stroke="#1b100b"
                  strokeWidth="2"
                />
                <rect
                  x="66"
                  y="158"
                  width="12"
                  height="10"
                  rx="2"
                  transform="rotate(-22 72 163)"
                  fill="#d4a853"
                  stroke="#1b100b"
                  strokeWidth="1.4"
                />
                {isPointing ? (
                  /* Dramatic Pointing Index Finger */
                  <path
                    d="M 75 162 Q 86 154 99 152 Q 102 156 91 160 Q 94 165 88 169 L 77 171 Z"
                    fill="#cf9063"
                    stroke="#1b100b"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                ) : (
                  /* Theatrical Open Palm */
                  <path
                    d="M 75 162 Q 86 154 95 157 Q 97 162 88 166 Q 94 169 87 172 L 77 171 Z"
                    fill="#cf9063"
                    stroke="#1b100b"
                    strokeWidth="1.9"
                    strokeLinejoin="round"
                  />
                )}
              </g>
            </g>

            {/* TORSO (Maroon & Gold Embroidered Achkan) */}
            <g data-rig-part="torso">
              <path
                d="M 66 144 Q 88 133 110 135 Q 132 133 154 144 L 160 232 L 60 232 Z"
                fill="#6e1d24"
                stroke="#1b100b"
                strokeWidth="2.3"
              />
              {/* Ornate Gold Center Embroidery Panel */}
              <rect
                x="98"
                y="138"
                width="24"
                height="92"
                fill="#88262e"
                stroke="#d4a853"
                strokeWidth="1.8"
              />
              <path
                d="M 110 144 L 110 225 M 102 156 Q 110 150 118 156 M 102 174 Q 110 168 118 174 M 102 192 Q 110 186 118 192"
                fill="none"
                stroke="#d4a853"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Standing Achkan Collar */}
              <path
                d="M 91 134 L 129 134 L 126 146 L 94 146 Z"
                fill="#88262e"
                stroke="#d4a853"
                strokeWidth="1.8"
              />
            </g>

            {/* NECK */}
            <g
              data-rig-part="neck"
              className="rig-neck"
              style={neckTransform ? { transform: neckTransform } : undefined}
            >
              <rect
                x="98"
                y="116"
                width="24"
                height="22"
                rx="8"
                fill="#c38457"
                stroke="#1b100b"
                strokeWidth="2"
              />
            </g>

            {/* HEAD + SAFFRON PAGRI + FACE */}
            <g className="rig-head-idle">
              <g
                data-rig-part="head"
                className="rig-head"
                style={headTransform ? { transform: headTransform } : undefined}
              >
                <ellipse cx="78" cy="95" rx="5.5" ry="8.5" fill="#c38457" stroke="#1b100b" strokeWidth="1.9" />
                <ellipse cx="142" cy="95" rx="5.5" ry="8.5" fill="#c38457" stroke="#1b100b" strokeWidth="1.9" />

                <path
                  d="M 80 73 Q 80 118 110 124 Q 140 118 140 73 Q 140 53 110 53 Q 80 53 80 73 Z"
                  fill="#cf9063"
                  stroke="#1b100b"
                  strokeWidth="2.2"
                />

                <PuppetFaceParts
                  idPrefix="announcer"
                  facialExpression={facialExpression}
                  mouthViseme={mouthViseme}
                  isBlinking={isBlinking}
                  eyeGaze={eyeGaze}
                  skinTone="#cf9063"
                  browColor="#1b100b"
                  leftEyeX={97}
                  rightEyeX={123}
                  eyeY={89}
                  browY={79}
                  mouthX={110}
                  mouthY={112}
                  browThick={3.1}
                  moustache={
                    <g data-rig-part="moustache" className="rig-moustache">
                      <path
                        d="M 110 103 Q 95 103 85 105 Q 80 102 82 97 Q 87 101 97 99 Q 104 97 110 100 Q 116 97 123 99 Q 133 101 138 97 Q 140 102 135 105 Q 125 103 110 103 Z"
                        fill="#1c120d"
                        stroke="#120b08"
                        strokeWidth="1.2"
                      />
                    </g>
                  }
                />

                {/* Saffron Royal Pagri & Pleated Fan Crest */}
                <g data-rig-part="turban">
                  <path
                    data-rig-part="accessory-crest"
                    className="rig-plume"
                    d="M 102 38 L 96 14 L 128 16 L 120 40 Z"
                    fill="#dc8933"
                    stroke="#1b100b"
                    strokeWidth="1.9"
                  />
                  <path
                    d="M 105 16 L 107 37 M 113 16 L 112 37 M 121 17 L 117 38"
                    stroke="#7c3a11"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M 74 71 Q 72 40 110 35 Q 148 40 146 71 Q 128 60 110 64 Q 92 60 74 71 Z"
                    fill="url(#announcer-pagri)"
                    stroke="#1b100b"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M 77 62 Q 102 45 142 54 M 82 49 Q 112 41 143 64"
                    fill="none"
                    stroke="#f3cf7a"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            </g>

            {/* LEFT ARM (Viewer Right — Holding Royal Proclamation Scroll) */}
            <g
              data-rig-part="left-arm"
              className="rig-arm-left"
              style={{ transform: leftArmTransform }}
            >
              <path
                d="M 151 145 Q 174 166 171 190 L 156 188 Q 158 170 144 156 Z"
                fill="#6c1c22"
                stroke="#1b100b"
                strokeWidth="2.2"
              />
              <g data-rig-part="left-forearm" className="rig-forearm">
                {/* Unrolled Royal Proclamation Scroll with secondary flourish */}
                <g data-rig-part="scroll" className="rig-scroll">
                  <g transform="translate(124, 152) rotate(6)">
                    <rect
                      x="4"
                      y="6"
                      width="46"
                      height="58"
                      rx="3"
                      fill="#f4e6c7"
                      stroke="#1b100b"
                      strokeWidth="2"
                    />
                    <rect
                      x="0"
                      y="2"
                      width="54"
                      height="9"
                      rx="4.5"
                      fill="#e2cb9c"
                      stroke="#1b100b"
                      strokeWidth="1.8"
                    />
                    <rect
                      x="0"
                      y="59"
                      width="54"
                      height="9"
                      rx="4.5"
                      fill="#e2cb9c"
                      stroke="#1b100b"
                      strokeWidth="1.8"
                    />
                    <line x1="11" y1="19" x2="43" y2="19" stroke="#5b341c" strokeWidth="2.2" strokeLinecap="round" />
                    <line x1="11" y1="27" x2="41" y2="27" stroke="#6e4726" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="11" y1="34" x2="39" y2="34" stroke="#6e4726" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="11" y1="41" x2="32" y2="41" stroke="#6e4726" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="38" cy="49" r="5.2" fill="#b91c1c" stroke="#1b100b" strokeWidth="1.4" />
                  </g>
                </g>
                <ellipse
                  cx="154"
                  cy="156"
                  rx="8"
                  ry="6.5"
                  fill="#cf9063"
                  stroke="#1b100b"
                  strokeWidth="1.9"
                />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
};

import React, { useState, useEffect } from 'react';
import { sounds } from '../../utils/soundEffects';

/**
 * Premium 2.5D Cozy Cat Mascot for Little Bloom
 * Features multiple emotional states (sleeping, happy, excited, encouraging),
 * smooth organic CSS animations (breathing, tail swish, ear twitch, floating hearts),
 * and interactive petting with purrs and heartwarming messages.
 */
export default function CozyCatCompanion({
  state = 'resting', // 'resting' | 'sleeping' | 'happy' | 'excited'
  streakDays = 7,
  onPet
}) {
  const [internalState, setInternalState] = useState(state);
  const [hearts, setHearts] = useState([]);
  const [dialogue, setDialogue] = useState('');
  const [showDialogue, setShowDialogue] = useState(false);

  // Sync external state changes (e.g. habit completion)
  useEffect(() => {
    setInternalState(state);
    if (state === 'excited') {
      triggerHeartBurst();
      showCatDialogue('Yay! All habits completed! I’m so proud of you! 🌸✨');
    }
  }, [state]);

  const dialogues = [
    'Purrr... Your little garden is blooming so sweetly! ♡',
    'Mew! Every small habit makes you stronger 🌱',
    'Purrr... Taking care of yourself is the best gift 🌸',
    'I love watching your flowers grow today! ✨',
    '*Happy purr* You’re doing amazing, Alizay! ♡'
  ];

  const showCatDialogue = (text) => {
    setDialogue(text);
    setShowDialogue(true);
    setTimeout(() => {
      setShowDialogue(false);
    }, 4000);
  };

  const handleCatClick = () => {
    // Play gentle purr / chime
    sounds.playPop();

    // Trigger interactive petting response
    setInternalState('happy');
    triggerHeartBurst();
    const randomMsg = dialogues[Math.floor(Math.random() * dialogues.length)];
    showCatDialogue(randomMsg);

    if (onPet) onPet();

    // Revert to resting after 4 seconds if not celebrating
    setTimeout(() => {
      if (state !== 'excited') {
        setInternalState('resting');
      }
    }, 4000);
  };

  const triggerHeartBurst = () => {
    const newHearts = Array.from({ length: 4 }).map((_, i) => ({
      id: Date.now() + i,
      x: 140 + (Math.random() * 60 - 30),
      y: 40 - Math.random() * 20,
      scale: 0.8 + Math.random() * 0.5
    }));
    setHearts((prev) => [...prev, ...newHearts]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !newHearts.includes(h)));
    }, 2000);
  };

  return (
    <div
      className="cozy-cat-container"
      onClick={handleCatClick}
      title="Click to pet your garden cat companion ♡"
      style={{
        position: 'relative',
        width: '100%',
        cursor: 'pointer',
        userSelect: 'none'
      }}
    >
      {/* Floating Dialogue Bubble */}
      {showDialogue && (
        <div className="cat-dialogue-bubble">
          <span>{dialogue}</span>
          <div className="bubble-arrow" />
        </div>
      )}

      {/* Floating Animated Hearts on Pet/Celebration */}
      <div className="cat-hearts-overlay">
        {hearts.map((h) => (
          <span
            key={h.id}
            className="floating-cat-heart"
            style={{
              left: `${h.x}px`,
              top: `${h.y}px`,
              transform: `scale(${h.scale})`
            }}
          >
            ♡
          </span>
        ))}
      </div>

      <svg
        viewBox="0 0 280 145"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`cat-svg-art state-${internalState}`}
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <defs>
          {/* Dimensional Gradients & Shadows for 2.5D Soft Look */}
          <radialGradient id="catBodyGrad" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFDF7" />
            <stop offset="55%" stopColor="#FDEFE2" />
            <stop offset="100%" stopColor="#F5DCBE" />
          </radialGradient>

          <radialGradient id="catPatchGrad" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F8BA92" />
            <stop offset="65%" stopColor="#E6935C" />
            <stop offset="100%" stopColor="#D4773B" />
          </radialGradient>

          <radialGradient id="catEarInnerGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFCCD7" />
            <stop offset="100%" stopColor="#F39FB1" />
          </radialGradient>

          <radialGradient id="catCheekBlush" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FCA8BA" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#FCA8BA" stopOpacity="0" />
          </radialGradient>

          {/* Grass Meadow Gradient */}
          <linearGradient id="grassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C9EBBF" />
            <stop offset="60%" stopColor="#A8DA9D" />
            <stop offset="100%" stopColor="#8AC67C" />
          </linearGradient>

          {/* Soft Drop Shadow */}
          <filter id="catSoftShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#4A3423" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* ================= BACKGROUND GRASS MEADOW ================= */}
        <g className="cat-ground-layer">
          {/* Main Grass Hillock */}
          <path
            d="M5 125C35 110 95 106 145 106C195 106 245 110 275 125C280 128 280 145 270 145H10C0 145 0 128 5 125Z"
            fill="url(#grassGrad)"
          />

          {/* Secondary Grass Mound (Foreground depth) */}
          <ellipse cx="140" cy="132" rx="120" ry="12" fill="#9BCF8E" opacity="0.8" />

          {/* Delicate Grass Tufts with soft swaying */}
          <g className="grass-tuft tuft-left">
            <path d="M42 120C40 110 35 105 32 102C35 108 37 114 39 120" stroke="#609A53" strokeWidth="2" strokeLinecap="round" />
            <path d="M46 122C46 112 44 104 42 98C46 106 48 114 49 122" stroke="#6AA95D" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M52 122C54 114 58 108 62 104C58 110 56 116 54 122" stroke="#609A53" strokeWidth="2" strokeLinecap="round" />
          </g>

          <g className="grass-tuft tuft-right">
            <path d="M228 122C226 114 222 108 218 105C222 110 224 116 226 122" stroke="#609A53" strokeWidth="2" strokeLinecap="round" />
            <path d="M233 124C234 114 236 106 238 100C237 108 236 116 235 124" stroke="#6AA95D" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M240 123C243 115 248 110 252 106C248 112 245 118 242 123" stroke="#609A53" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Wildflowers blooming around the cat */}
          {/* Flower 1 - Left Pink Daisy */}
          <g transform="translate(56, 118)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse key={deg} cx="0" cy="-6" rx="2.5" ry="4.5" transform={`rotate(${deg})`} fill="#FBB5C4" />
            ))}
            <circle cx="0" cy="0" r="3" fill="#FAD161" />
          </g>

          {/* Flower 2 - Right Cream Daisy */}
          <g transform="translate(225, 120)">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse key={deg} cx="0" cy="-5" rx="2.2" ry="4" transform={`rotate(${deg})`} fill="#FFFFFF" />
            ))}
            <circle cx="0" cy="0" r="2.8" fill="#FAD161" />
          </g>

          {/* Little Lavender Bud */}
          <circle cx="28" cy="122" r="3" fill="#D3BDF7" />
          <circle cx="250" cy="124" r="2.5" fill="#FBB5C4" />
        </g>

        {/* Ambient Ground Shadow under Cat */}
        <ellipse cx="145" cy="118" rx="68" ry="14" fill="#698D5F" opacity="0.45" />
        <ellipse cx="145" cy="116" rx="55" ry="10" fill="#52704A" opacity="0.3" />

        {/* ================= CAT CHARACTER (DIMENSIONAL & ANIMATED) ================= */}
        <g className="cat-character-group" filter="url(#catSoftShadow)">
          {/* Animated Curled Tail with Fluffy White Tip */}
          <g className="cat-tail-anim">
            <path
              d="M84 96C66 90 58 74 66 62C72 52 86 52 90 62C92 68 89 76 86 82C84 86 85 92 88 96"
              fill="none"
              stroke="#D4773B"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <path
              d="M84 96C66 90 58 74 66 62C72 52 86 52 90 62C92 68 89 76 86 82C84 86 85 92 88 96"
              fill="none"
              stroke="url(#catPatchGrad)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* White Tail Tip */}
            <circle cx="70" cy="58" r="7" fill="#FFFDF7" />
          </g>

          {/* Cat Main Body (Curled Loaf with rhythmic breathing) */}
          <g className="cat-body-breathing">
            {/* Main Torso */}
            <path
              d="M86 98C80 82 92 64 116 56C142 48 178 52 195 68C206 78 206 94 196 104C184 116 156 118 126 116C104 114 88 108 86 98Z"
              fill="url(#catBodyGrad)"
              stroke="#5E432D"
              strokeWidth="2"
            />

            {/* Dimensional Ginger Patches on Back with soft fur edges */}
            <path
              d="M108 58C124 54 148 56 166 64C154 78 132 82 118 78C106 74 104 64 108 58Z"
              fill="url(#catPatchGrad)"
              opacity="0.95"
            />
            {/* Secondary Soft Ginger Swirl */}
            <path
              d="M92 78C104 72 118 76 122 86C112 92 98 88 92 78Z"
              fill="url(#catPatchGrad)"
              opacity="0.9"
            />

            {/* Back Fur Highlight */}
            <path
              d="M125 58C140 56 162 60 172 68"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.6"
            />
          </g>

          {/* Cat Head Group */}
          <g className="cat-head-group">
            {/* Left Ear */}
            <g className="cat-ear ear-left">
              <path
                d="M152 64L142 36C140 32 146 28 150 31L168 52Z"
                fill="url(#catPatchGrad)"
                stroke="#5E432D"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Inner Pink Ear with Fur Wisps */}
              <polygon points="146,38 162,52 153,56" fill="url(#catEarInnerGrad)" />
              <path d="M148 44C151 46 154 48 156 46" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* Right Ear */}
            <g className="cat-ear ear-right">
              <path
                d="M184 54L204 34C208 30 214 34 212 39L202 65Z"
                fill="url(#catBodyGrad)"
                stroke="#5E432D"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              {/* Inner Pink Ear */}
              <polygon points="204,39 196,60 203,56" fill="url(#catEarInnerGrad)" />
              <path d="M202 45C200 48 198 50 196 48" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            </g>

            {/* Head Sphere (Fluffy, rounded contours) */}
            <ellipse
              cx="178"
              cy="76"
              rx="32"
              ry="29"
              fill="url(#catBodyGrad)"
              stroke="#5E432D"
              strokeWidth="2.2"
            />

            {/* Fluffy Cheek Fur Tufts */}
            <path
              d="M146 76C140 78 142 85 147 88C142 90 145 96 152 96"
              fill="url(#catBodyGrad)"
              stroke="#5E432D"
              strokeWidth="1.8"
            />
            <path
              d="M210 76C216 78 214 85 209 88C214 90 211 96 204 96"
              fill="url(#catBodyGrad)"
              stroke="#5E432D"
              strokeWidth="1.8"
            />

            {/* Ginger Patch on Head (Asymmetrical charming calico look) */}
            <path
              d="M156 54C168 50 186 52 192 62C184 70 166 70 156 54Z"
              fill="url(#catPatchGrad)"
            />

            {/* Soft Pink Cheek Blushes */}
            <circle cx="158" cy="82" r="7" fill="url(#catCheekBlush)" />
            <circle cx="198" cy="82" r="7" fill="url(#catCheekBlush)" />

            {/* Tiny Cute Pink Nose */}
            <path d="M176 80L180 80L178 83Z" fill="#F48A9F" stroke="#5E432D" strokeWidth="0.8" />

            {/* Sweet Smiling Mouth */}
            <path
              d="M174 85C176 87 178 87 178 85C178 87 180 87 182 85"
              stroke="#5E432D"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />

            {/* Eyes depending on State */}
            {internalState === 'excited' ? (
              /* Excited Eyes: Wide, sparkling & happy */
              <g className="cat-eyes-excited">
                <ellipse cx="165" cy="74" rx="5" ry="6" fill="#3D291D" />
                <circle cx="163.5" cy="72" r="2" fill="#FFFFFF" />
                <circle cx="166.5" cy="76" r="1" fill="#FFFFFF" />

                <ellipse cx="191" cy="74" rx="5" ry="6" fill="#3D291D" />
                <circle cx="189.5" cy="72" r="2" fill="#FFFFFF" />
                <circle cx="192.5" cy="76" r="1" fill="#FFFFFF" />
              </g>
            ) : internalState === 'happy' ? (
              /* Happy Eyes: Upward smiling happy arcs (^ ‿ ^) */
              <g className="cat-eyes-happy">
                <path d="M161 74C164 70 169 70 172 74" stroke="#5E432D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M184 74C187 70 192 70 195 74" stroke="#5E432D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </g>
            ) : (
              /* Resting / Sleeping Eyes: Gentle sleeping curves with tiny lashes */
              <g className="cat-eyes-sleeping">
                <path d="M162 76C165 79 169 79 172 76" stroke="#5E432D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M184 76C187 79 191 79 194 76" stroke="#5E432D" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </g>
            )}

            {/* Delicate Whisker Strands */}
            <g opacity="0.85">
              <line x1="152" y1="81" x2="138" y2="79" stroke="#7A5D45" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="152" y1="84" x2="139" y2="86" stroke="#7A5D45" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="204" y1="81" x2="218" y2="79" stroke="#7A5D45" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="204" y1="84" x2="217" y2="86" stroke="#7A5D45" strokeWidth="1.2" strokeLinecap="round" />
            </g>
          </g>

          {/* Front Tucked Paws with Little Pink Toe Beans */}
          <g className="cat-paws">
            <ellipse
              cx="156"
              cy="104"
              rx="12"
              ry="8"
              fill="#FFFDF7"
              stroke="#5E432D"
              strokeWidth="2"
            />
            {/* Toe dividers */}
            <line x1="152" y1="102" x2="152" y2="108" stroke="#D1BBA7" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="158" y1="102" x2="158" y2="108" stroke="#D1BBA7" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        </g>
      </svg>
    </div>
  );
}

import React from 'react';

/**
 * Premium 2.5D Lilac Watering Can for Little Bloom Motivational Card
 * Features soft pastel violet gradients, highlight reflections,
 * dynamic water droplets spraying out, and shimmering golden sparkles.
 */
export default function LilacWateringCan({ className = "" }) {
  return (
    <div
      className={`lilac-can-wrapper ${className}`}
      style={{
        width: '135px',
        height: '95px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}
    >
      <svg
        viewBox="0 0 145 105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%', display: 'block' }}
      >
        <defs>
          <linearGradient id="canBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#DFCEF8" />
            <stop offset="50%" stopColor="#C4ADF0" />
            <stop offset="100%" stopColor="#A88DE0" />
          </linearGradient>

          <linearGradient id="canRimGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B399E5" />
            <stop offset="100%" stopColor="#8C6EC7" />
          </linearGradient>

          <filter id="starGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="2.5" floodColor="#FAD161" floodOpacity="0.6" />
          </filter>
        </defs>

        {/* Soft Grassy Mound Under Can */}
        <ellipse cx="68" cy="88" rx="58" ry="12" fill="#C5E3BD" />
        <ellipse cx="68" cy="86" rx="46" ry="8" fill="#ABD6A1" opacity="0.6" />

        {/* Golden Shimmering Sparkles & Stars */}
        <g filter="url(#starGlow)">
          <path d="M22 25L24 30L29 32L24 34L22 39L20 34L15 32L20 30Z" fill="#FAD161" />
          <path d="M118 16L119.5 20L123.5 21.5L119.5 23L118 27L116.5 23L112.5 21.5L116.5 20Z" fill="#FAD161" />
          <circle cx="28" cy="50" r="2.2" fill="#F49E9E" />
          <circle cx="125" cy="36" r="2.2" fill="#FAD161" />
        </g>

        {/* Can Ambient Ground Shadow */}
        <ellipse cx="68" cy="82" rx="36" ry="8" fill="#698D5E" opacity="0.35" />

        {/* Can Handle with Curvature & Thickness */}
        <path
          d="M45 42C26 42 24 63 35 75C38 78 43 79 48 78"
          fill="none"
          stroke="#9E81D4"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M45 42C26 42 24 63 35 75C38 78 43 79 48 78"
          fill="none"
          stroke="url(#canBodyGrad)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M45 42C26 42 24 63 35 75C38 78 43 79 48 78"
          fill="none"
          stroke="#55397D"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Can Spout */}
        <path
          d="M75 48L98 36C100 34.5 103 36 102 39L94 62L75 58Z"
          fill="url(#canBodyGrad)"
          stroke="#55397D"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Spout Rosette Head with Holes */}
        <ellipse cx="100" cy="36" rx="5.5" ry="8.5" transform="rotate(32 100 36)" fill="#B59DE2" stroke="#55397D" strokeWidth="2.2" />
        <circle cx="100" cy="35" r="1.1" fill="#55397D" />
        <circle cx="102" cy="38" r="1.1" fill="#55397D" />

        {/* Can Main Body with Curvature Highlight */}
        <rect x="42" y="38" width="42" height="44" rx="14" fill="url(#canBodyGrad)" stroke="#55397D" strokeWidth="2.6" />
        {/* Soft Light Highlight across Cylinder */}
        <path d="M48 43C48 43 52 42 58 42C56 58 54 68 54 75" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.6" />

        {/* Top Opening Rim */}
        <ellipse cx="63" cy="38" rx="15" ry="5" fill="url(#canRimGrad)" stroke="#55397D" strokeWidth="2.4" />
        <ellipse cx="63" cy="38" rx="12" ry="3.5" fill="#7859B0" />

        {/* Animated Droplets Spraying Out */}
        <g className="can-spray-anim">
          <ellipse cx="110" cy="47" rx="2.5" ry="4.2" transform="rotate(35 110 47)" fill="#68BDF7" />
          <ellipse cx="118" cy="55" rx="2.2" ry="3.8" transform="rotate(40 118 55)" fill="#68BDF7" />
          <ellipse cx="108" cy="62" rx="2" ry="3.2" transform="rotate(30 108 62)" fill="#68BDF7" />
        </g>
      </svg>
    </div>
  );
}

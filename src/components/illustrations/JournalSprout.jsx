import React from 'react';

export default function JournalSprout({ className = "" }) {
  return (
    <div
      className={`journal-sprout-thumb ${className}`}
      style={{
        width: '56px',
        height: '56px',
        borderRadius: '16px',
        backgroundColor: '#EBF6E8',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        border: '1.5px solid #D5ECCD',
        boxShadow: '0 2px 6px rgba(78, 120, 68, 0.08)'
      }}
    >
      <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '44px', height: '44px' }}>
        <defs>
          <radialGradient id="thumbSoil" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#8C5C38" />
            <stop offset="100%" stopColor="#5E381A" />
          </radialGradient>
        </defs>

        {/* Soil Mound */}
        <ellipse cx="30" cy="48" rx="20" ry="7" fill="#4A2B12" opacity="0.25" />
        <ellipse cx="30" cy="46" rx="18" ry="6.5" fill="url(#thumbSoil)" stroke="#4A2B12" strokeWidth="1.2" />
        <ellipse cx="30" cy="44" rx="13" ry="4" fill="#754722" />

        {/* Baby Sprout Stem */}
        <path d="M30 44C30 35 29 27 27 23" stroke="#3D6834" strokeWidth="3" strokeLinecap="round" />

        {/* Left Leaf with Highlight */}
        <path
          d="M27 27C18 24 17 31 25 31C28 31 28 28 27 27Z"
          fill="#75BA66"
          stroke="#35662A"
          strokeWidth="1.6"
        />
        <path d="M25 28C22 26 21 29 24 30" stroke="#B8EDA9" strokeWidth="1" strokeLinecap="round" />

        {/* Right Leaf */}
        <path
          d="M28 24C37 20 40 27 32 29C30 29 29 26 28 24Z"
          fill="#8DD57E"
          stroke="#35662A"
          strokeWidth="1.6"
        />
        <path d="M30 24C34 22 36 26 33 27" stroke="#DCF9D2" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
  );
}

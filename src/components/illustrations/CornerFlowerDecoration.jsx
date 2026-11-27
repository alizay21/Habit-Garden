import React from 'react';

/**
 * Atmospheric Foliage & Wildflower Corner Decoration for Little Bloom
 * Adds soft organic greenery and wildflowers to the page perimeter.
 */
export default function CornerFlowerDecoration() {
  return (
    <>
      {/* Bottom Right Corner Meadow */}
      <div
        className="corner-foliage-bottom-right"
        style={{
          position: 'fixed',
          bottom: 0,
          right: 0,
          pointerEvents: 'none',
          zIndex: 0,
          width: '210px',
          height: '130px'
        }}
      >
        <svg viewBox="0 0 210 130" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="cornerGrassBack" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C4E8BD" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#9FD892" stopOpacity="0.8" />
            </linearGradient>

            <linearGradient id="cornerGrassFront" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#A8DDA0" />
              <stop offset="100%" stopColor="#78B96D" />
            </linearGradient>
          </defs>

          {/* Layered Grass Knoll */}
          <path d="M40 130C65 75 125 60 210 78V130H40Z" fill="url(#cornerGrassBack)" />
          <path d="M75 130C105 85 155 78 210 92V130H75Z" fill="url(#cornerGrassFront)" />

          {/* Grass Blades */}
          <path d="M110 105C108 92 102 85 96 82" stroke="#609A55" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M116 108C117 96 120 88 124 82" stroke="#68A55B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M175 106C174 95 170 88 165 84" stroke="#609A55" strokeWidth="2.2" strokeLinecap="round" />

          {/* Wildflowers */}
          {/* Pink Blossom */}
          <circle cx="140" cy="98" r="4.2" fill="#F49E9E" />
          <circle cx="140" cy="98" r="1.8" fill="#FFE27A" />

          {/* Yellow Daisy */}
          <circle cx="178" cy="106" r="4" fill="#FFE27A" />
          <circle cx="178" cy="106" r="1.8" fill="#E88B52" />

          {/* White Chamomile */}
          <circle cx="195" cy="92" r="3.8" fill="#FFFFFF" />
          <circle cx="195" cy="92" r="1.8" fill="#FFE27A" />

          {/* Lavender Sprout */}
          <circle cx="120" cy="104" r="3.2" fill="#D3BDF7" />
        </svg>
      </div>

      {/* Subtle Top-Left Ambient Meadow Accent */}
      <div
        className="corner-foliage-top-left"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 0,
          width: '140px',
          height: '90px',
          opacity: 0.6
        }}
      >
        <svg viewBox="0 0 140 90" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
          <path d="M0 0H140C100 20 60 45 0 65V0Z" fill="#E8F4E5" opacity="0.5" />
          <circle cx="45" cy="22" r="2.5" fill="#F49E9E" opacity="0.6" />
          <circle cx="70" cy="16" r="2" fill="#FFE27A" opacity="0.6" />
          <circle cx="95" cy="12" r="2.5" fill="#D3BDF7" opacity="0.6" />
        </svg>
      </div>
    </>
  );
}

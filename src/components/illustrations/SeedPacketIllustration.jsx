import React from 'react';

/**
 * Premium 2.5D Kraft Seed Packet for Little Bloom Shop Card
 * Features paper fold flaps, embossed sprout stamp, scattered seeds,
 * dimensional paper shading, and flower meadow base.
 */
export default function SeedPacketIllustration({ className = "" }) {
  return (
    <div className={`seed-packet-wrapper ${className}`} style={{ width: '100%', position: 'relative' }}>
      <svg
        viewBox="0 0 240 142"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <defs>
          <linearGradient id="kraftPaperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5DEC2" />
            <stop offset="60%" stopColor="#E6C8A1" />
            <stop offset="100%" stopColor="#D4B084" />
          </linearGradient>

          <linearGradient id="kraftFlapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DFC096" />
            <stop offset="100%" stopColor="#C9A475" />
          </linearGradient>

          <filter id="packetShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="2" dy="6" stdDeviation="5" floodColor="#422915" floodOpacity="0.16" />
          </filter>
        </defs>

        {/* Grassy Meadow Base */}
        <path d="M-10 102C40 86 110 92 170 83C210 77 235 85 250 88V142H-10Z" fill="#C2E6BB" />
        <path d="M-10 118C50 102 130 112 200 100C225 96 240 100 250 102V142H-10Z" fill="#99D08D" />

        {/* Wildflower Petals in Grass */}
        <g>
          <circle cx="34" cy="116" r="3.5" fill="#F49E9E" />
          <circle cx="48" cy="126" r="3" fill="#FFE27A" />
          <circle cx="186" cy="112" r="3.5" fill="#F49E9E" />
          <circle cx="206" cy="124" r="3" fill="#FFE27A" />
          <circle cx="168" cy="130" r="2.5" fill="#FFFFFF" />
          <circle cx="220" cy="106" r="3" fill="#FFFFFF" />
          <circle cx="26" cy="128" r="2.2" fill="#D3BDF7" />
        </g>

        {/* Packet Ambient Ground Shadow */}
        <ellipse cx="120" cy="124" rx="46" ry="12" fill="#608653" opacity="0.4" />
        <ellipse cx="120" cy="122" rx="38" ry="8" fill="#4B6A41" opacity="0.3" />

        {/* 2.5D Kraft Seed Packet (Tilted 4 degrees) */}
        <g transform="translate(85, 42) rotate(4)" filter="url(#packetShadow)">
          {/* Main Packet Body */}
          <rect
            x="0"
            y="0"
            width="68"
            height="84"
            rx="7"
            fill="url(#kraftPaperGrad)"
            stroke="#5A3A1F"
            strokeWidth="2.4"
          />

          {/* Top Fold Flap with Shadow */}
          <path
            d="M0 18L34 30L68 18V0H0Z"
            fill="url(#kraftFlapGrad)"
            stroke="#5A3A1F"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Fold Crease Line */}
          <line x1="0" y1="18" x2="68" y2="18" stroke="#5A3A1F" strokeWidth="1.8" />
          <line x1="0" y1="19" x2="68" y2="19" stroke="#FFF0DC" strokeWidth="1" opacity="0.6" />

          {/* Embossed Stamped Label in Center */}
          <rect
            x="12"
            y="34"
            width="44"
            height="40"
            rx="5"
            fill="#FFFDF8"
            stroke="#5A3A1F"
            strokeWidth="1.8"
          />

          {/* Stamped Sprout Artwork with Gradient */}
          <g transform="translate(34, 46)">
            {/* Sprout Stem */}
            <path d="M0 18V4" stroke="#48863A" strokeWidth="2.8" strokeLinecap="round" />
            {/* Left Leaf */}
            <path
              d="M0 8C-9 4 -12 12 -4 14C-1 14 0 11 0 8Z"
              fill="#7CBD72"
              stroke="#35662A"
              strokeWidth="1.5"
            />
            {/* Right Leaf */}
            <path
              d="M0 6C9 2 12 10 4 12C1 12 0 9 0 6Z"
              fill="#96DB8A"
              stroke="#35662A"
              strokeWidth="1.5"
            />
          </g>

          {/* Seed Type Title Banner on Packet */}
          <text x="34" y="69" textAnchor="middle" fill="#5A3A1F" fontSize="5.5" fontWeight="bold" fontFamily="sans-serif">
            LITTLE BLOOM
          </text>

          {/* Scattered Seeds Around Packet */}
          <g>
            <ellipse cx="-4" cy="74" rx="3.5" ry="2" transform="rotate(-20 -4 74)" fill="#784B22" stroke="#45270E" strokeWidth="0.8" />
            <ellipse cx="6" cy="80" rx="3" ry="1.8" transform="rotate(35 6 80)" fill="#8C582A" stroke="#45270E" strokeWidth="0.8" />
            <ellipse cx="62" cy="76" rx="3.2" ry="2" transform="rotate(-40 62 76)" fill="#784B22" stroke="#45270E" strokeWidth="0.8" />
          </g>
        </g>
      </svg>
    </div>
  );
}

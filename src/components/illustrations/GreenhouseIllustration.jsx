import React from 'react';

/**
 * Premium 2.5D Victorian Glass Greenhouse for Little Bloom
 * Features structural mullions, glass panel reflections, terracotta potted plants,
 * cobblestone entryway, and blooming wildflowers.
 */
export default function GreenhouseIllustration({ className = "" }) {
  return (
    <div className={`greenhouse-wrapper ${className}`} style={{ width: '100%', position: 'relative' }}>
      <svg
        viewBox="0 0 280 152"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <defs>
          <linearGradient id="ghGlassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EAF5FD" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#D5ECFC" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#C0E2FA" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="ghBaseWood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D29964" />
            <stop offset="100%" stopColor="#9C6839" />
          </linearGradient>

          <linearGradient id="ghGrass" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C6EABB" />
            <stop offset="100%" stopColor="#99D08D" />
          </linearGradient>
        </defs>

        {/* Soft Background Lawn Hillock */}
        <path d="M-10 112C45 92 120 96 190 86C240 79 270 86 290 89V152H-10Z" fill="url(#ghGrass)" />
        <path d="M-10 126C50 112 140 122 220 106C250 101 275 106 290 109V152H-10Z" fill="#88C47A" opacity="0.85" />

        {/* Cobblestone Entrance Path */}
        <ellipse cx="140" cy="140" rx="15" ry="6" fill="#E8D9C5" stroke="#9A836D" strokeWidth="1.2" />
        <ellipse cx="128" cy="146" rx="17" ry="6.5" fill="#DCBEA5" stroke="#9A836D" strokeWidth="1.2" />
        <ellipse cx="154" cy="147" rx="16" ry="6" fill="#E8D9C5" stroke="#9A836D" strokeWidth="1.2" />

        {/* Meadow Wildflowers Around Greenhouse */}
        <g>
          <circle cx="42" cy="134" r="3.2" fill="#F49E9E" />
          <circle cx="56" cy="142" r="2.8" fill="#FFE27A" />
          <circle cx="232" cy="132" r="3.2" fill="#F49E9E" />
          <circle cx="248" cy="140" r="3" fill="#FFE27A" />
          <circle cx="218" cy="144" r="2.6" fill="#FFFFFF" />
          <circle cx="30" cy="142" r="2.5" fill="#D3BDF7" />
        </g>

        {/* Greenhouse Ambient Ground Shadow */}
        <ellipse cx="140" cy="130" rx="65" ry="14" fill="#698F5C" opacity="0.4" />
        <ellipse cx="140" cy="128" rx="54" ry="10" fill="#527248" opacity="0.3" />

        {/* Greenhouse Terracotta Brick / Wooden Base Foundation */}
        <rect x="86" y="116" width="108" height="12" rx="3" fill="url(#ghBaseWood)" stroke="#523924" strokeWidth="2.2" />
        <line x1="120" y1="116" x2="120" y2="128" stroke="#7A4E27" strokeWidth="1.2" />
        <line x1="160" y1="116" x2="160" y2="128" stroke="#7A4E27" strokeWidth="1.2" />

        {/* Glass Structure Interior Volume */}
        <rect x="88" y="78" width="104" height="40" fill="url(#ghGlassGrad)" stroke="#523924" strokeWidth="2.5" rx="3" />

        {/* Potted Plants Visible Inside with Depth */}
        {/* Pot 1 - Left Fern/Bush */}
        <path d="M100 114L102 124H114L116 114Z" fill="#C97342" stroke="#523924" strokeWidth="1.5" />
        <circle cx="108" cy="110" r="5.5" fill="#56934C" />
        <circle cx="105" cy="107" r="4.2" fill="#7CBD72" />
        <circle cx="111" cy="107" r="4.2" fill="#7CBD72" />

        {/* Pot 2 - Center Tall Monstera/Ficus */}
        <path d="M134 112L136 124H146L148 112Z" fill="#C97342" stroke="#523924" strokeWidth="1.5" />
        <line x1="141" y1="112" x2="141" y2="94" stroke="#3D6834" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="135" cy="103" rx="6" ry="3.5" transform="rotate(-30 135 103)" fill="#7CBD72" />
        <ellipse cx="147" cy="100" rx="6" ry="3.5" transform="rotate(30 147 100)" fill="#7CBD72" />
        <ellipse cx="141" cy="92" rx="5" ry="3.5" fill="#91D387" />

        {/* Pot 3 - Right Flowering Plant */}
        <path d="M164 114L166 124H178L180 114Z" fill="#C97342" stroke="#523924" strokeWidth="1.5" />
        <circle cx="172" cy="110" r="6" fill="#6DAA64" />
        <circle cx="172" cy="104" r="4.5" fill="#88C97B" />
        <circle cx="172" cy="102" r="2.5" fill="#F49E9E" />

        {/* Pitched Glass Roof with Timber Frame */}
        <path
          d="M83 78L140 44L197 78H83Z"
          fill="url(#ghGlassGrad)"
          stroke="#523924"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Roof Structural Mullion Lines */}
        <line x1="102" y1="78" x2="140" y2="44" stroke="#523924" strokeWidth="1.8" />
        <line x1="121" y1="78" x2="140" y2="44" stroke="#523924" strokeWidth="1.8" />
        <line x1="159" y1="78" x2="140" y2="44" stroke="#523924" strokeWidth="1.8" />
        <line x1="178" y1="78" x2="140" y2="44" stroke="#523924" strokeWidth="1.8" />

        {/* Wall Vertical Glass Panes */}
        <line x1="114" y1="78" x2="114" y2="116" stroke="#523924" strokeWidth="2" />
        <line x1="140" y1="78" x2="140" y2="116" stroke="#523924" strokeWidth="2" />
        <line x1="166" y1="78" x2="166" y2="116" stroke="#523924" strokeWidth="2" />

        {/* Crisp Diagonal Glass Reflection Highlights */}
        <line x1="93" y1="73" x2="128" y2="52" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
        <line x1="92" y1="86" x2="108" y2="112" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />
        <line x1="148" y1="86" x2="162" y2="112" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.75" />

        {/* Central Glass Door */}
        <rect x="130" y="88" width="20" height="38" fill="none" stroke="#523924" strokeWidth="2" rx="2" />
        <circle cx="147" cy="106" r="1.8" fill="#FAD161" stroke="#523924" strokeWidth="1" />
      </svg>
    </div>
  );
}

import React from 'react';

export default function SidebarHill({ className = "" }) {
  return (
    <div className={`sidebar-hill-container ${className}`} style={{ width: '100%', position: 'relative', overflow: 'hidden' }}>
      <svg viewBox="0 0 200 95" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', display: 'block' }}>
        <defs>
          <linearGradient id="sideHillBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C9E6C7" />
            <stop offset="100%" stopColor="#A4D1A1" />
          </linearGradient>

          <linearGradient id="sideHillFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A8D6A4" />
            <stop offset="100%" stopColor="#7FB87A" />
          </linearGradient>
        </defs>

        {/* Background Hill */}
        <path d="M-10 95C20 60 70 50 120 70C160 85 190 75 210 80V95H-10Z" fill="url(#sideHillBack)" />

        {/* Foreground Hill */}
        <path d="M-10 95C30 70 80 62 105 68C145 78 180 65 210 75V95H-10Z" fill="url(#sideHillFront)" />

        {/* Small Soil Mound with 2.5D Shading */}
        <ellipse cx="78" cy="74" rx="18" ry="7" fill="#694429" opacity="0.4" />
        <ellipse cx="78" cy="72" rx="16" ry="6" fill="#885A37" />
        <ellipse cx="78" cy="71" rx="13" ry="4.5" fill="#A47047" />

        {/* Cute Baby Sprout */}
        <path d="M78 70C78 63 77 55 75 51" stroke="#3D6834" strokeWidth="2.6" strokeLinecap="round" />
        {/* Left Leaf */}
        <path d="M75 55C66 52 65 60 73 60C76 60 76 56 75 55Z" fill="#75BA66" stroke="#35662A" strokeWidth="1.5" />
        {/* Right Leaf */}
        <path d="M76 52C85 48 88 56 80 58C77 58 76 55 76 52Z" fill="#8DD57E" stroke="#35662A" strokeWidth="1.5" />

        {/* Wildflowers */}
        {/* Pink Flower */}
        <circle cx="128" cy="73" r="2.8" fill="#F49E9E" />
        <circle cx="125" cy="71" r="2.8" fill="#F49E9E" />
        <circle cx="131" cy="71" r="2.8" fill="#F49E9E" />
        <circle cx="126" cy="76" r="2.8" fill="#F49E9E" />
        <circle cx="130" cy="76" r="2.8" fill="#F49E9E" />
        <circle cx="128" cy="73.5" r="2.2" fill="#FAD161" />

        {/* Yellow Flower */}
        <circle cx="45" cy="75" r="2.4" fill="#FFE27A" />
        <circle cx="42" cy="73.5" r="2.4" fill="#FFE27A" />
        <circle cx="48" cy="73.5" r="2.4" fill="#FFE27A" />
        <circle cx="45" cy="74" r="1.6" fill="#E88B52" />

        {/* Little White Daisy */}
        <circle cx="160" cy="79" r="1.8" fill="#FFFFFF" />
        <circle cx="158" cy="78" r="1.8" fill="#FFFFFF" />
        <circle cx="162" cy="78" r="1.8" fill="#FFFFFF" />
        <circle cx="160" cy="78.5" r="1.4" fill="#FAD161" />
      </svg>
    </div>
  );
}

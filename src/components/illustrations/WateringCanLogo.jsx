import React from 'react';

export default function WateringCanLogo({ className = "w-12 h-12" }) {
  return (
    <svg
      viewBox="0 0 100 95"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: '52px', height: '48px', display: 'block' }}
    >
      <defs>
        <linearGradient id="canBodyGreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9BD591" />
          <stop offset="55%" stopColor="#7CB672" />
          <stop offset="100%" stopColor="#5E9654" />
        </linearGradient>

        <linearGradient id="sproutGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B6EFA9" />
          <stop offset="100%" stopColor="#72B666" />
        </linearGradient>
      </defs>

      {/* Shimmering Golden Sparkles around logo */}
      <path d="M80 14L82 20L88 22L82 24L80 30L78 24L72 22L78 20Z" fill="#FAD161" />
      <path d="M22 6L23.5 10L27.5 11.5L23.5 13L22 17L20.5 13L16.5 11.5L20.5 10Z" fill="#FAD161" />
      <circle cx="86" cy="34" r="2.5" fill="#F49E9E" />
      <circle cx="16" cy="28" r="2.2" fill="#F49E9E" />

      {/* Spout */}
      <path d="M62 38L80 26C82 24.5 85 26 84 29L76 50L62 46Z" fill="url(#canBodyGreenGrad)" stroke="#35562E" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Rose Sprinkler Head */}
      <ellipse cx="82" cy="27" rx="5.5" ry="9" transform="rotate(35 82 27)" fill="#8AC980" stroke="#35562E" strokeWidth="2.4" />
      <circle cx="83" cy="25" r="1.1" fill="#35562E" />
      <circle cx="85" cy="28" r="1.1" fill="#35562E" />
      <circle cx="81" cy="29" r="1.1" fill="#35562E" />

      {/* Tubular Handle */}
      <path d="M36 36C20 36 18 56 27 68C30 72 35 73 39 72" fill="none" stroke="#6AA361" strokeWidth="7" strokeLinecap="round" />
      <path d="M36 36C20 36 18 56 27 68C30 72 35 73 39 72" fill="none" stroke="#35562E" strokeWidth="2.2" strokeLinecap="round" />

      {/* Main Watering Can Cylinder Body */}
      <rect x="34" y="32" width="36" height="44" rx="15" fill="url(#canBodyGreenGrad)" stroke="#35562E" strokeWidth="2.8" />
      {/* Soft Specular Highlight on Body */}
      <path d="M40 37C40 37 44 36 50 36C47 52 46 66 46 72" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.6" />

      {/* Top Rim */}
      <ellipse cx="52" cy="32" rx="14" ry="4.5" fill="#5E9654" stroke="#35562E" strokeWidth="2.5" />
      <ellipse cx="52" cy="32" rx="11" ry="3" fill="#446E3D" />

      {/* Sprout Emerging from Watering Can */}
      <path d="M52 32Q49 18 43 15" fill="none" stroke="#3D6834" strokeWidth="2.6" strokeLinecap="round" />
      {/* Left Leaf */}
      <path d="M43 15C36 13 36 22 43 22C47 22 47 15 43 15Z" fill="url(#sproutGrad)" stroke="#35562E" strokeWidth="1.8" />
      {/* Right Leaf */}
      <path d="M45 19C49 13 58 15 56 22C54 26 47 24 45 19Z" fill="url(#sproutGrad)" stroke="#35562E" strokeWidth="1.8" />

      {/* Animated Glistening Water Droplet */}
      <path d="M90 38C90 38 95 46 91 50C87 53 84 50 85 46C86 43 90 38 90 38Z" fill="#75C2F6" stroke="#3B8AC4" strokeWidth="1.4" />
      <circle cx="89" cy="44" r="1.2" fill="#FFFFFF" />
    </svg>
  );
}

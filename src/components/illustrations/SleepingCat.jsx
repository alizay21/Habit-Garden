import React from 'react';

/**
 * Adorable sleeping ginger/cream cat on grass for the "Your Streak" card,
 * exactly matching the cozy aesthetic of the mockup.
 */
export default function SleepingCat({ className = "" }) {
  return (
    <div className={`sleeping-cat-wrapper ${className}`} style={{ width: '100%', position: 'relative' }}>
      <svg
        viewBox="0 0 260 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        {/* Soft grass patch */}
        <ellipse cx="130" cy="115" rx="115" ry="18" fill="#B9DEB2" />
        <ellipse cx="130" cy="112" rx="98" ry="14" fill="#A4D19B" />

        {/* Grass tufts */}
        <path d="M45 110L42 100L48 108L53 98L54 110" stroke="#71A768" strokeWidth="2" strokeLinecap="round" />
        <path d="M210 110L208 99L214 107L220 97L221 110" stroke="#71A768" strokeWidth="2" strokeLinecap="round" />

        {/* Tiny pink daisies around the cat */}
        <circle cx="55" cy="112" r="3" fill="#F49E9E" />
        <circle cx="55" cy="112" r="1.5" fill="#FFE27A" />
        <circle cx="215" cy="114" r="3" fill="#F49E9E" />
        <circle cx="215" cy="114" r="1.5" fill="#FFE27A" />

        {/* Little floating pink heart ♡ */}
        <path
          d="M205 60C205 55 200 50 195 53C190 50 185 55 185 60C185 67 195 73 195 73C195 73 205 67 205 60Z"
          fill="#F7A1B6"
        />

        {/* Cat Shadow */}
        <ellipse cx="136" cy="106" rx="64" ry="14" fill="#88B880" />

        {/* Curled Tail behind */}
        <path
          d="M75 90C62 85 62 65 72 65C78 65 80 72 85 82"
          fill="none"
          stroke="#E6996D"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M75 90C62 85 62 65 72 65C78 65 80 72 85 82"
          fill="none"
          stroke="#C47345"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Main Cat Body (curled cozy loaf) */}
        <ellipse cx="132" cy="88" rx="55" ry="32" fill="#FBE6D4" stroke="#5E4028" strokeWidth="2.5" />
        {/* Ginger Patches on Back */}
        <path
          d="M100 64C115 62 135 66 150 72C140 85 110 82 100 64Z"
          fill="#F0AC84"
          stroke="#5E4028"
          strokeWidth="1.5"
        />
        <path
          d="M85 75C95 72 108 78 112 85C100 90 88 85 85 75Z"
          fill="#F0AC84"
          stroke="#5E4028"
          strokeWidth="1.2"
        />

        {/* Cat Head */}
        <circle cx="168" cy="80" r="28" fill="#FBE6D4" stroke="#5E4028" strokeWidth="2.5" />

        {/* Ginger Head Patch */}
        <path
          d="M155 58C165 54 180 56 186 64C180 72 165 72 155 58Z"
          fill="#F0AC84"
        />

        {/* Left Ear */}
        <path
          d="M148 64L142 42L162 55Z"
          fill="#FBE6D4"
          stroke="#5E4028"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M147 60L144 48L156 55Z" fill="#F7A1B6" />

        {/* Right Ear */}
        <path
          d="M176 56L192 40L193 62Z"
          fill="#FBE6D4"
          stroke="#5E4028"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M180 55L189 46L190 59Z" fill="#F7A1B6" />

        {/* Sleeping Eyes (^ . ^) */}
        <path d="M156 80C158 83 162 83 164 80" stroke="#5E4028" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M174 80C176 83 180 83 182 80" stroke="#5E4028" strokeWidth="2.2" strokeLinecap="round" fill="none" />

        {/* Tiny Pink Nose */}
        <path d="M169 84L171 86L173 84Z" fill="#F7A1B6" stroke="#5E4028" strokeWidth="1" />

        {/* Soft Pink Cheek Blushes */}
        <circle cx="152" cy="84" r="5" fill="#FBB5C4" opacity="0.8" />
        <circle cx="186" cy="84" r="5" fill="#FBB5C4" opacity="0.8" />

        {/* Little whiskers */}
        <line x1="145" y1="83" x2="136" y2="82" stroke="#5E4028" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="145" y1="86" x2="137" y2="88" stroke="#5E4028" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="192" y1="83" x2="201" y2="82" stroke="#5E4028" strokeWidth="1.2" strokeLinecap="round" />
        <line x1="192" y1="86" x2="200" y2="88" stroke="#5E4028" strokeWidth="1.2" strokeLinecap="round" />

        {/* Tucked Paw */}
        <ellipse cx="145" cy="104" rx="10" ry="7" fill="#FFFFFF" stroke="#5E4028" strokeWidth="2" />
        <path d="M142 102V106M146 102V106" stroke="#5E4028" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

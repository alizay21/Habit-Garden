import React, { useState } from 'react';
import LilacWateringCan from '../illustrations/LilacWateringCan';

const MOTIVATIONAL_MESSAGES = [
  'Your little efforts are blooming! 🌼',
  'Every tiny habit waters your tomorrow 🌿',
  'Growth takes time, be gentle with yourself 🌸',
  'A blossom doesn’t compete, it just blooms 🌷',
  'Rooting for you every single day! 🌱'
];

export default function MotivationalCard() {
  const [index, setIndex] = useState(0);

  const cycleMessage = () => {
    setIndex((prev) => (prev + 1) % MOTIVATIONAL_MESSAGES.length);
  };

  return (
    <div
      className="motivational-card"
      onClick={cycleMessage}
      title="Click for another cozy reminder"
      style={{ cursor: 'pointer' }}
    >
      <div className="motivational-illustration-wrap">
        <LilacWateringCan />
      </div>

      <div className="motivational-text-wrap">
        <p className="motivational-message">
          {MOTIVATIONAL_MESSAGES[index]}
        </p>
      </div>
    </div>
  );
}

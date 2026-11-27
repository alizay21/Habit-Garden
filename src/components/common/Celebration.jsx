import React, { useEffect } from 'react';
import { Sparkles, Heart, X } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';

export default function Celebration() {
  const { showCelebration, setShowCelebration } = useHabits();

  useEffect(() => {
    if (showCelebration) {
      const timer = setTimeout(() => {
        setShowCelebration(false);
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [showCelebration, setShowCelebration]);

  if (!showCelebration) return null;

  return (
    <div className="celebration-overlay" onClick={() => setShowCelebration(false)}>
      {/* Falling petal animations in CSS */}
      <div className="petal-container">
        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className={`falling-petal petal-${i % 4}`}
            style={{
              left: `${(i * 5.5) + (i % 3) * 2}%`,
              animationDelay: `${(i * 0.25)}s`,
              animationDuration: `${3 + (i % 3)}s`
            }}
          />
        ))}
      </div>

      <div className="celebration-card" onClick={(e) => e.stopPropagation()}>
        <button
          className="celebration-close-btn"
          onClick={() => setShowCelebration(false)}
        >
          <X size={18} />
        </button>

        <div className="celebration-badge">🌸✨</div>
        <h2 className="celebration-title">Blooming Wonderful!</h2>
        <p className="celebration-desc">
          You completed all your habits for today! Your garden is flourishing and your little plants are glowing with joy.
        </p>

        <div className="celebration-reward-pill">
          <span>+20 Bonus XP Earned</span>
          <Sparkles size={16} />
        </div>

        <button
          className="celebration-dismiss-btn"
          onClick={() => setShowCelebration(false)}
        >
          Admire Garden ♡
        </button>
      </div>
    </div>
  );
}

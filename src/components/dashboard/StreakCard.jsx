import React from 'react';
import { useHabits } from '../../context/HabitContext';
import CozyCatCompanion from '../illustrations/CozyCatCompanion';

export default function StreakCard() {
  const { profile, progressPercentage, completedHabits, totalHabits, showCelebration } = useHabits();

  // Determine cat emotional state dynamically
  const catState = showCelebration || (progressPercentage === 100 && totalHabits > 0)
    ? 'excited'
    : completedHabits > 0
    ? 'happy'
    : 'resting';

  return (
    <div className="streak-card">
      <div className="streak-card-header">
        <h3 className="streak-card-title">
          Your Streak <span className="streak-fire">🔥</span>
        </h3>
        <div className="streak-days-display">
          <span className="streak-number">{profile.streak || 7}</span>
          <span className="streak-unit">days</span>
        </div>
        <p className="streak-subtitle">
          {progressPercentage === 100
            ? 'Garden flourishing today! ♡'
            : 'Keep going! '}
          <span className="streak-heart">♡</span>
        </p>
      </div>

      <div className="streak-cat-illustration-wrap">
        <CozyCatCompanion
          state={catState}
          streakDays={profile.streak || 7}
        />
      </div>
    </div>
  );
}

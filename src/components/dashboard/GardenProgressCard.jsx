import React from 'react';
import { Sprout } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';
import GreenhouseIllustration from '../illustrations/GreenhouseIllustration';

export default function GardenProgressCard() {
  const { progressPercentage, completedHabits, totalHabits } = useHabits();

  const remainingHabits = Math.max(0, totalHabits - completedHabits);

  const getProgressMessage = () => {
    if (totalHabits === 0) return 'Plant your first habit seed to begin! 🌱';
    if (progressPercentage === 100) return 'All habits completed! Your garden is in full bloom! 🌸';
    if (progressPercentage >= 75) return 'Almost there! A little more care and your garden will bloom! 🌿';
    if (progressPercentage >= 50) return 'Halfway there! Your garden is growing beautifully! 🌻';
    if (completedHabits > 0) return 'Off to a wonderful start! Keep watering your day! 🌱';
    return 'Complete all habits to help your garden flourish!';
  };

  return (
    <div className="garden-progress-card">
      <div className="progress-card-header">
        <div className="progress-title-wrap">
          <div className="title-sprout-icon-box">
            <Sprout size={18} className="progress-sprout-icon" color="#407535" />
          </div>
          <h3 className="progress-title">Garden Progress</h3>
        </div>

        {totalHabits > 0 && (
          <span className="progress-meta-count">
            {completedHabits}/{totalHabits} done
          </span>
        )}
      </div>

      {/* Progress Bar & Percentage */}
      <div className="progress-bar-row">
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <span className="progress-percentage-text">{progressPercentage}%</span>
      </div>

      <p className="progress-subtitle">
        {getProgressMessage()}
      </p>

      {/* Greenhouse Illustration */}
      <div className="progress-greenhouse-wrap">
        <GreenhouseIllustration />
      </div>
    </div>
  );
}

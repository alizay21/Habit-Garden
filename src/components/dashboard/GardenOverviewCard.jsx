import React from 'react';
import { Sprout, Droplets, Star } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';
import GardenScene from '../illustrations/GardenScene';

export default function GardenOverviewCard({ onSelectPlant, onOpenAddHabit }) {
  const { profile, habits, inventory } = useHabits();

  // Map habits to real garden plants
  const gardenPlants = habits.map((h, index) => ({
    id: h.id,
    plantType: h.plantType || (index === 0 ? 'sprout' : index === 1 ? 'tulip' : 'sunflower'),
    name: h.plantName || h.title,
    habitTitle: h.title,
    stage: h.completed ? 3 : 1,
    completed: h.completed
  }));

  return (
    <div className="garden-overview-card">
      {/* Top Left Badge: Day X */}
      <div className="garden-badge-day">
        <Sprout size={16} className="badge-sprout-icon" color="#4F8943" />
        <span className="badge-day-text">Day {profile.day || 7}</span>
      </div>

      {/* Top Right Floating Summary Card */}
      <div className="garden-floating-stats">
        {/* Water drops */}
        <div className="floating-stat-item">
          <div className="stat-icon-water">
            <Droplets size={18} fill="#75C2F6" color="#3B92CE" />
          </div>
          <div className="stat-text-wrap">
            <span className="stat-value">{profile.waterDrops} / {profile.maxWaterDrops}</span>
            <span className="stat-label">Water drops</span>
          </div>
        </div>

        {/* Divider */}
        <div className="floating-stat-divider" />

        {/* Total XP */}
        <div className="floating-stat-item">
          <div className="stat-icon-xp">
            <Star size={18} fill="#FAD161" color="#D19C1D" />
          </div>
          <div className="stat-text-wrap">
            <span className="stat-value">{profile.totalXP} XP</span>
            <span className="stat-label">Total XP</span>
          </div>
        </div>
      </div>

      {/* Garden Scene Illustration */}
      <div className="garden-scene-container">
        <GardenScene
          plants={gardenPlants}
          inventory={inventory}
          onPlantClick={onSelectPlant}
          onEmptyPlotClick={onOpenAddHabit}
        />
      </div>
    </div>
  );
}

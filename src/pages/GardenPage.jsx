import React, { useState } from 'react';
import { Sprout, Droplets, Sparkles, Plus, Flower2, Home, Check } from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import GardenScene from '../components/illustrations/GardenScene';
import PlantModal from '../components/modals/PlantModal';

const GARDEN_DECORATIONS = [
  { id: 'decor_cottage', name: 'Cozy Pink Cottage', icon: '🏡', unlocked: true },
  { id: 'decor_fence', name: 'Rustic Wooden Fence', icon: '🪵', unlocked: true },
  { id: 'decor_path', name: 'Cobblestone Path', icon: '🪨', unlocked: true },
  { id: 'decor_greenhouse', name: 'Glass Greenhouse', icon: '🏛️', unlocked: true },
  { id: 'decor_bench', name: 'Wooden Garden Bench', icon: '🪑', unlocked: false },
  { id: 'decor_birdbath', name: 'Stone Birdbath', icon: '🕊️', unlocked: false },
  { id: 'decor_lanterns', name: 'Fairy Lanterns', icon: '🏮', unlocked: false },
  { id: 'decor_windmill', name: 'Cozy Windmill', icon: '🌾', unlocked: false },
  { id: 'decor_cat_bed', name: 'Cozy Cat Cushion', icon: '🐱', unlocked: false }
];

export default function GardenPage() {
  const { profile, habits, inventory, waterPlant } = useHabits();
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [activeTab, setActiveTab] = useState('plants');
  const [waterFeedback, setWaterFeedback] = useState('');

  // Map habits to full garden plants
  const gardenPlants = habits.map((h, i) => ({
    id: h.id,
    plantType: h.plantType || (i % 2 === 0 ? 'tulip' : 'sunflower'),
    name: h.plantName || h.title,
    habitTitle: h.title,
    stage: h.completed ? 3 : 1,
    completed: h.completed
  }));

  const handleWaterAll = () => {
    if (profile.waterDrops < 10) {
      setWaterFeedback('Not enough water drops! Complete habits today to earn drops.');
      setTimeout(() => setWaterFeedback(''), 3000);
      return;
    }

    const res = waterPlant('all', 10);
    setWaterFeedback(res.message);
    setTimeout(() => setWaterFeedback(''), 3000);
  };

  return (
    <div className="garden-page-container">
      {/* Garden Header */}
      <div className="garden-page-header">
        <div>
          <h2 className="garden-page-title">
            Your Virtual Garden <span className="heart-accent">🌱</span>
          </h2>
          <p className="garden-page-subtitle">
            Every habit you nurture blooms into a vibrant, peaceful flower.
          </p>
        </div>

        <div className="garden-stats-pills">
          <div className="stat-pill water">
            <Droplets size={16} fill="#75C2F6" color="#3B92CE" />
            <span>{profile.waterDrops} / {profile.maxWaterDrops} Drops</span>
          </div>
          <div className="stat-pill xp">
            <Sparkles size={16} fill="#FAD161" color="#D19C1D" />
            <span>{profile.totalXP} XP</span>
          </div>
          <button
            className="water-all-btn"
            onClick={handleWaterAll}
            disabled={profile.waterDrops < 10}
          >
            <Droplets size={16} /> Water Garden
          </button>
        </div>
      </div>

      {waterFeedback && (
        <div className="garden-feedback-toast">
          <Sparkles size={16} /> {waterFeedback}
        </div>
      )}

      {/* Large Panoramic Garden Scene */}
      <div className="garden-panoramic-card">
        <div className="panoramic-badge-bar">
          <span className="garden-level-pill">
            <Sprout size={15} /> Day {profile.day} Sanctuary
          </span>
          <span className="garden-blooms-count">
            {habits.filter((h) => h.completed).length} of {habits.length} Flowers Blooming
          </span>
        </div>
        <div className="panoramic-scene-wrap">
          <GardenScene
            plants={gardenPlants}
            inventory={inventory}
            onPlantClick={(p) => setSelectedPlant(p)}
          />
        </div>
      </div>

      {/* Garden Tabs: Plants & Customizations */}
      <div className="garden-tab-controls">
        <button
          className={`garden-tab-btn ${activeTab === 'plants' ? 'active' : ''}`}
          onClick={() => setActiveTab('plants')}
        >
          <Flower2 size={18} />
          <span>My Plants ({habits.length})</span>
        </button>
        <button
          className={`garden-tab-btn ${activeTab === 'decor' ? 'active' : ''}`}
          onClick={() => setActiveTab('decor')}
        >
          <Home size={18} />
          <span>Garden Decorations</span>
        </button>
      </div>

      {/* Tab 1: Plants Grid */}
      {activeTab === 'plants' && (
        <div className="plants-detail-grid">
          {habits.length === 0 ? (
            <div className="plants-empty-state">
              <span className="empty-emoji">🪴</span>
              <h3>No plants yet!</h3>
              <p>Go to Home to plant your first habit seed.</p>
            </div>
          ) : (
            habits.map((habit) => {
              const isBlooming = habit.completed;
              return (
                <div
                  key={habit.id}
                  className={`plant-status-card ${isBlooming ? 'blooming' : 'growing'}`}
                  onClick={() =>
                    setSelectedPlant({
                      id: habit.id,
                      name: habit.plantName || habit.title,
                      plantType: habit.plantType,
                      habitTitle: habit.title,
                      stage: isBlooming ? 3 : 1,
                      completed: isBlooming
                    })
                  }
                >
                  <div className="plant-card-top">
                    <span className="plant-big-icon">
                      {habit.plantType === 'sunflower'
                        ? '🌻'
                        : habit.plantType === 'tulip'
                        ? '🌷'
                        : habit.plantType === 'rose'
                        ? '🌹'
                        : habit.plantType === 'daisy'
                        ? '🌼'
                        : habit.plantType === 'lavender'
                        ? '🌾'
                        : habit.plantType === 'sakura'
                        ? '🌸'
                        : habit.plantType === 'strawberry'
                        ? '🍓'
                        : habit.plantType === 'succulent'
                        ? '🪴'
                        : '🌱'}
                    </span>
                    <span className={`plant-status-pill ${isBlooming ? 'blooming' : ''}`}>
                      {isBlooming ? 'Full Bloom 🌸' : 'Sprouting 🌱'}
                    </span>
                  </div>

                  <h4 className="plant-name-heading">{habit.plantName || habit.title}</h4>
                  <p className="plant-linked-habit">Habit: {habit.title}</p>

                  <div className="plant-growth-bar">
                    <div
                      className="growth-fill"
                      style={{ width: isBlooming ? '100%' : '35%' }}
                    />
                  </div>

                  <div className="plant-card-footer">
                    <span className="plant-stage-label">
                      {isBlooming ? 'Watered Today' : 'Awaiting Habit'}
                    </span>
                    <span className="plant-click-hint">Click to inspect →</span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Tab 2: Decorations */}
      {activeTab === 'decor' && (
        <div className="decorations-grid">
          {GARDEN_DECORATIONS.map((decor) => {
            const isOwned = decor.unlocked || inventory.includes(decor.id);
            return (
              <div key={decor.id} className={`decor-card ${isOwned ? 'owned' : 'locked'}`}>
                <div className="decor-icon-wrap">
                  <span className="decor-emoji">{decor.icon}</span>
                </div>
                <h4 className="decor-name">{decor.name}</h4>
                <div className="decor-status">
                  {isOwned ? (
                    <span className="status-badge placed">
                      <Check size={14} /> Active in Garden
                    </span>
                  ) : (
                    <span className="status-badge locked">
                      Unlock in Shop
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Plant Inspection Modal */}
      <PlantModal
        isOpen={Boolean(selectedPlant)}
        plant={selectedPlant}
        onClose={() => setSelectedPlant(null)}
      />
    </div>
  );
}

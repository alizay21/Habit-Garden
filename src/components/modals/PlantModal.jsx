import React, { useState } from 'react';
import { X, Droplets, Sparkles, CheckCircle2 } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';

export default function PlantModal({ plant, isOpen, onClose }) {
  const { waterPlant, profile } = useHabits();
  const [feedback, setFeedback] = useState('');

  if (!isOpen || !plant) return null;

  const handleWater = () => {
    const res = waterPlant(plant.id, 10);
    setFeedback(res.message);
    setTimeout(() => {
      setFeedback('');
    }, 2800);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container plant-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-sprout-badge">🌱</div>
            <h3 className="modal-title">{plant.name || 'Garden Companion'}</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="plant-modal-body">
          <div className="plant-preview-hero">
            <span className="plant-hero-emoji">
              {plant.plantType === 'sunflower' ? '🌻' : plant.plantType === 'tulip' ? '🌷' : plant.plantType === 'rose' ? '🌹' : plant.plantType === 'daisy' ? '🌼' : '🌱'}
            </span>
            <div className="plant-stage-badge">
              Stage: {plant.stage >= 3 ? 'Blooming & Radiant' : 'Growing Sprout'}
            </div>
          </div>

          <div className="plant-info-grid">
            <div className="plant-info-tile">
              <span className="info-title">Linked Habit</span>
              <span className="info-val">{plant.habitTitle || 'Daily Habit'}</span>
            </div>
            <div className="plant-info-tile">
              <span className="info-title">Status</span>
              <span className="info-val">{plant.completed ? 'Watered Today ✔' : 'Needs Today’s Care'}</span>
            </div>
          </div>

          {feedback && (
            <div className="water-feedback-banner">
              <Sparkles size={16} /> {feedback}
            </div>
          )}

          <div className="plant-actions">
            <button
              className="btn-water-plant"
              onClick={handleWater}
              disabled={profile.waterDrops < 10}
            >
              <Droplets size={18} fill="#75C2F6" />
              <span>Water Plant (10 Drops)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { X, Sparkles, Sprout, Check } from 'lucide-react';
import { HABIT_ICONS, getHabitIcon } from '../../utils/iconMap';
import { useHabits } from '../../context/HabitContext';

const ALL_PLANT_DEFINITIONS = [
  { id: 'sprout', name: 'Baby Sprout', emoji: '🌱' },
  { id: 'tulip', name: 'Pink Tulip', emoji: '🌷' },
  { id: 'sunflower', name: 'Sunflower', emoji: '🌻' },
  { id: 'daisy', name: 'White Daisy', emoji: '🌼' },
  { id: 'rose', name: 'Velvet Rose', emoji: '🌹', requires: 'seed_rose' },
  { id: 'lavender', name: 'French Lavender', emoji: '🌾', requires: 'seed_lavender' },
  { id: 'sakura', name: 'Sakura Bonsai', emoji: '🌸', requires: 'seed_sakura' },
  { id: 'succulent', name: 'Rosette Succulent', emoji: '🪴', requires: 'seed_succulent' },
  { id: 'strawberry', name: 'Wild Strawberry', emoji: '🍓', requires: 'seed_strawberry' }
];

const CATEGORIES = ['Learning', 'Health', 'Fitness', 'Mindfulness', 'Productivity', 'Routine'];

export default function AddHabitModal({ isOpen, onClose, onSave, editingHabit = null }) {
  const { inventory } = useHabits();

  // Filter available plants: either default or owned in inventory
  const availablePlants = ALL_PLANT_DEFINITIONS.filter(
    (plant) => !plant.requires || inventory.includes(plant.requires)
  );

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Learning');
  const [frequency, setFrequency] = useState('daily');
  const [target, setTarget] = useState('20 mins');
  const [plantType, setPlantType] = useState('tulip');
  const [icon, setIcon] = useState('BookOpen');
  const [rewardXP, setRewardXP] = useState(10);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingHabit) {
      setTitle(editingHabit.title || '');
      setDescription(editingHabit.description || '');
      setCategory(editingHabit.category || 'Learning');
      setFrequency(editingHabit.frequency || 'daily');
      setTarget(editingHabit.target || '1 time');
      setPlantType(editingHabit.plantType || 'tulip');
      setIcon(editingHabit.icon || 'BookOpen');
      setRewardXP(editingHabit.rewardXP || 10);
    } else {
      setTitle('');
      setDescription('');
      setCategory('Learning');
      setFrequency('daily');
      setTarget('20 mins');
      setPlantType('tulip');
      setIcon('BookOpen');
      setRewardXP(10);
    }
    setError('');
  }, [editingHabit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a name for your habit seed!');
      return;
    }

    const selectedPlantDef = availablePlants.find((p) => p.id === plantType) || availablePlants[0];

    onSave({
      title: title.trim(),
      description: description.trim(),
      category,
      frequency,
      target,
      plantType,
      plantName: selectedPlantDef.name,
      icon,
      rewardXP: Number(rewardXP) || 10
    });

    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-sprout-badge">🌱</div>
            <h3 className="modal-title">
              {editingHabit ? 'Edit Habit' : 'Plant a New Habit'}
            </h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="modal-error-badge">{error}</div>}

          {/* Habit Name */}
          <div className="form-group">
            <label className="form-label">Habit Name *</label>
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Read for 20 minutes"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
              autoFocus
            />
          </div>

          {/* Target & Category */}
          <div className="form-row">
            <div className="form-group half">
              <label className="form-label">Daily Target</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. 20 mins, 8 glasses"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
              />
            </div>

            <div className="form-group half">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Select Habit Icon */}
          <div className="form-group">
            <label className="form-label">Select Habit Icon</label>
            <div className="icon-grid-selector">
              {HABIT_ICONS.map((item) => {
                const isSelected = icon === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    className={`icon-grid-btn ${isSelected ? 'selected' : ''}`}
                    onClick={() => setIcon(item.name)}
                    title={item.label}
                  >
                    {getHabitIcon(item.name, 18, isSelected ? '#3D6836' : '#69574A')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Companion Garden Plant */}
          <div className="form-group">
            <label className="form-label">
              Choose Garden Plant Companion{' '}
              <span className="unlocked-count-hint">({availablePlants.length} available)</span>
            </label>
            <div className="plant-grid-selector">
              {availablePlants.map((plant) => {
                const isSelected = plantType === plant.id;
                return (
                  <button
                    key={plant.id}
                    type="button"
                    className={`plant-select-btn ${isSelected ? 'selected' : ''}`}
                    onClick={() => setPlantType(plant.id)}
                  >
                    <span className="plant-emoji">{plant.emoji}</span>
                    <span className="plant-name">{plant.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reward XP */}
          <div className="form-group">
            <label className="form-label">XP Reward upon completion</label>
            <div className="reward-options-row">
              {[10, 15, 20].map((val) => (
                <button
                  key={val}
                  type="button"
                  className={`reward-pill-btn ${rewardXP === val ? 'selected' : ''}`}
                  onClick={() => setRewardXP(val)}
                >
                  +{val} XP
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-save">
              {editingHabit ? 'Save Changes' : 'Plant Habit 🌱'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

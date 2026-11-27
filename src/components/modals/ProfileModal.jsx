import React, { useState } from 'react';
import { X, User, Heart } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';

const AVATARS = [
  { id: 'cat', emoji: '🐱', name: 'Cozy Kitten' },
  { id: 'gardener', emoji: '👩‍🌾', name: 'Little Gardener' },
  { id: 'sprout', emoji: '🌱', name: 'Sweet Sprout' },
  { id: 'fox', emoji: '🦊', name: 'Forest Fox' },
  { id: 'bear', emoji: '🐻', name: 'Honey Bear' },
  { id: 'bunny', emoji: '🐰', name: 'Garden Bunny' }
];

export default function ProfileModal({ isOpen, onClose }) {
  const { profile, setProfile } = useHabits();
  const [name, setName] = useState(profile.name || 'Alizay');
  const [avatar, setAvatar] = useState(profile.avatar || 'cat');

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    setProfile((prev) => ({
      ...prev,
      name: name.trim() || 'Gardener',
      avatar
    }));
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-sprout-badge">🌸</div>
            <h3 className="modal-title">Edit Gardener Profile</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSave} className="modal-form">
          <div className="form-group">
            <label className="form-label">Gardener Name</label>
            <input
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label">Choose Avatar</label>
            <div className="avatar-grid-selector">
              {AVATARS.map((av) => {
                const isSelected = avatar === av.id;
                return (
                  <button
                    key={av.id}
                    type="button"
                    className={`avatar-choice-btn ${isSelected ? 'selected' : ''}`}
                    onClick={() => setAvatar(av.id)}
                  >
                    <span className="avatar-choice-emoji">{av.emoji}</span>
                    <span className="avatar-choice-label">{av.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-save">
              Save Profile ♡
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

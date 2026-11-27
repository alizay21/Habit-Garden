import React, { useState, useRef } from 'react';
import { User, Palette, Trash2, RotateCcw, Download, Upload, Check, Sparkles, Volume2, VolumeX, AlertCircle } from 'lucide-react';
import { useHabits } from '../context/HabitContext';
import ConfirmModal from '../components/modals/ConfirmModal';

const THEMES = [
  { id: 'cozy-cream', name: 'Cozy Cream (Original)', primary: '#FAF7F2', accent: '#D4E7D0' },
  { id: 'soft-sage', name: 'Morning Sage', primary: '#F4F9F2', accent: '#BFE0B8' },
  { id: 'rose-blossom', name: 'Rose Blossom', primary: '#FFF3F4', accent: '#F8CAD3' },
  { id: 'twilight-lilac', name: 'Twilight Lilac', primary: '#F6F2FA', accent: '#DED3F7' }
];

const AVATARS = [
  { id: 'cat', emoji: '🐱', name: 'Cozy Kitten' },
  { id: 'gardener', emoji: '👩‍🌾', name: 'Little Gardener' },
  { id: 'sprout', emoji: '🌱', name: 'Sweet Sprout' },
  { id: 'fox', emoji: '🦊', name: 'Forest Fox' },
  { id: 'bear', emoji: '🐻', name: 'Honey Bear' },
  { id: 'bunny', emoji: '🐰', name: 'Garden Bunny' }
];

export default function SettingsPage() {
  const { profile, setProfile, resetGardenProgress, clearAllData, loadMockupData } = useHabits();

  const [name, setName] = useState(profile.name || 'Alizay');
  const [avatar, setAvatar] = useState(profile.avatar || 'cat');
  const [selectedTheme, setSelectedTheme] = useState(profile.theme || 'cozy-cream');
  const [soundEnabled, setSoundEnabled] = useState(profile.soundEnabled ?? true);
  const [dayNumber, setDayNumber] = useState(profile.day || 7);
  const [successToast, setSuccessToast] = useState('');
  const [errorToast, setErrorToast] = useState('');

  const fileInputRef = useRef(null);

  // Confirmation modals
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const showToast = (msg, isErr = false) => {
    if (isErr) {
      setErrorToast(msg);
      setTimeout(() => setErrorToast(''), 3500);
    } else {
      setSuccessToast(msg);
      setTimeout(() => setSuccessToast(''), 3500);
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfile((prev) => ({
      ...prev,
      name: name.trim() || 'Gardener',
      avatar,
      theme: selectedTheme,
      soundEnabled,
      day: Math.max(1, Number(dayNumber) || 1)
    }));
    showToast('Profile and preferences updated ♡');
  };

  const handleExportData = () => {
    const data = {
      profile,
      habits: JSON.parse(localStorage.getItem('little_bloom_habits') || '[]'),
      inventory: JSON.parse(localStorage.getItem('little_bloom_inventory') || '[]'),
      journal: JSON.parse(localStorage.getItem('little_bloom_journal') || '[]'),
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `little-bloom-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup downloaded successfully!');
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.profile && parsed.habits) {
          localStorage.setItem('little_bloom_profile', JSON.stringify(parsed.profile));
          localStorage.setItem('little_bloom_habits', JSON.stringify(parsed.habits));
          if (parsed.inventory) {
            localStorage.setItem('little_bloom_inventory', JSON.stringify(parsed.inventory));
          }
          if (parsed.journal) {
            localStorage.setItem('little_bloom_journal', JSON.stringify(parsed.journal));
          }
          window.location.reload();
        } else {
          showToast('Invalid backup file structure.', true);
        }
      } catch (err) {
        showToast('Error reading JSON backup file.', true);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="settings-page-container">
      <div className="settings-page-header">
        <h2 className="settings-page-title">
          Settings & Preferences <span className="settings-gear-emoji">⚙️</span>
        </h2>
        <p className="settings-page-subtitle">
          Personalize your Little Bloom experience, manage your profile, and safeguard your garden.
        </p>
      </div>

      {successToast && (
        <div className="settings-toast-banner">
          <Sparkles size={16} /> {successToast}
        </div>
      )}

      {errorToast && (
        <div className="settings-toast-banner error">
          <AlertCircle size={16} /> {errorToast}
        </div>
      )}

      <form onSubmit={handleSaveProfile} className="settings-cards-stack">
        {/* Profile Card */}
        <div className="settings-box">
          <div className="box-header">
            <User size={20} color="#614B3B" />
            <h3 className="box-title">Gardener Identity</h3>
          </div>

          <div className="form-row">
            <div className="form-group half">
              <label className="form-label">Display Name</label>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alizay"
              />
              <span className="form-hint">Displayed in the top dashboard greeting.</span>
            </div>

            <div className="form-group half">
              <label className="form-label">Garden Journey Day</label>
              <input
                type="number"
                min="1"
                className="form-input"
                value={dayNumber}
                onChange={(e) => setDayNumber(e.target.value)}
              />
              <span className="form-hint">Displayed on the Day badge in the garden.</span>
            </div>
          </div>

          <div className="form-group" style={{ marginTop: '12px' }}>
            <label className="form-label">Profile Avatar</label>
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
        </div>

        {/* Audio Sound Effects */}
        <div className="settings-box">
          <div className="box-header">
            {soundEnabled ? <Volume2 size={20} color="#614B3B" /> : <VolumeX size={20} color="#8E7866" />}
            <h3 className="box-title">Sound Effects</h3>
          </div>

          <div className="sound-toggle-row">
            <div>
              <h4 className="sound-toggle-title">Cozy Sound Effects</h4>
              <p className="sound-toggle-desc">
                Play pleasant chimes, water droplets, and celebrations when interacting with habits and your garden.
              </p>
            </div>
            <button
              type="button"
              className={`sound-switch-btn ${soundEnabled ? 'active' : ''}`}
              onClick={() => setSoundEnabled(!soundEnabled)}
            >
              <span className="switch-thumb" />
            </button>
          </div>
        </div>

        {/* Theme Preferences */}
        <div className="settings-box">
          <div className="box-header">
            <Palette size={20} color="#614B3B" />
            <h3 className="box-title">Visual Theme</h3>
          </div>

          <div className="themes-grid">
            {THEMES.map((theme) => {
              const isSelected = selectedTheme === theme.id;
              return (
                <div
                  key={theme.id}
                  className={`theme-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedTheme(theme.id)}
                >
                  <div className="theme-color-preview">
                    <span className="swatch primary" style={{ backgroundColor: theme.primary }} />
                    <span className="swatch accent" style={{ backgroundColor: theme.accent }} />
                  </div>
                  <span className="theme-name">{theme.name}</span>
                  {isSelected && <Check size={16} className="theme-check-icon" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Save Button */}
        <div className="settings-save-bar">
          <button type="submit" className="settings-save-btn">
            Save Preferences ♡
          </button>
        </div>
      </form>

      {/* Demo Showcase & Backup */}
      <div className="settings-box">
        <div className="box-header">
          <Sparkles size={20} color="#614B3B" />
          <h3 className="box-title">Showcase Data & Backup</h3>
        </div>
        <p className="box-desc">
          Instantly load the exact mockup demo state (Alizay, Day 7, 7-day streak, 120 XP, 30/40 Water drops, Read for 20 mins, Drink 8 glasses of water, Go for a walk, Study for 1 hour) or export/import your current data.
        </p>

        <div className="backup-buttons-row">
          <button
            type="button"
            className="action-pill-btn showcase"
            onClick={() => {
              loadMockupData();
              setName('Alizay');
              setAvatar('cat');
              setDayNumber(7);
              showToast('Restored exact mockup showcase data!');
            }}
          >
            <RotateCcw size={16} /> Restore Mockup Demo
          </button>

          <button
            type="button"
            className="action-pill-btn export"
            onClick={handleExportData}
          >
            <Download size={16} /> Export Garden JSON
          </button>

          <button
            type="button"
            className="action-pill-btn import"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} /> Import Backup JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            style={{ display: 'none' }}
            onChange={handleImportFile}
          />
        </div>
      </div>

      {/* Danger Zone */}
      <div className="settings-box danger-zone">
        <div className="box-header danger">
          <Trash2 size={20} color="#B53939" />
          <h3 className="box-title danger">Danger Zone</h3>
        </div>
        <p className="box-desc">
          Destructive actions are irreversible. Confirmation will be requested.
        </p>

        <div className="danger-actions-row">
          <button
            type="button"
            className="btn-danger-outline"
            onClick={() => setShowResetConfirm(true)}
          >
            Reset Garden Progress
          </button>
          <button
            type="button"
            className="btn-danger-solid"
            onClick={() => setShowClearConfirm(true)}
          >
            Clear All Data
          </button>
        </div>
      </div>

      {/* Confirmation Modals */}
      <ConfirmModal
        isOpen={showResetConfirm}
        title="Reset Garden Progress?"
        message="This will reset today's habit completions and return all plants to their sprout state for today. Your XP and streaks remain intact."
        confirmText="Reset Progress"
        isDestructive={true}
        onConfirm={() => {
          resetGardenProgress();
          showToast('Garden progress reset for today.');
        }}
        onClose={() => setShowResetConfirm(false)}
      />

      <ConfirmModal
        isOpen={showClearConfirm}
        title="Clear All Stored Data?"
        message="This will permanently delete all habits, streak counters, garden plants, XP, and journal entries. The app will return to a clean empty state."
        confirmText="Yes, Clear All"
        isDestructive={true}
        onConfirm={() => {
          clearAllData();
          setName('Gardener');
          setAvatar('sprout');
          setDayNumber(1);
          showToast('All data cleared. Starting fresh!');
        }}
        onClose={() => setShowClearConfirm(false)}
      />
    </div>
  );
}

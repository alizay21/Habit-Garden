import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, User, Sparkles, RotateCcw } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';

export default function HeaderGreeting({ onOpenProfileModal }) {
  const { profile, loadMockupData } = useHabits();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Determine time-of-day greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="dashboard-header">
      {/* Left greeting text */}
      <div className="header-greeting-left">
        <h2 className="header-greeting-title">
          {getGreeting()}, {profile.name || 'Friend'}! <span className="greeting-heart">♡</span>
        </h2>
        <div className="header-subtitle-wrap">
          <p className="header-subtitle">Let's grow your garden today!</p>
          <span className="sparkle-accent sparkle-float-1">✦</span>
          <span className="sparkle-accent small sparkle-float-2">✧</span>
        </div>
      </div>

      {/* Right Profile Pill & Dropdown */}
      <div className="header-profile-wrap" ref={dropdownRef}>
        <button
          className="profile-pill-button"
          onClick={() => setDropdownOpen((prev) => !prev)}
          aria-label="User profile menu"
        >
          <div className="profile-avatar-circle">
            {profile.avatar === 'cat' ? (
              <span className="avatar-emoji">🐱</span>
            ) : profile.avatar === 'gardener' ? (
              <span className="avatar-emoji">👩‍🌾</span>
            ) : profile.avatar === 'sprout' ? (
              <span className="avatar-emoji">🌱</span>
            ) : profile.avatar === 'fox' ? (
              <span className="avatar-emoji">🦊</span>
            ) : profile.avatar === 'bear' ? (
              <span className="avatar-emoji">🐻</span>
            ) : profile.avatar === 'bunny' ? (
              <span className="avatar-emoji">🐰</span>
            ) : (
              <User size={18} color="#7D6553" />
            )}
          </div>
          <ChevronDown size={16} className={`profile-chevron ${dropdownOpen ? 'open' : ''}`} />
        </button>

        {dropdownOpen && (
          <div className="profile-dropdown-menu">
            <div className="dropdown-user-info">
              <span className="dropdown-name">{profile.name}</span>
              <span className="dropdown-status">Day {profile.day} Gardener 🌱</span>
            </div>
            <div className="dropdown-divider" />
            <button
              className="dropdown-item"
              onClick={() => {
                setDropdownOpen(false);
                onOpenProfileModal();
              }}
            >
              <User size={16} /> Edit Profile & Avatar
            </button>
            <button
              className="dropdown-item"
              onClick={() => {
                loadMockupData();
                setDropdownOpen(false);
              }}
            >
              <RotateCcw size={16} /> Restore Mockup Demo
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

import React, { useState } from 'react';
import { Sprout, Calendar, Check, Plus, Edit2, Trash2, Sparkles } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';
import { getHabitIcon } from '../../utils/iconMap';

export default function TodaysHabitsCard({ onOpenAddModal, onOpenEditModal }) {
  const { habits, toggleHabit, deleteHabit } = useHabits();
  const [floatingXP, setFloatingXP] = useState(null); // { id, xp }

  const todayFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric'
  }).format(new Date());

  const handleToggle = (habit) => {
    const isNowCompleting = !habit.completed;
    toggleHabit(habit.id);

    if (isNowCompleting) {
      setFloatingXP({ id: habit.id, xp: habit.rewardXP || 10 });
      setTimeout(() => {
        setFloatingXP((prev) => (prev?.id === habit.id ? null : prev));
      }, 1400);
    }
  };

  return (
    <div className="todays-habits-card">
      {/* Header */}
      <div className="habits-card-header">
        <div className="habits-title-wrap">
          <div className="title-sprout-icon-box">
            <Sprout size={20} className="habits-sprout-icon" color="#48863A" />
          </div>
          <h3 className="habits-title">Today's Habits</h3>
        </div>

        <div className="habits-header-right">
          <div className="habits-date-badge">
            <Calendar size={15} className="habits-calendar-icon" color="#736052" />
            <span className="habits-date-text">{todayFormatted}</span>
          </div>

          <button
            className="habits-add-btn"
            onClick={onOpenAddModal}
            title="Add a new habit seed"
          >
            <Plus size={16} strokeWidth={2.6} />
            <span className="btn-text">Add Habit</span>
          </button>
        </div>
      </div>

      {/* Habit Rows List */}
      <div className="habits-list">
        {habits.length === 0 ? (
          <div className="habits-empty-state">
            <div className="empty-sprout-badge">🌱</div>
            <h4 className="empty-title">No habits planted yet!</h4>
            <p className="empty-subtitle">
              Plant your first habit seed to start growing your cozy virtual garden today.
            </p>
            <button className="empty-add-btn" onClick={onOpenAddModal}>
              <Plus size={16} /> Add Your First Habit
            </button>
          </div>
        ) : (
          habits.map((habit) => {
            const isDone = habit.completed;
            const isFloating = floatingXP?.id === habit.id;

            return (
              <div
                key={habit.id}
                className={`habit-row ${isDone ? 'completed' : 'incomplete'}`}
              >
                {/* Floating Reward Animation on Completion */}
                {isFloating && (
                  <div className="habit-floating-reward">
                    <Sparkles size={14} />
                    <span>+{floatingXP.xp} XP!</span>
                  </div>
                )}

                {/* Habit Icon with Rounded Dimensional Badge */}
                <div className={`habit-icon-wrap ${isDone ? 'done' : ''}`}>
                  {getHabitIcon(habit.icon, 20, isDone ? '#375E30' : '#695548')}
                </div>

                {/* Habit Details */}
                <div className="habit-content-wrap">
                  <span className={`habit-name ${isDone ? 'done-text' : ''}`}>
                    {habit.title}
                  </span>
                  {habit.target && (
                    <span className="habit-target-hint">{habit.target}</span>
                  )}
                  {habit.category && (
                    <span className="habit-category-tag">{habit.category}</span>
                  )}
                </div>

                {/* XP Reward Badge */}
                <div className="habit-xp-badge">
                  +{habit.rewardXP || 10} XP
                </div>

                {/* Quick Actions (Edit & Delete) */}
                <div className="habit-row-actions">
                  <button
                    className="action-icon-btn edit"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenEditModal(habit);
                    }}
                    title="Edit habit"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    className="action-icon-btn delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteHabit(habit.id);
                    }}
                    title="Delete habit"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                {/* Satisfying Animated Checkbox Button */}
                <button
                  className={`habit-checkbox-btn ${isDone ? 'checked' : 'unchecked'}`}
                  onClick={() => handleToggle(habit)}
                  aria-label={isDone ? 'Mark as incomplete' : 'Mark as complete'}
                >
                  {isDone && <Check size={16} strokeWidth={3.2} color="#FFFFFF" />}
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

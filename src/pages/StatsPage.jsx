import React from 'react';
import { Flame, Trophy, CheckCircle2, TrendingUp, Calendar, Sprout, Sparkles, Droplets } from 'lucide-react';
import { useHabits, getTodayKey } from '../context/HabitContext';

export default function StatsPage() {
  const { profile, habits, completedHabits, totalHabits, progressPercentage } = useHabits();

  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonthIndex = today.getMonth(); // 0-11
  const todayDateNum = today.getDate();

  const currentMonthName = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(today);

  // Total days in current month
  const totalDaysInMonth = new Date(currentYear, currentMonthIndex + 1, 0).getDate();
  const currentMonthDays = Array.from({ length: totalDaysInMonth }, (_, i) => i + 1);

  // Weekday offset for 1st day of month (Monday = 0, Sunday = 6)
  const firstDayOfMonth = new Date(currentYear, currentMonthIndex, 1).getDay();
  const firstDayOffset = (firstDayOfMonth + 6) % 7;

  // Calculate actual total habit completions across all history
  const totalCompletedAllTime = habits.reduce((acc, h) => {
    return acc + (h.completedDates || []).length;
  }, 0);

  // Calculate weekly stats (Monday through Sunday of the current week)
  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const todayDayOfWeekIndex = (today.getDay() + 6) % 7; // Monday = 0

  const mondayDate = new Date(today);
  mondayDate.setDate(today.getDate() - todayDayOfWeekIndex);

  const weeklyStats = daysOfWeek.map((dayName, idx) => {
    const dayDate = new Date(mondayDate);
    dayDate.setDate(mondayDate.getDate() + idx);
    const dayKey = getTodayKey(dayDate);

    // Count how many habits were completed on this exact date
    const count = habits.filter((h) => (h.completedDates || []).includes(dayKey)).length;
    const maxPossible = Math.max(totalHabits, 1);
    const pct = Math.round((count / maxPossible) * 100);

    return {
      day: dayName,
      count,
      pct,
      isToday: idx === todayDayOfWeekIndex,
      isFuture: idx > todayDayOfWeekIndex
    };
  });

  return (
    <div className="stats-page-container">
      {/* Page Header */}
      <div className="stats-page-header">
        <div>
          <h2 className="stats-page-title">
            Your Growth & Consistency <span className="stats-flame">📊</span>
          </h2>
          <p className="stats-page-subtitle">
            Every petal in your garden represents a promise kept to yourself.
          </p>
        </div>

        <div className="stats-header-pills">
          <div className="stat-pill water">
            <Droplets size={16} fill="#75C2F6" color="#3B92CE" />
            <span>{profile.waterDrops} / {profile.maxWaterDrops} Drops</span>
          </div>
          <div className="stat-pill xp">
            <Sparkles size={16} fill="#FAD161" color="#D19C1D" />
            <span>{profile.totalXP} XP</span>
          </div>
          <span className="garden-level-pill">
            <Sprout size={15} /> Day {profile.day || 7}
          </span>
        </div>
      </div>

      {/* 4 Summary Stat Tiles */}
      <div className="stats-summary-grid">
        {/* Tile 1: Current Streak */}
        <div className="stat-summary-tile streak">
          <div className="stat-tile-icon-wrap streak-icon">
            <Flame size={24} color="#D85C39" />
          </div>
          <div className="stat-tile-content">
            <span className="stat-tile-val">{profile.streak || 7} Days</span>
            <span className="stat-tile-label">Current Streak 🔥</span>
            <span className="stat-tile-sub">Daily consistency</span>
          </div>
        </div>

        {/* Tile 2: Longest Streak */}
        <div className="stat-summary-tile trophy">
          <div className="stat-tile-icon-wrap trophy-icon">
            <Trophy size={24} color="#C48D2A" />
          </div>
          <div className="stat-tile-content">
            <span className="stat-tile-val">{profile.longestStreak || 7} Days</span>
            <span className="stat-tile-label">Longest Streak 🏆</span>
            <span className="stat-tile-sub">Personal record</span>
          </div>
        </div>

        {/* Tile 3: Total Habits Completed */}
        <div className="stat-summary-tile check">
          <div className="stat-tile-icon-wrap check-icon">
            <CheckCircle2 size={24} color="#45833B" />
          </div>
          <div className="stat-tile-content">
            <span className="stat-tile-val">{totalCompletedAllTime}</span>
            <span className="stat-tile-label">Habits Checked Off 🌸</span>
            <span className="stat-tile-sub">Total lifetime blooms</span>
          </div>
        </div>

        {/* Tile 4: Today's Completion Rate */}
        <div className="stat-summary-tile rate">
          <div className="stat-tile-icon-wrap rate-icon">
            <TrendingUp size={24} color="#5D4B7D" />
          </div>
          <div className="stat-tile-content">
            <span className="stat-tile-val">{progressPercentage}%</span>
            <span className="stat-tile-label">Today's Bloom Rate</span>
            <span className="stat-tile-sub">{completedHabits} of {totalHabits} completed</span>
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="stats-charts-row">
        {/* Weekly Completion Bar Chart */}
        <div className="stats-card-box weekly-chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Weekly Habit Consistency</h3>
              <p className="chart-subtitle">Habits checked off each day of this week</p>
            </div>
            <span className="chart-badge">This Week</span>
          </div>

          <div className="weekly-bar-container">
            {weeklyStats.map((item) => {
              const maxPossible = Math.max(totalHabits, 1);
              const heightPct = item.isFuture ? 0 : item.count === 0 ? 6 : Math.max(18, item.pct);

              return (
                <div key={item.day} className={`bar-column ${item.isToday ? 'today-col' : ''}`}>
                  <div className="bar-track">
                    <div
                      className={`bar-fill ${item.isToday ? 'today-fill' : item.isFuture ? 'future-fill' : 'past-fill'}`}
                      style={{ height: `${heightPct}%` }}
                    >
                      <span className="bar-count-tooltip">
                        {item.isFuture ? '–' : `${item.count}/${maxPossible}`}
                      </span>
                    </div>
                  </div>
                  <span className={`bar-day-label ${item.isToday ? 'today-label' : ''}`}>
                    {item.day}
                    {item.isToday && <span className="today-dot" />}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly Calendar View */}
        <div className="stats-card-box calendar-history-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">{currentMonthName} Garden Calendar</h3>
              <p className="chart-subtitle">Blooming flowers mark completed habit days</p>
            </div>
            <span className="chart-badge">
              <Calendar size={14} /> {currentYear}
            </span>
          </div>

          <div className="calendar-grid">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
              <span key={i} className="calendar-weekday-header">
                {d}
              </span>
            ))}

            {/* Empty slots for month starting offset */}
            {Array.from({ length: firstDayOffset }).map((_, i) => (
              <span key={`empty-${i}`} className="calendar-day-empty" />
            ))}

            {currentMonthDays.map((dayNum) => {
              const cellDate = new Date(currentYear, currentMonthIndex, dayNum);
              const cellKey = getTodayKey(cellDate);
              const hasCompletions = habits.some((h) => (h.completedDates || []).includes(cellKey));
              const isToday = dayNum === todayDateNum;
              const isFuture = dayNum > todayDateNum;

              return (
                <div
                  key={dayNum}
                  className={`calendar-day-cell ${
                    isToday
                      ? 'today-cell'
                      : hasCompletions
                      ? 'completed-cell'
                      : isFuture
                      ? 'future-cell'
                      : 'missed-cell'
                  }`}
                  title={`${currentMonthName} ${dayNum}: ${hasCompletions ? 'Habits completed!' : isFuture ? 'Upcoming' : 'Rest day'}`}
                >
                  <span className="day-number">{dayNum}</span>
                  {isToday ? (
                    <span className="bloom-indicator">{hasCompletions ? '🌸' : '🌱'}</span>
                  ) : hasCompletions ? (
                    <span className="bloom-indicator">🌸</span>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Individual Habit Breakdown */}
      <div className="habit-breakdown-card">
        <div className="breakdown-header">
          <h3 className="breakdown-title">Habit Performance & Linked Garden Blooms</h3>
          <p className="breakdown-subtitle">Track individual plant growth and consistency</p>
        </div>

        <div className="breakdown-table">
          {habits.length === 0 ? (
            <p className="breakdown-empty">No habits added yet.</p>
          ) : (
            habits.map((habit) => (
              <div key={habit.id} className="breakdown-row">
                <div className="breakdown-habit-info">
                  <span className="breakdown-plant-emoji">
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
                  <div>
                    <h4 className="breakdown-name">{habit.title}</h4>
                    <span className="breakdown-meta">
                      {habit.category} • Target: {habit.target} • {habit.completedDates?.length || 0} days recorded
                    </span>
                  </div>
                </div>

                <div className="breakdown-streak-wrap">
                  <span className="breakdown-streak-val">
                    {habit.completed ? 'Watered Today 💧' : 'Pending Today ⏳'}
                  </span>
                  <span className={`breakdown-status-tag ${habit.completed ? 'done' : 'pending'}`}>
                    {habit.completed ? '✔ Completed' : '○ In Progress'}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

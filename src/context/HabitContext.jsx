import React, { createContext, useContext, useState, useEffect } from 'react';
import { sounds } from '../utils/soundEffects';

const HabitContext = createContext();

// Format date helper: YYYY-MM-DD
export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// Generate past dates for initial mockup consistency
function getPastDateKey(daysAgo) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return getTodayKey(d);
}

const todayKey = getTodayKey();

// Mockup showcase initial habits: 6 past days + today = 7-day streak for Day 7
const past6Days = [
  getPastDateKey(6),
  getPastDateKey(5),
  getPastDateKey(4),
  getPastDateKey(3),
  getPastDateKey(2),
  getPastDateKey(1)
];

const INITIAL_HABITS = [
  {
    id: 'habit-1',
    title: 'Read for 20 minutes',
    icon: 'BookOpen',
    category: 'Learning',
    rewardXP: 10,
    waterReward: 10,
    plantType: 'sprout',
    plantName: 'Little Sprout',
    target: '20 mins',
    frequency: 'daily',
    completedDates: [...past6Days, todayKey]
  },
  {
    id: 'habit-2',
    title: 'Drink 8 glasses of water',
    icon: 'GlassWater',
    category: 'Health',
    rewardXP: 10,
    waterReward: 10,
    plantType: 'tulip',
    plantName: 'Pink Tulip',
    target: '8 glasses',
    frequency: 'daily',
    completedDates: [...past6Days, todayKey]
  },
  {
    id: 'habit-3',
    title: 'Go for a walk',
    icon: 'Footprints',
    category: 'Fitness',
    rewardXP: 10,
    waterReward: 10,
    plantType: 'sunflower',
    plantName: 'Sunburst',
    target: '30 mins',
    frequency: 'daily',
    completedDates: [...past6Days, todayKey]
  },
  {
    id: 'habit-4',
    title: 'Study for 1 hour',
    icon: 'GraduationCap',
    category: 'Productivity',
    rewardXP: 10,
    waterReward: 10,
    plantType: 'daisy',
    plantName: 'White Daisy',
    target: '1 hour',
    frequency: 'daily',
    completedDates: [...past6Days] // Incomplete today (3/4 = 75% bloom rate)
  }
];

const INITIAL_PROFILE = {
  name: 'Alizay',
  avatar: 'cat',
  day: 7,
  streak: 7,
  longestStreak: 7,
  waterDrops: 30,
  maxWaterDrops: 40,
  totalXP: 120,
  theme: 'cozy-cream',
  soundEnabled: true,
  createdAt: new Date().toISOString()
};

const INITIAL_INVENTORY = ['seed_sunflower', 'seed_tulip', 'decor_fence', 'decor_cottage', 'decor_path'];

export function HabitProvider({ children }) {
  // Load profile
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('little_bloom_profile');
      return saved ? { ...INITIAL_PROFILE, ...JSON.parse(saved) } : INITIAL_PROFILE;
    } catch (e) {
      return INITIAL_PROFILE;
    }
  });

  // Load habits
  const [habits, setHabits] = useState(() => {
    try {
      const saved = localStorage.getItem('little_bloom_habits');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Normalize habits to ensure completedDates array exists
        const loaded = parsed.map((h) => ({
          ...h,
          completedDates: Array.isArray(h.completedDates)
            ? h.completedDates
            : h.completed
            ? [todayKey]
            : []
        }));

        // Backfill migration: if default showcase habits only had <= 4 dates, ensure 7-day consistency
        const isDefaultSet = loaded.length === 4 && loaded.some((h) => h.id === 'habit-1');
        const needsBackfill = isDefaultSet && loaded.every((h) => (h.completedDates || []).length <= 4);

        if (needsBackfill) {
          return loaded.map((h, i) => {
            const hasToday = (h.completedDates || []).includes(todayKey) || i < 3;
            const combined = Array.from(new Set([
              ...past6Days,
              ...(h.completedDates || []),
              ...(hasToday ? [todayKey] : [])
            ]));
            return {
              ...h,
              completedDates: combined
            };
          });
        }

        return loaded;
      }
      return INITIAL_HABITS;
    } catch (e) {
      return INITIAL_HABITS;
    }
  });

  // Load inventory
  const [inventory, setInventory] = useState(() => {
    try {
      const saved = localStorage.getItem('little_bloom_inventory');
      return saved ? JSON.parse(saved) : INITIAL_INVENTORY;
    } catch (e) {
      return INITIAL_INVENTORY;
    }
  });

  // Load journal entries
  const [journalEntries, setJournalEntries] = useState(() => {
    try {
      const saved = localStorage.getItem('little_bloom_journal');
      return saved ? JSON.parse(saved) : [
        {
          id: 'j-1',
          date: 'Nov 27',
          fullDate: 'Friday, Nov 27',
          habitsCompleted: 3,
          text: 'Your garden looks happier already ♡',
          note: 'Read a lovely chapter of my book and enjoyed the morning sunshine.'
        },
        {
          id: 'j-2',
          date: 'Nov 26',
          fullDate: 'Thursday, Nov 26',
          habitsCompleted: 4,
          text: 'A flourishing day in the garden!',
          note: 'Watered all my plants and reached a new streak milestone.'
        }
      ];
    } catch (e) {
      return [];
    }
  });

  const [showCelebration, setShowCelebration] = useState(false);

  // Sync sound setting
  useEffect(() => {
    sounds.enabled = profile.soundEnabled ?? true;
  }, [profile.soundEnabled]);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('little_bloom_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('little_bloom_habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('little_bloom_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('little_bloom_journal', JSON.stringify(journalEntries));
  }, [journalEntries]);

  // Dynamic habit mapping with today's completion status
  const currentToday = getTodayKey();
  const normalizedHabits = habits.map((h) => {
    const isCompleted = (h.completedDates || []).includes(currentToday);
    return {
      ...h,
      completed: isCompleted
    };
  });

  // Derived metrics
  const totalHabits = normalizedHabits.length;
  const completedHabits = normalizedHabits.filter((h) => h.completed).length;
  const progressPercentage = totalHabits > 0 ? Math.round((completedHabits / totalHabits) * 100) : 0;

  // Real Dynamic Streak Calculation
  const calculateDynamicStreak = (habitsList = habits) => {
    if (!habitsList || habitsList.length === 0) return 0;

    let streak = 0;
    const checkDate = new Date();

    // Check if today has at least one completed habit
    const hasTodayCompleted = habitsList.some((h) => (h.completedDates || []).includes(getTodayKey(checkDate)));
    if (hasTodayCompleted) {
      streak++;
    }

    // Check backwards from yesterday
    while (true) {
      checkDate.setDate(checkDate.getDate() - 1);
      const key = getTodayKey(checkDate);
      const hasCompleted = habitsList.some((h) => (h.completedDates || []).includes(key));
      if (hasCompleted) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  // Real Dynamic Longest Streak Calculation
  const calculateLongestStreak = (habitsList = habits) => {
    if (!habitsList || habitsList.length === 0) return 0;

    const activeDates = new Set();
    habitsList.forEach((h) => {
      (h.completedDates || []).forEach((d) => activeDates.add(d));
    });

    if (activeDates.size === 0) return 0;

    const sorted = Array.from(activeDates).sort();
    let maxRun = 0;
    let currentRun = 0;
    let prev = null;

    for (const dateStr of sorted) {
      const parts = dateStr.split('-').map(Number);
      const cur = new Date(parts[0], parts[1] - 1, parts[2]);

      if (prev) {
        const diffMs = cur.getTime() - prev.getTime();
        const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
        if (diffDays === 1) {
          currentRun++;
        } else if (diffDays > 1) {
          currentRun = 1;
        }
      } else {
        currentRun = 1;
      }
      prev = cur;
      if (currentRun > maxRun) {
        maxRun = currentRun;
      }
    }

    return Math.max(maxRun, profile.longestStreak || 7);
  };

  const currentStreak = calculateDynamicStreak(habits);
  const longestStreak = calculateLongestStreak(habits);

  // Toggle habit completion
  const toggleHabit = (id) => {
    const curToday = getTodayKey();

    setHabits((prev) => {
      const targetHabit = prev.find((h) => h.id === id);
      if (!targetHabit) return prev;

      const isCurrentlyCompleted = (targetHabit.completedDates || []).includes(curToday);
      const isNowCompleted = !isCurrentlyCompleted;

      const nextHabits = prev.map((h) => {
        if (h.id === id) {
          const dates = new Set(h.completedDates || []);
          if (isNowCompleted) {
            dates.add(curToday);
          } else {
            dates.delete(curToday);
          }
          return {
            ...h,
            completedDates: Array.from(dates)
          };
        }
        return h;
      });

      // Sound feedback
      if (isNowCompleted) {
        sounds.playChime();
      } else {
        sounds.playPop();
      }

      // Update XP & Water Drops & Streaks
      setProfile((p) => {
        const xpDelta = isNowCompleted ? targetHabit.rewardXP : -targetHabit.rewardXP;
        const waterDelta = isNowCompleted ? (targetHabit.waterReward || 10) : -(targetHabit.waterReward || 10);
        const newXP = Math.max(0, p.totalXP + xpDelta);
        const newWater = Math.max(0, Math.min(p.maxWaterDrops, p.waterDrops + waterDelta));

        const updatedStreak = calculateDynamicStreak(nextHabits);
        const updatedLongest = Math.max(p.longestStreak || 7, updatedStreak);

        return {
          ...p,
          totalXP: newXP,
          waterDrops: newWater,
          streak: updatedStreak,
          longestStreak: updatedLongest
        };
      });

      // Check if all habits completed today
      const nowCompletedCount = nextHabits.filter((h) =>
        (h.completedDates || []).includes(curToday)
      ).length;

      if (nowCompletedCount === nextHabits.length && nextHabits.length > 0 && isNowCompleted) {
        sounds.playCelebration();
        setShowCelebration(true);
      }

      // Record / update today's journal entry
      updateTodayJournal(nowCompletedCount);

      return nextHabits;
    });
  };

  // Update today's journal entry dynamically
  const updateTodayJournal = (count) => {
    const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(new Date());
    const fullDate = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date());

    setJournalEntries((prev) => {
      const existing = prev.find((e) => e.date === shortDate);
      if (existing) {
        return prev.map((e) =>
          e.date === shortDate
            ? {
                ...e,
                habitsCompleted: count,
                text: count > 0 ? 'Your garden looks happier already ♡' : 'Ready to start today’s journey!'
              }
            : e
        );
      } else {
        return [
          {
            id: `j-${Date.now()}`,
            date: shortDate,
            fullDate,
            habitsCompleted: count,
            text: count > 0 ? 'Your garden looks happier already ♡' : 'Ready to start today’s journey!',
            note: ''
          },
          ...prev
        ];
      }
    });
  };

  // Add new habit
  const addHabit = (newHabit) => {
    const habit = {
      id: `habit-${Date.now()}`,
      title: newHabit.title.trim(),
      icon: newHabit.icon || 'BookOpen',
      category: newHabit.category || 'Mindfulness',
      rewardXP: Number(newHabit.rewardXP) || 10,
      waterReward: 10,
      plantType: newHabit.plantType || 'tulip',
      plantName: newHabit.plantName || `${newHabit.plantType || 'Tulip'} Blossom`,
      target: newHabit.target || '1 time',
      frequency: newHabit.frequency || 'daily',
      createdAt: new Date().toISOString(),
      completedDates: []
    };

    setHabits((prev) => [...prev, habit]);
    sounds.playPop();
  };

  // Edit existing habit
  const updateHabit = (id, updatedFields) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, ...updatedFields } : h))
    );
    sounds.playPop();
  };

  // Delete habit
  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
    sounds.playPop();
  };

  // Purchase item in Shop
  const purchaseItem = (item) => {
    if (profile.totalXP < item.cost) {
      return { success: false, message: "Not enough XP! Complete habits to earn more." };
    }

    setProfile((p) => ({
      ...p,
      totalXP: p.totalXP - item.cost
    }));

    setInventory((prev) => [...prev, item.id]);
    sounds.playPurchase();
    return { success: true, message: `Purchased ${item.name}! Added to your garden.` };
  };

  // Water a plant
  const waterPlant = (plantId, amount = 10) => {
    if (profile.waterDrops < amount) {
      return { success: false, message: "Not enough water drops! Complete habits to fill your can." };
    }

    setProfile((p) => ({
      ...p,
      waterDrops: Math.max(0, p.waterDrops - amount),
      totalXP: p.totalXP + 5
    }));

    sounds.playWaterDrop();
    return { success: true, message: "Plant watered! It looks radiant and full of life." };
  };

  // Reset progress for today
  const resetGardenProgress = () => {
    const curToday = getTodayKey();
    setHabits((prev) =>
      prev.map((h) => ({
        ...h,
        completedDates: (h.completedDates || []).filter((d) => d !== curToday)
      }))
    );
    setProfile((p) => ({
      ...p,
      waterDrops: 0
    }));
    sounds.playPop();
  };

  // Clear all data (starts clean empty state)
  const clearAllData = () => {
    setHabits([]);
    setProfile({
      name: 'Gardener',
      avatar: 'sprout',
      day: 1,
      waterDrops: 0,
      maxWaterDrops: 40,
      totalXP: 0,
      streak: 0,
      longestStreak: 0,
      theme: 'cozy-cream',
      soundEnabled: true,
      createdAt: new Date().toISOString()
    });
    setInventory([]);
    setJournalEntries([]);
    localStorage.clear();
    sounds.playPop();
  };

  // Restore mockup showcase demo data
  const loadMockupData = () => {
    setHabits(INITIAL_HABITS);
    setProfile(INITIAL_PROFILE);
    setInventory(INITIAL_INVENTORY);
    sounds.playCelebration();
  };

  return (
    <HabitContext.Provider
      value={{
        profile: {
          ...profile,
          streak: currentStreak,
          longestStreak: longestStreak
        },
        setProfile,
        habits: normalizedHabits,
        rawHabits: habits,
        inventory,
        journalEntries,
        totalHabits,
        completedHabits,
        progressPercentage,
        showCelebration,
        setShowCelebration,
        toggleHabit,
        addHabit,
        updateHabit,
        deleteHabit,
        purchaseItem,
        waterPlant,
        resetGardenProgress,
        clearAllData,
        loadMockupData
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const context = useContext(HabitContext);
  if (!context) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
}

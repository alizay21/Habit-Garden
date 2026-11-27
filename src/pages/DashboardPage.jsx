import React, { useState } from 'react';
import HeaderGreeting from '../components/dashboard/HeaderGreeting';
import GardenOverviewCard from '../components/dashboard/GardenOverviewCard';
import StreakCard from '../components/dashboard/StreakCard';
import TodaysHabitsCard from '../components/dashboard/TodaysHabitsCard';
import GardenProgressCard from '../components/dashboard/GardenProgressCard';
import GardenShopCard from '../components/dashboard/GardenShopCard';
import MotivationalCard from '../components/dashboard/MotivationalCard';
import GardenJournalCard from '../components/dashboard/GardenJournalCard';
import AddHabitModal from '../components/modals/AddHabitModal';
import ProfileModal from '../components/modals/ProfileModal';
import PlantModal from '../components/modals/PlantModal';
import JournalModal from '../components/modals/JournalModal';
import Celebration from '../components/common/Celebration';
import { useHabits } from '../context/HabitContext';

export default function DashboardPage() {
  const { addHabit, updateHabit } = useHabits();

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isJournalModalOpen, setIsJournalModalOpen] = useState(false);
  const [selectedPlant, setSelectedPlant] = useState(null);

  const handleOpenAdd = () => {
    setEditingHabit(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEdit = (habit) => {
    setEditingHabit(habit);
    setIsAddModalOpen(true);
  };

  const handleSaveHabit = (habitData) => {
    if (editingHabit) {
      updateHabit(editingHabit.id, habitData);
    } else {
      addHabit(habitData);
    }
  };

  return (
    <div className="dashboard-content-page">
      {/* Top Greeting & Profile Bar */}
      <HeaderGreeting onOpenProfileModal={() => setIsProfileModalOpen(true)} />

      {/* Main Grid: Row 1 - Garden Overview (68%) & Streak Card (32%) */}
      <div className="dashboard-grid-row top-row">
        <div className="grid-col-primary">
          <GardenOverviewCard
            onSelectPlant={(plant) => setSelectedPlant(plant)}
            onOpenAddHabit={handleOpenAdd}
          />
        </div>
        <div className="grid-col-secondary">
          <StreakCard />
        </div>
      </div>

      {/* Main Grid: Row 2 - Today's Habits (68%) & Progress + Shop (32%) */}
      <div className="dashboard-grid-row middle-row">
        <div className="grid-col-primary">
          <TodaysHabitsCard
            onOpenAddModal={handleOpenAdd}
            onOpenEditModal={handleOpenEdit}
          />
        </div>
        <div className="grid-col-secondary stacked-cards">
          <GardenProgressCard />
          <GardenShopCard />
        </div>
      </div>

      {/* Main Grid: Row 3 - Motivational Banner (Left) & Garden Journal (Right) */}
      <div className="dashboard-grid-row bottom-row">
        <div className="grid-col-motivational">
          <MotivationalCard />
        </div>
        <div className="grid-col-journal">
          <GardenJournalCard onViewAll={() => setIsJournalModalOpen(true)} />
        </div>
      </div>

      {/* Modals & Celebrations */}
      <AddHabitModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleSaveHabit}
        editingHabit={editingHabit}
      />

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />

      <PlantModal
        isOpen={Boolean(selectedPlant)}
        plant={selectedPlant}
        onClose={() => setSelectedPlant(null)}
      />

      <JournalModal
        isOpen={isJournalModalOpen}
        onClose={() => setIsJournalModalOpen(false)}
      />

      <Celebration />
    </div>
  );
}

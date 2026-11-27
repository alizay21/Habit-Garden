import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../common/Sidebar';
import CornerFlowerDecoration from '../illustrations/CornerFlowerDecoration';
import { useHabits } from '../../context/HabitContext';

export default function AppLayout() {
  const { profile } = useHabits();

  return (
    <div className={`little-bloom-app-frame theme-${profile.theme || 'cozy-cream'}`}>
      {/* Outer Cozy Frame Container */}
      <div className="little-bloom-dashboard-container">
        {/* Left Vertical Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="little-bloom-main-content">
          <Outlet />
        </main>
      </div>

      {/* Decorative Bottom Corner Flower Mound */}
      <CornerFlowerDecoration />
    </div>
  );
}

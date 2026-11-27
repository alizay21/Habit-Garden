import React from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';
import JournalSprout from '../illustrations/JournalSprout';

export default function GardenJournalCard({ onViewAll }) {
  const { completedHabits, journalEntries } = useHabits();

  // Dynamic formatted short date (e.g. "Nov 27")
  const shortDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric'
  }).format(new Date());

  const latestEntry = journalEntries[0];

  return (
    <div className="garden-journal-card">
      <div className="journal-card-header">
        <div className="journal-title-wrap">
          <div className="journal-icon-wrap">
            <BookOpen size={18} color="#6D5594" strokeWidth={2.2} />
          </div>
          <h3 className="journal-card-title">Your Garden Journal</h3>
        </div>

        <button
          className="journal-view-all-btn"
          onClick={onViewAll}
        >
          <span>View All</span>
          <ArrowRight size={14} strokeWidth={2.2} />
        </button>
      </div>

      <div className="journal-card-body">
        <JournalSprout />

        <div className="journal-entry-content">
          <h4 className="journal-entry-headline">
            {completedHabits > 0
              ? `You completed ${completedHabits} habit${completedHabits > 1 ? 's' : ''} today!`
              : 'Plant your intentions for today!'}
          </h4>
          <p className="journal-entry-subtext">
            {completedHabits > 0
              ? 'Your garden looks happier already ♡'
              : 'Complete a habit to write today’s garden story.'}
          </p>
        </div>

        <div className="journal-entry-date">
          {shortDate}
        </div>
      </div>
    </div>
  );
}

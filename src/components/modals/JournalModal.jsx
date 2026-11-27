import React, { useState } from 'react';
import { X, BookOpen, Plus, Sparkles } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';
import JournalSprout from '../illustrations/JournalSprout';

export default function JournalModal({ isOpen, onClose }) {
  const { journalEntries, updateHabit, profile } = useHabits();
  const [newNote, setNewNote] = useState('');

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-container journal-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-wrap">
            <div className="modal-sprout-badge">📓</div>
            <h3 className="modal-title">Garden Journal History</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="journal-modal-body">
          <p className="journal-modal-intro">
            Every day you check off habits, a new memory blooms in your garden diary.
          </p>

          <div className="journal-entries-scroll">
            {journalEntries.length === 0 ? (
              <div className="journal-empty">
                <p>No journal entries yet! Complete habits today to write your first entry.</p>
              </div>
            ) : (
              journalEntries.map((entry) => (
                <div key={entry.id} className="journal-entry-card">
                  <div className="entry-card-top">
                    <JournalSprout />
                    <div className="entry-card-texts">
                      <span className="entry-card-date">{entry.fullDate || entry.date}</span>
                      <h4 className="entry-card-title">
                        {entry.habitsCompleted} habit{entry.habitsCompleted !== 1 ? 's' : ''} completed
                      </h4>
                      <p className="entry-card-desc">{entry.text}</p>
                    </div>
                  </div>
                  {entry.note && (
                    <div className="entry-card-note">
                      "{entry.note}"
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn-cancel" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

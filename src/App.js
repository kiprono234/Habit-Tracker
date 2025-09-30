import React, { useState, useEffect } from 'react';
import ProgressChart from './ProgressChart';
import Streak from './Streak';
import Calendar from 'react-calendar';
import SignInButton from './SignInButton';
import 'react-calendar/dist/Calendar.css';
import './App.scss';
import './SignInButton.scss';

const STORAGE_KEY = "habit-tracker-habits-per-day";
const USERS_KEY = "habit-tracker-users";

// Utility for date string
function dateKey(date) {
  return date.toISOString().slice(0, 10); // 'YYYY-MM-DD'
}

// Get all user data (for demo, from localStorage)
function getAllUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
}

// Get habits for a particular user (for multi-user support)
function getHabitsForUser(user) {
  const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  return all[user] || {};
}

// Save habits for a particular user
function saveHabitsForUser(user, habitsByDate) {
  const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  all[user] = habitsByDate;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

function App() {
  const [user, setUser] = useState(null); // string username
  const [habitsByDate, setHabitsByDate] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [input, setInput] = useState("");

  // On user login, load their habits from storage
  useEffect(() => {
    if (user) {
      setHabitsByDate(getHabitsForUser(user));
    } else {
      setHabitsByDate({});
    }
  }, [user]);

  // Save habits to storage when they change (if user is set)
  useEffect(() => {
    if (user) {
      saveHabitsForUser(user, habitsByDate);
    }
  }, [habitsByDate, user]);

  // Get habits for selected date, default to []
  const habits = selectedDate ? habitsByDate[dateKey(selectedDate)] || [] : [];

  // Add, toggle, delete handlers
  const handleAdd = e => {
    e.preventDefault();
    if (!input.trim() || !selectedDate) return;
    const key = dateKey(selectedDate);
    setHabitsByDate(habitsByDate => ({
      ...habitsByDate,
      [key]: [...(habitsByDate[key] || []), { name: input.trim(), completed: false }]
    }));
    setInput('');
  };

  const toggleHabit = idx => {
    const key = dateKey(selectedDate);
    setHabitsByDate(habitsByDate => ({
      ...habitsByDate,
      [key]: habits.map((h, i) =>
        i === idx ? { ...h, completed: !h.completed } : h
      )
    }));
  };

  const handleDelete = idx => {
    const key = dateKey(selectedDate);
    setHabitsByDate(habitsByDate => ({
      ...habitsByDate,
      [key]: habits.filter((_, i) => i !== idx)
    }));
  };

  const completedCount = habits.filter(h => h.completed).length;
  const total = habits.length;

  // For calendar: highlight days where at least one habit is completed
  const getTileClassName = ({ date, view }) => {
    if (view !== 'month') return '';
    const key = dateKey(date);
    const dayHabits = habitsByDate[key] || [];
    return dayHabits.some(h => h.completed) ? 'calendar-completed' : '';
  };

  // Sign out
  const handleSignOut = () => {
    setUser(null);
    setSelectedDate(null);
    setInput('');
  };

  return (
    <div className="habit-tracker-app">
      <SignInButton onSignIn={setUser} currentUser={user} onSignOut={handleSignOut} />
      <h1 className="title">HABIT TRACKER</h1>
      {!user ? (
        <div style={{ textAlign: 'center', marginTop: '3rem', fontSize: '1.4rem' }}>
          Please sign in or create an account to continue.
        </div>
      ) : (
        <div className="tracker-grid">
          <div>
            <Calendar
              onChange={setSelectedDate}
              value={selectedDate}
              tileClassName={getTileClassName}
            />
            {!selectedDate && (
              <p className="pick-date-message">Please pick a date to start tracking habits.</p>
            )}
            {selectedDate && (
              <>
                <form className="add-habit-form" onSubmit={handleAdd}>
                  <input
                    type="text"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Add a new habit"
                    className="habit-input"
                  />
                  <button type="submit" className="add-btn" disabled={!input.trim()}>Add</button>
                </form>
                <h2>Habits for {dateKey(selectedDate)}</h2>
                <ul className="habits-list">
                  {habits.map((habit, idx) => (
                    <li className="habit-item" key={idx}>
                      <label>
                        <input
                          type="checkbox"
                          checked={habit.completed}
                          onChange={() => toggleHabit(idx)}
                        />
                        <span className="custom-checkbox"></span>
                        <span className="habit-name">{habit.name}</span>
                      </label>
                      <button className="delete-btn" onClick={() => handleDelete(idx)}>Delete</button>
                    </li>
                  ))}
                </ul>
                <div className="today-progress">{completedCount} / {total} habits done</div>
              </>
            )}
          </div>
          <div>
            <ProgressChart bars={6} current={completedCount} />
            <Streak total={7} current={completedCount} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
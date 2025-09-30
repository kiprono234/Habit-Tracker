import React from 'react';
import './HabitsList.scss';

const HabitsList = ({ habits = [], onToggle }) => {
  return (
    <div className="habits-section">
      <h2>Habits</h2>
      <div className="habits-list">
        {habits.map((habit, idx) => (
          <label className={`habit-item${habit.completed ? ' checked' : ''}`} key={idx}>
            <input
              type="checkbox"
              checked={habit.completed}
              onChange={() => onToggle(idx)}
            />
            <span className="custom-checkbox"></span>
            {habit.name}
          </label>
        ))}
      </div>
    </div>
  );
};

export default HabitsList;
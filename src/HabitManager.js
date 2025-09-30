import React, { useState } from 'react';
import './HabitManager.js';

const HabitManager = ({ habits = [], onAdd, onToggle, onDelete }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    onAdd(input.trim());
    setInput("");
  };

  return (
    <div className="habit-manager">
      <form onSubmit={handleSubmit} className="add-habit-form">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder=""
          className="habit-input"
        />
        <button type="submit" className="add-btn" disabled={!input.trim()}>Add</button>
      </form>
      <ul className="habits-list">
        {habits.map((habit, idx) => (
          <li className="habit-item" key={idx}>
            <label>
              <input
                type="checkbox"
                checked={habit.completed}
                onChange={() => onToggle(idx)}
              />
              <span className="custom-checkbox"></span>
              <span className="habit-name">{habit.name}</span>
            </label>
            <button className="delete-btn" onClick={() => onDelete(idx)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HabitManager;
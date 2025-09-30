import React, { useState } from 'react';
import './AddHabit.scss';

const AddHabit = ({ onAdd }) => {
  const [value, setValue] = useState('');

  const handleInput = (e) => setValue(e.target.value);

  const handleAdd = (e) => {
    e.preventDefault();
    if (value.trim()) {
      onAdd(value.trim());
      setValue('');
    }
  };

  return (
    <form className="add-habit-section" onSubmit={handleAdd}>
      <h2>Add a New Habit</h2>
      <input
        type="text"
        className="habit-input"
        placeholder="   "
        value={value}
        onChange={handleInput}
        autoFocus
      />
      <button className="add-btn" type="submit" disabled={!value.trim()}>
        Add
      </button>
    </form>
  );
};

export default AddHabit;
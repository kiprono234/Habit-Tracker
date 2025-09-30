import React from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './CalendarView.scss';

// habits: array of { name, completion: { 'YYYY-MM-DD': true } }
const CalendarView = ({ habits }) => {
  const getTileClassName = ({ date, view }) => {
    if (view !== 'month') return '';
    const dayKey = date.toISOString().slice(0, 10);
    // Highlight if any habit was completed on this day
    return habits.some(h => h.completion[dayKey]) ? 'calendar-completed' : '';
  };

  return (
    <div className="calendar-view">
      <h2>Habit Calendar</h2>
      <Calendar
        tileClassName={getTileClassName}
      />
      <div className="calendar-legend">
        <span className="calendar-completed-box"></span> Completed day
      </div>
    </div>
  );
};

export default CalendarView;
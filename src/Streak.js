import React from 'react';
import './Streak.scss';

const Streak = ({ total = 7, current = 0 }) => {
  return (
    <div className="streak-section">
      <h2>Streak</h2>
      <div className="streak-boxes">
        {[...Array(total)].map((_, i) => (
          <span className={`streak-box${i < current ? ' filled' : ''}`} key={i}>
            {i < current ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <rect width="18" height="18" rx="5" fill="none"/>
                <path d="M5 9l3 3 5-5" stroke="#fff" strokeWidth="2" fill="none"/>
              </svg>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Streak;
import React from 'react';
import './ProgressChart.scss';

const ProgressChart = ({ bars = 6, current = 0 }) => {
  return (
    <div className="progress-section">
      <h2>Progress</h2>
      <div className="progress-bars">
        {[...Array(bars)].map((_, i) => (
          <div
            key={i}
            className={`bar bar-${i + 1}${i < current ? ' filled' : ''}`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default ProgressChart;
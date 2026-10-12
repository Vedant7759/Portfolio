import React from 'react';

const stats = [
  { value: '8.8 / 10', label: 'B.Tech CGPA' },
  { value: '1', label: 'Industry Internship' },
  { value: '3', label: 'Featured Resume Projects' },
  { value: '6', label: 'Key Credentials' },
];

const Stats = () => {
  return (
    <section className="stats-grid" aria-label="Portfolio highlights">
      {stats.map((item) => (
        <div key={item.label} className="card stat">
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </section>
  );
};

export default Stats;

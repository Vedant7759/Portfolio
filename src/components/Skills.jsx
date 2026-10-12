import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

// Skill levels reflect your requested self-assessment.
// Progress values are visual indicators, not formal test scores.
const skillGroups = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', level: 'Advanced', progress: 82, primary: true },
      { name: 'JavaScript', level: 'Moderate', progress: 66, primary: true },
      { name: 'C++', level: 'Basic', progress: 45, primary: true },
      { name: 'C', level: 'Basic', progress: 40 },
      { name: 'SQL', level: 'Moderate', progress: 55, primary: true },
      { name: 'Embedded C', level: 'Basic', progress: 40 },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', level: 'Advanced', progress: 85, primary: true },
      { name: 'CSS3', level: 'Advanced', progress: 82, primary: true },
      { name: 'React.js', level: 'Advanced', progress: 80, primary: true },
      { name: 'Tailwind CSS', level: 'Advanced', progress: 78, primary: true },
      { name: 'Bootstrap', level: 'Advanced', progress: 76, primary: true },
      { name: 'TypeScript', level: 'Advanced', progress: 76, primary: true },
    ],
  },
  {
    title: 'Backend & APIs',
    skills: [
      { name: 'Node.js', level: 'Moderate', progress: 56, primary: true },
      { name: 'REST APIs', level: 'Moderate', progress: 55, primary: true },
      {
        name: 'Express.js (Basic–Moderate)',
        level: 'Moderate',
        progress: 50,
        primary: true,
      },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'Firebase', level: 'Advanced', progress: 82, primary: true },
      { name: 'MySQL', level: 'Moderate', progress: 56, primary: true },
      { name: 'MongoDB', level: 'Learning', progress: 35 },
    ],
  },
  {
    // AI & Machine Learning intentionally kept unchanged.
    title: 'AI & Machine Learning',
    skills: [
      { name: 'Computer Vision', level: 'Moderate', progress: 64, primary: true },
      { name: 'Machine Learning', level: 'Moderate', progress: 55, primary: true },
      { name: 'Generative AI', level: 'Moderate', progress: 58, primary: true },
      { name: 'Agentic AI', level: 'Learning', progress: 42 },
    ],
  },
  {
    title: 'IoT & Embedded Systems',
    skills: [
      { name: 'Arduino', level: 'Moderate', progress: 62, primary: true },
      { name: 'ESP32', level: 'Moderate', progress: 60, primary: true },
      { name: 'RFID', level: 'Moderate', progress: 58, primary: true },
      { name: 'GPS', level: 'Moderate', progress: 54 },
      { name: 'GSM', level: 'Moderate', progress: 54 },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', level: 'Moderate', progress: 56, primary: true },
      { name: 'GitHub', level: 'Moderate', progress: 60, primary: true },
      { name: 'Overleaf', level: 'Basic', progress: 35, primary: true },
    ],
  },
  {
    title: 'Core Concepts',
    skills: [
      {
        name: 'Data Structures & Algorithms',
        level: 'Moderate',
        progress: 56,
        primary: true,
      },
      {
        name: 'Object-Oriented Programming',
        level: 'Basic',
        progress: 45,
        primary: true,
      },
      {
        name: 'Operating Systems',
        level: 'Basic',
        progress: 40,
      },
      {
        name: 'Computer Networks',
        level: 'Moderate',
        progress: 56,
        primary: true,
      },
    ],
  },
];

const levelClass = (level) => level.toLowerCase().replace(/\s+/g, '-');

const Skills = () => {
  const [showAllSkills, setShowAllSkills] = useState(false);

  const totalSkills = useMemo(
    () => skillGroups.reduce((total, group) => total + group.skills.length, 0),
    []
  );

  const visibleGroups = skillGroups
    .map((group) => ({
      ...group,
      skills: showAllSkills
        ? group.skills
        : group.skills.filter((skill) => skill.primary),
    }))
    .filter((group) => group.skills.length > 0);

  return (
    <section id="skills" className="section-shell">
      <div className="section-heading">
        <p className="eyebrow">02 / SKILLS</p>

        <h2>
          Tools and technologies I’ve worked with across software, AI, and
          connected systems.
        </h2>

        <p className="section-description">
          A categorized snapshot of my current working knowledge. Bar colours
          indicate the level label; expand the list to see every listed skill.
        </p>
      </div>

      <div className="skill-level-legend" aria-label="Skill level colour legend">
        <span>
          <i className="skill-legend-dot level-learning" />
          Learning
        </span>
        <span>
          <i className="skill-legend-dot level-basic" />
          Basic
        </span>
        <span>
          <i className="skill-legend-dot level-moderate" />
          Moderate
        </span>
        <span>
          <i className="skill-legend-dot level-advanced" />
          Advanced
        </span>
        <span>
          <i className="skill-legend-dot level-expert" />
          Expert
        </span>
      </div>

      <div className="skills-grid skills-bars-grid">
        {visibleGroups.map((group) => (
          <article key={group.title} className="skills-card skills-bars-card">
            <div className="skills-card-heading">
              <h3>{group.title}</h3>
              <span>
                {group.skills.length}{' '}
                {group.skills.length === 1 ? 'skill' : 'skills'}
              </span>
            </div>

            <div className="skill-bars-list">
              {group.skills.map((skill) => {
                const className = levelClass(skill.level);

                return (
                  <div className="skill-bar-item" key={skill.name}>
                    <div className="skill-bar-label-row">
                      <span className="skill-bar-name">
                        {skill.name}
                        {skill.level === 'Basic' ? ' (Basic)' : ''}
                      </span>

                      <span
                        className={`skill-level-text level-text-${className}`}
                      >
                        {skill.level}
                      </span>
                    </div>

                    <div
                      className="skill-track"
                      role="progressbar"
                      aria-label={`${skill.name}: ${skill.level}`}
                      aria-valuemin="0"
                      aria-valuemax="100"
                      aria-valuenow={skill.progress}
                    >
                      <span
                        className={`skill-progress level-${className}`}
                        style={{ width: `${skill.progress}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      <button
        type="button"
        className="read-more-button skills-expand-button"
        onClick={() => setShowAllSkills((value) => !value)}
        aria-expanded={showAllSkills}
      >
        {showAllSkills
          ? 'Show key skills only'
          : `View all ${totalSkills} skills`}

        {showAllSkills ? (
          <ChevronUp size={16} />
        ) : (
          <ChevronDown size={16} />
        )}
      </button>
    </section>
  );
};

export default Skills;
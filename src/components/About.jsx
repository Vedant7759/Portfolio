import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  BriefcaseBusiness,
  GraduationCap,
  Award,
  Sparkles,
  Lightbulb,
} from 'lucide-react';

const About = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="section-shell about-card">
      <div className="section-heading">
        <p className="eyebrow">01 / ABOUT</p>
        <h2>
          Building practical products at the intersection of software,
          AI, and connected systems.
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-intro-copy">
          <p>
            I’m a Computer Science and Engineering student at Pimpri
            Chinchwad University with a CGPA of 8.8/10. I’m interested
            in building practical software solutions, computer-vision
            applications, generative AI experiences, and connected IoT
            systems. I enjoy taking an idea from understanding the
            problem through implementation, testing, and creating a
            clear, user-friendly experience.
          </p>
          <p>
            My project work spans a Multiple Myeloma cell-detection
            system, an IoT-based Smart Accident Alert System, and
            Heritage Heaven, a digital platform for exploring Indian
            heritage sites. These projects reflect my interest in
            combining software engineering with practical,
            real-world problem-solving.
          </p>

          {expanded && (
            <div className="about-expanded" id="about-more">
                <div className="about-detail-block">
                  <div className="about-detail-heading">
                    <BriefcaseBusiness size={18} />
                    <h3>Industry experience</h3>
                  </div>
                  <p className="about-detail-title">
                    Bosch Global Software Technologies Pvt. Ltd. (via AGR)
                  </p>
                  <p className="about-detail-meta">
                    Intern · Pune · March–April 2026
                  </p>
                  <p>
                    Gained practical industry exposure through structured
                    documentation, data-management activities, record
                    maintenance, and inventory-related workflows. This
                    experience strengthened my attention to detail,
                    understanding of structured processes, data accuracy,
                    and professional communication.
                  </p>
                </div>

                <div className="about-detail-block">
                  <div className="about-detail-heading">
                    <Award size={18} />
                    <h3>Achievements &amp; innovation</h3>
                  </div>
                  <p className="about-detail-title">
                    AeroDoodle — Smart India Hackathon (SIH)
                  </p>
                  <p className="about-detail-meta">
                    Selected for inter-college participation
                  </p>
                  <p>
                    AeroDoodle is a gesture-controlled gaming concept
                    that brings Indian heritage and culture into an
                    interactive experience. It combines motion-based
                    gameplay with cultural storytelling, offering an
                    engaging way to explore heritage through technology.
                    The project reflects my interest in creative
                    problem-solving, interactive experiences, and
                    technology inspired by Indian culture.
                  </p>

                  <p className="about-detail-title">
                    NextWave GenAI Hackathon
                  </p>
                  <p className="about-detail-meta">
                    Hackathon participant · Generative AI
                  </p>
                  <p>
                    Participated in the NextWave GenAI Hackathon,
                    exploring generative AI and technology-driven
                    approaches to problem-solving. This experience
                    complements my ongoing interest in AI-powered
                    applications and emerging technologies.
                  </p>
                </div>

                <div className="about-detail-block">
                  <div className="about-detail-heading">
                    <GraduationCap size={18} />
                    <h3>Education</h3>
                  </div>
                  <div className="education-entry">
                    <strong>Pimpri Chinchwad University</strong>
                    <span>B.Tech · Computer Science and Engineering</span>
                    <span>CGPA: 8.8 / 10</span>
                  </div>
                  <div className="education-entry">
                    <strong>MIT Arts, Commerce and Science College</strong>
                    <span>HSC · Science · 63.33% (First Class)</span>
                  </div>
                  <div className="education-entry">
                    <strong>St. John’s High School</strong>
                    <span>SSC · 77.60% (Distinction)</span>
                  </div>
                </div>

                <div className="about-detail-block">
                  <div className="about-detail-heading">
                    <Lightbulb size={18} />
                    <h3>Technical interests</h3>
                  </div>
                  <p>
                    Full-stack development, computer vision, machine
                    learning, generative AI, agentic workflows, IoT,
                    embedded systems, and building practical applications
                    that connect software with real-world use cases.
                  </p>
                </div>

                <div className="about-detail-block">
                  <div className="about-detail-heading">
                    <Sparkles size={18} />
                    <h3>How I approach projects</h3>
                  </div>
                  <p>
                    I value hands-on learning, breaking complex problems
                    into manageable parts, experimenting with different
                    approaches, and refining solutions through testing.
                    I aim to keep learning, strengthen my engineering
                    fundamentals, and build projects that demonstrate
                    both technical understanding and practical value.
                  </p>
                </div>
            </div>
          )}

          <button
            type="button"
            className="read-more-button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-controls="about-more"
          >
            {expanded ? 'Read less' : 'Read more about me'}
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        <div className="about-meta">
          <div>
            <span className="meta-label">Current focus</span>
            <p>
              Full-stack development, AI/computer vision,
              generative AI, and IoT applications
            </p>
          </div>
          <div>
            <span className="meta-label">Education</span>
            <p>B.Tech in Computer Science and Engineering</p>
            <p className="about-meta-highlight">CGPA 8.8 / 10</p>
          </div>
          <div>
            <span className="meta-label">Industry experience</span>
            <p>Bosch Global Software Technologies · Internship</p>
          </div>
          <div>
            <span className="meta-label">SIH · AeroDoodle</span>
            <p>
              Selected for inter-college participation with a
              gesture-controlled Indian heritage gaming concept
            </p>
          </div>
          <div>
            <span className="meta-label">GenAI hackathon</span>
            <p>NextWave GenAI Hackathon · Participant</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

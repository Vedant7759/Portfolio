import React from 'react';
import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  Compass,
  MapPin,
} from 'lucide-react';
import '../Experience.css';

const milestones = [
  {
    id: 'bosch-internship',
    period: 'MARCH — APRIL 2026',
    type: 'INDUSTRY EXPERIENCE',
    title: 'Internship Experience',
    organisation: 'Bosch Global Software Technologies Pvt. Ltd.',
    context: 'via AGR · Pune, India',
    description:
      'Gained practical industry exposure through documentation, data-management activities, record maintenance, and inventory-related workflows.',
    tags: ['Documentation', 'Data Management', 'Inventory Workflows'],
    icon: BriefcaseBusiness,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section-shell experience-section">
      <div className="section-heading">
        <p className="eyebrow">03 / EXPERIENCE</p>

        <h2>
          My professional journey, one milestone at a time.
        </h2>

        <p className="section-description">
          My industry experience so far, with more milestones ahead.
        </p>
      </div>

      <div className="experience-roadmap">
        <motion.div
          className="experience-route-track"
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        >
          <span className="experience-route-pulse" />
        </motion.div>

        {milestones.map((milestone) => {
          const Icon = milestone.icon;

          return (
            <div
              className="experience-stop experience-stop-left"
              key={milestone.id}
            >
              <motion.article
                className="experience-card"
                initial={{ opacity: 0, x: -26, y: 10 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="experience-card-topline">
                  <span className="experience-type">
                    {milestone.type}
                  </span>

                  <span className="experience-period">
                    {milestone.period}
                  </span>
                </div>

                <div className="experience-card-heading">
                  <span className="experience-icon-box" aria-hidden="true">
                    <Icon size={20} />
                  </span>

                  <div className="experience-heading-copy">
                    <h3>{milestone.title}</h3>

                    <p className="experience-organisation">
                      {milestone.organisation}
                    </p>

                    <p className="experience-context">
                      <MapPin size={13} />
                      <span>{milestone.context}</span>
                    </p>
                  </div>
                </div>

                <p className="experience-description">
                  {milestone.description}
                </p>

                <div className="experience-tags">
                  {milestone.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.article>

              <motion.span
                className="experience-node"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.35 }}
              >
                <Icon size={18} />
              </motion.span>
            </div>
          );
        })}

        {/* Upcoming milestone — not a claimed job or experience */}
        <div className="experience-up-next">
          <span className="experience-up-next-node" aria-hidden="true">
            <Compass size={18} />
          </span>

          <motion.div
            className="experience-up-next-card"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
          >
            <p className="experience-type">
              NEXT CHAPTER · IN PROGRESS
            </p>

            <h3>More to build. More to learn.</h3>

            <p>
              Continuing to develop practical projects and deepen my skills
              in full-stack development, AI/computer vision, and IoT.
              The journey continues.
            </p>

            <div className="experience-tags">
              <span>Learning</span>
              <span>Building</span>
              <span>Growing</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
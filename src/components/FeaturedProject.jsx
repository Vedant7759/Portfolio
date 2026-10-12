import React from 'react';
import { motion } from 'framer-motion';

const FeaturedProject = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="card featured-project"
    >
      <h2>Featured Project</h2>
      <p>A standout build that highlights my product thinking and technical approach.</p>
      <div className="project-pill">React • UI Systems • Accessibility</div>
    </motion.section>
  );
};

export default FeaturedProject;

import React from 'react';
import { motion } from 'framer-motion';

const Learning = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="card"
    >
      <h2>Currently Learning</h2>
      <p>Advanced React patterns, design systems, and performance-focused development.</p>
    </motion.section>
  );
};

export default Learning;

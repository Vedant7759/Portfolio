import React from 'react';
import { motion } from 'framer-motion';

const OffDuty = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="card"
    >
      <h2>Off Duty</h2>
      <p>Music, long walks, creative side projects, and exploring new tools.</p>
    </motion.section>
  );
};

export default OffDuty;

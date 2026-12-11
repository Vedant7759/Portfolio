import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Wraps content in a pointer-reactive 3D tilt.
 * `max` is the maximum rotation in degrees.
 */
const Tilt = ({ children, className = '', max = 10, scale = 1.02, ...rest }) => {
  const ref = useRef(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = { stiffness: 180, damping: 18, mass: 0.4 };
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const s = useSpring(1, spring);

  const handleMove = (event) => {
    if (event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
    s.set(scale);
  };

  const handleLeave = () => {
    px.set(0.5);
    py.set(0.5);
    s.set(1);
  };

  return (
    <motion.div
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, scale: s, transformPerspective: 900 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

export default Tilt;

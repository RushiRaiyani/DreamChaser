import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-16 left-0 right-0 h-1 bg-teal-500 origin-left z-[100]"
      style={{ scaleX }}
    />
  );
};
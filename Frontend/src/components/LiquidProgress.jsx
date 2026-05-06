import React, { useMemo } from 'react';
import { motion } from 'motion/react';

export const LiquidProgress = ({ progress, color, size = 'md' }) => {

  // 🎨 Predefined color palette
  const colorPalette = [
    '#22c55e', // green
    '#06b6d4', // cyan
    '#8b5cf6', // violet
    '#f59e0b', // amber
    '#ef4444', // red
    '#3b82f6', // blue
    '#ec4899', // pink
  ];

  // 🎲 Function to get random color
  const getRandomColor = () => {
    const randomIndex = Math.floor(Math.random() * colorPalette.length);
    return colorPalette[randomIndex];
  };

  // 🔥 UseMemo so color doesn't change every re-render
  const finalColor = useMemo(() => {
    return color || getRandomColor();
  }, [color]);

  const dimensions = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-40 h-40',
  }[size];

  return (
    <div
      className={`relative overflow-hidden rounded-full border-2 border-border bg-black/20 flex items-center justify-center ${dimensions}`}
    >
      {/* Fill Layer */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: `${progress}%` }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="absolute left-0 right-0 bottom-0 z-0"
        style={{ backgroundColor: finalColor }}
      />

      {/* Percentage Text */}
      <span className="relative z-10 font-display font-bold text-white text-sm">
        {Math.round(progress)}%
      </span>
    </div>
  );
};

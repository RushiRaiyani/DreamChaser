import React from 'react';
import { motion } from 'motion/react';
import { Navbar } from './Navbar';
import { ScrollProgress } from './ScrollProgress';

export const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-charcoal">
      <Navbar />
      <ScrollProgress />

      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mx-auto max-w-7xl px-6 py-12"
      >
        {children}
      </motion.main>

      {/* Background Accents */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-full bg-[#0d0d0d]" />
      </div>
    </div>
  );
};

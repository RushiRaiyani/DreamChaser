import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const ShootingStar = () => {
  const [star, setStar] = useState(null);
  const [blast, setBlast] = useState(false);
  const timeoutRef = useRef(null);

  const triggerStar = () => {
    if (blast) return;

    const startSide = Math.floor(Math.random() * 4);
    const offScreenLow = -60;
    const offScreenHigh = 160;

    let startX, startY, endX, endY;

    switch (startSide) {
      case 0:
        startX = Math.random() * 100;
        startY = offScreenLow;
        endX = Math.random() * 100;
        endY = offScreenHigh;
        break;
      case 1:
        startX = offScreenHigh;
        startY = Math.random() * 100;
        endX = offScreenLow;
        endY = Math.random() * 100;
        break;
      case 2:
        startX = Math.random() * 100;
        startY = offScreenHigh;
        endX = Math.random() * 100;
        endY = offScreenLow;
        break;
      default:
        startX = offScreenLow;
        startY = Math.random() * 100;
        endX = offScreenHigh;
        endY = Math.random() * 100;
        break;
    }

    const deltaX = endX - startX;
    const deltaY = endY - startY;
    const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

    const duration = Math.random() * 4 + 10;
    const id = Date.now();

    setStar({ id, startX, startY, endX, endY, angle, duration });

    clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setStar(null);
      const pause = Math.random() * 3000 + 1000;
      timeoutRef.current = setTimeout(triggerStar, pause);
    }, duration * 1000);
  };

  useEffect(() => {
    triggerStar();
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const handleBlast = () => {
    clearTimeout(timeoutRef.current);
    setStar(null);
    setBlast(true);

    setTimeout(() => {
      setBlast(false);
      triggerStar();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 overflow-hidden z-[100] pointer-events-none">
      {/* ⭐ Shooting Star */}
      <AnimatePresence>
        {star && !blast && (
          <motion.div
            key={star.id}
            initial={{
              left: `${star.startX}%`,
              top: `${star.startY}%`,
              opacity: 0,
              rotate: star.angle,
            }}
            animate={{
              left: `${star.endX}%`,
              top: `${star.endY}%`,
              opacity: [0, 1, 1, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: star.duration,
              ease: "linear",
              times: [0, 0.05, 0.95, 1],
            }}
            style={{ transformOrigin: "0% 50%" }}
            className="absolute"
          >
            {/* ✅ Large invisible hitbox */}
            <div
              className="w-32 h-32 pointer-events-auto cursor-pointer relative"
              onClick={handleBlast}
            >
              {/* Trail: visual only, offset backward */}
              <div className="absolute left-[-16rem] top-1/2 h-[4px] w-64 bg-gradient-to-r from-transparent via-blue-400/60 to-white rounded-full origin-left" />

              {/* Star head at tip */}
              <svg
                viewBox="0 0 24 24"
                className="absolute left-0 top-1/2 h-6 w-6 -translate-y-1/2"
                style={{
                  filter:
                    "drop-shadow(0 0 6px white) drop-shadow(0 0 16px #38bdf8)",
                }}
              >
                <polygon
                  fill="white"
                  points="12,2 15,9 22,9 17,14 19,22 12,17 5,22 7,14 2,9 9,9"
                />
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 💥 Blast */}
      <AnimatePresence>
        {blast && (
          <motion.div
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 25, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div
              className="w-40 h-40 rounded-full bg-white"
              style={{
                boxShadow:
                  "0 0 100px 60px white, 0 0 200px 120px #38bdf8, 0 0 400px 200px #60a5fa",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

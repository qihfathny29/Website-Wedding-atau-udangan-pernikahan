import React from 'react';
import { motion } from 'framer-motion';

const FloatingOrnaments = () => {
  // Ornament positions & animations
  const ornaments = [
    { id: 1, size: 'w-16 h-16', top: '10%', left: '5%', duration: 20, delay: 0 },
    { id: 2, size: 'w-12 h-12', top: '25%', right: '8%', duration: 15, delay: 2 },
    { id: 3, size: 'w-20 h-20', top: '45%', left: '3%', duration: 25, delay: 4 },
    { id: 4, size: 'w-14 h-14', top: '65%', right: '5%', duration: 18, delay: 1 },
    { id: 5, size: 'w-10 h-10', top: '80%', left: '10%', duration: 22, delay: 3 },
    { id: 6, size: 'w-16 h-16', top: '35%', right: '15%', duration: 20, delay: 5 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {ornaments.map((ornament) => (
        <motion.div
          key={ornament.id}
          className={`absolute ${ornament.size} opacity-10`}
          style={{
            top: ornament.top,
            left: ornament.left,
            right: ornament.right,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: ornament.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: ornament.delay,
          }}
        >
          {/* Batik Flower Pattern */}
          <svg viewBox="0 0 100 100" className="w-full h-full fill-amber-600">
            <circle cx="50" cy="50" r="8" />
            <circle cx="50" cy="30" r="5" />
            <circle cx="70" cy="50" r="5" />
            <circle cx="50" cy="70" r="5" />
            <circle cx="30" cy="50" r="5" />
            <circle cx="35" cy="35" r="3" />
            <circle cx="65" cy="35" r="3" />
            <circle cx="65" cy="65" r="3" />
            <circle cx="35" cy="65" r="3" />
          </svg>
        </motion.div>
      ))}

      {/* Additional decorative elements */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute w-2 h-2 rounded-full bg-amber-400 opacity-20"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
};

export default FloatingOrnaments;
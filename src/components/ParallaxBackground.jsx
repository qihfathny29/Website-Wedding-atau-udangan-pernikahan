import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ParallaxBackground = () => {
  const { scrollY } = useScroll();
  const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    setWindowHeight(window.innerHeight);
  }, []);

  // Parallax transforms
  const y1 = useTransform(scrollY, [0, windowHeight * 2], [0, -200]);
  const y2 = useTransform(scrollY, [0, windowHeight * 2], [0, -100]);
  const y3 = useTransform(scrollY, [0, windowHeight * 2], [0, -50]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Layer 1 - Paling lambat */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 opacity-5"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="batik-parallax-1" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="8" fill="#6B4423"/>
              <circle cx="150" cy="150" r="8" fill="#6B4423"/>
              <path d="M100 40 L120 80 L100 120 L80 80 Z" fill="#D4A574" opacity="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#batik-parallax-1)"/>
        </svg>
      </motion.div>

      {/* Layer 2 - Medium speed */}
      <motion.div 
        style={{ y: y2 }}
        className="absolute inset-0 opacity-3"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="batik-parallax-2" x="0" y="0" width="150" height="150" patternUnits="userSpaceOnUse">
              <circle cx="75" cy="75" r="5" fill="#D4A574"/>
              <circle cx="25" cy="25" r="3" fill="#6B4423"/>
              <circle cx="125" cy="125" r="3" fill="#6B4423"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#batik-parallax-2)"/>
        </svg>
      </motion.div>

      {/* Layer 3 - Paling cepat */}
      <motion.div 
        style={{ y: y3 }}
        className="absolute inset-0 opacity-2"
      >
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-amber-600 opacity-20"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default ParallaxBackground;
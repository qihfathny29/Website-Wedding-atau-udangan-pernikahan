import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import FadeInSection from './FadeInSection';

const HeroSection = () => {
  const weddingDate = new Date('2025-12-29T10:00:00');
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = weddingDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      <div className="text-center max-w-4xl mx-auto relative z-10">

        {/* Decoration Top dengan animasi */}
        <FadeInSection delay={0.1} > 
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-3">
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-amber-600 to-amber-600"></div>
            <Heart className="w-8 h-8 text-amber-600 fill-amber-600 animate-pulse" />
            <div className="w-20 h-0.5 bg-gradient-to-l from-transparent via-amber-600 to-amber-600"></div>
          </div>
        </div>
        </FadeInSection>

        {/* Title dengan animasi */}
        <FadeInSection delay={0.2}>
        <p className="text-amber-800 text-base md:text-lg font-light mb-4 tracking-widest">THE WEDDING OF</p>
        </FadeInSection>

        <FadeInSection delay={0.3}>
        <h1 className="text-6xl md:text-8xl font-serif text-amber-900 mb-4">
          Cornetto <span className="text-amber-700">&</span> Qifhny
        </h1>
        </FadeInSection>
        
        <FadeInSection delay={0.4}>
        <p className="text-amber-700 text-lg md:text-xl mb-12 tracking-wide">29 Desember 2025</p>
        </FadeInSection>

        <FadeInSection delay={0.5}>
        <div className="grid grid-cols-4 gap-4 max-w-2xl mx-auto mb-12">
          {[
            { value: timeLeft.days, label: 'Hari' },
            { value: timeLeft.hours, label: 'Jam' },
            { value: timeLeft.minutes, label: 'Menit' },
            { value: timeLeft.seconds, label: 'Detik' }
          ].map((item, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-xl border-2 border-amber-200">
              <div className="text-3xl md:text-4xl font-bold text-amber-900 mb-1">{item.value}</div>
              <div className="text-xs md:text-sm text-amber-700 font-medium">{item.label}</div>
            </div>
          ))}
        </div>
        </FadeInSection>

        {/* Decoration Bottom */}
        <FadeInSection delay={0.6}>
        <div className="flex justify-center">
          <div className="flex items-center gap-2">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-amber-600 to-amber-600"></div>
            <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
            <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
            <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
            <div className="w-12 h-0.5 bg-gradient-to-l from-transparent via-amber-600 to-amber-600"></div>
          </div>
        </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default HeroSection;
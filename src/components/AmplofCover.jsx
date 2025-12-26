import React, { useState } from 'react';
import { Heart } from 'lucide-react';

const AmplofCover = ({ onOpen }) => {
  const [isHovering, setIsHovering] = useState(false);

  const BatikPattern = () => (
    <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="batik" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          <circle cx="25" cy="25" r="3" fill="#6B4423"/>
          <circle cx="75" cy="75" r="3" fill="#6B4423"/>
          <path d="M50 20 L60 40 L50 60 L40 40 Z" fill="#D4A574" opacity="0.5"/>
          <path d="M20 50 L30 60 L20 70 L10 60 Z" fill="#D4A574" opacity="0.5"/>
          <circle cx="50" cy="50" r="8" fill="none" stroke="#6B4423" strokeWidth="1"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#batik)"/>
    </svg>
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-4 relative overflow-hidden">
      <BatikPattern />
      
      <div className="relative z-10 text-center max-w-md w-full">
        {/* Decorative Elements */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-amber-200 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-orange-200 rounded-full opacity-20 blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        
        <div className="relative">
          {/* Ornament Top */}
          <div className="flex justify-center mb-8 animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-amber-600 to-amber-600"></div>
              <Heart className="w-7 h-7 text-amber-600 fill-amber-600 animate-pulse" />
              <div className="w-20 h-0.5 bg-gradient-to-l from-transparent via-amber-600 to-amber-600"></div>
            </div>
          </div>

          {/* Text */}
          <div className="mb-12 animate-fade-in" style={{animationDelay: '0.2s'}}>
            <p className="text-amber-800 text-sm md:text-base font-light mb-3 tracking-widest uppercase">The Wedding of</p>
           <h1 className="text-4xl sm:text-5xl md:text-7xl font-serif text-amber-900 mb-3 tracking-tight whitespace-nowrap">
              Cornetto <span className="text-amber-700">&</span> Qifhny
            </h1>

            <p className="text-amber-700 text-base md:text-lg tracking-wide">15 Maret 2025</p>
          </div>

          {/* Clickable Envelope */}
          <div 
            className="relative mx-auto w-72 md:w-80 cursor-pointer animate-fade-in"
            style={{animationDelay: '0.4s'}}
            onClick={onOpen}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            {/* Envelope Container */}
            <div className={`relative transition-all duration-500 ${isHovering ? 'scale-105' : 'scale-100'}`}>
              {/* Envelope Body */}
              <div className="relative h-48 bg-gradient-to-br from-amber-100 via-amber-200 to-amber-300 rounded-2xl shadow-2xl border-4 border-amber-300 overflow-hidden">
                {/* Batik Pattern on Envelope */}
                <div className="absolute inset-0 opacity-30">
                  <BatikPattern />
                </div>
                
                {/* Decorative Lines */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="space-y-2 opacity-20">
                    <div className="h-1 w-32 bg-amber-800 rounded"></div>
                    <div className="h-1 w-24 bg-amber-800 rounded mx-auto"></div>
                    <div className="h-1 w-28 bg-amber-800 rounded mx-auto"></div>
                  </div>
                </div>
                
                {/* Wax Seal - CLICKABLE */}
                <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${isHovering ? 'scale-110' : 'scale-100'}`}>
                  <div className="relative">
                    {/* Glow Effect */}
                    <div className={`absolute inset-0 bg-red-400 rounded-full blur-xl opacity-50 transition-opacity duration-300 ${isHovering ? 'opacity-70' : 'opacity-50'}`}></div>
                    
                    {/* Seal */}
                    <div className="relative w-20 h-20 bg-gradient-to-br from-red-600 via-red-700 to-red-900 rounded-full flex items-center justify-center shadow-2xl border-4 border-red-800">
                      <Heart className={`w-10 h-10 text-amber-100 fill-amber-100 transition-transform duration-300 ${isHovering ? 'scale-110 animate-pulse' : ''}`} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Envelope Flap */}
              <div 
                className={`absolute -top-2 left-0 right-0 h-24 bg-gradient-to-b from-amber-200 to-amber-300 transform origin-top border-x-4 border-t-4 border-amber-300 transition-transform duration-500 ${isHovering ? '-translate-y-2' : ''}`}
                style={{
                  clipPath: 'polygon(0 0, 50% 100%, 100% 0)',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
              >
                {/* Flap Pattern */}
                <div className="absolute inset-0 opacity-20">
                  <BatikPattern />
                </div>
              </div>
            </div>

            {/* Click Instruction */}
            <div className="mt-8 text-center animate-bounce">
              <p className="text-amber-800 text-sm md:text-base font-medium">
                Klik untuk membuka undangan
              </p>
              <div className="flex justify-center mt-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-600 rounded-full animate-ping"></div>
                  <div className="w-2 h-2 bg-amber-600 rounded-full animate-ping" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-amber-600 rounded-full animate-ping" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Ornament Bottom */}
          <div className="flex justify-center mt-12 animate-fade-in" style={{animationDelay: '0.6s'}}>
            <div className="flex items-center gap-2">
              <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-amber-600 to-amber-600"></div>
              <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
              <div className="w-16 h-0.5 bg-gradient-to-l from-transparent via-amber-600 to-amber-600"></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default AmplofCover;
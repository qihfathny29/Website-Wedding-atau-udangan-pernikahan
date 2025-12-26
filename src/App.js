import React, { useState } from 'react';
import AmplofCover from './components/AmplofCover';
import HeroSection from './components/HeroSection';
import EventDetails from './components/EventDetails';
import Gallery from './components/Gallery';
import RSVPForm from './components/RSVPForm';
import GuestBook from './components/GuestBook';
import DigitalEnvelope from './components/DigitalEnvelope';
import FloatingOrnaments from './components/FloatingOrnaments';
import ParallaxBackground from './components/ParallaxBackground';
import Navigation from './components/Navigation';
import BackToTop from './components/BackToTop';
import { Heart, Music } from 'lucide-react';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsMusicPlaying(true);
  };

  if (!isOpen) {
    return <AmplofCover onOpen={handleOpenInvitation} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 relative overflow-x-hidden">
      {/* Background Pattern */}
      <ParallaxBackground />
      
      {/* FLOATING ORNAMENTS */}
      <FloatingOrnaments />
      
      {/* NAVIGATION MENU */}
      <Navigation />
      
      {/* Music Toggle Button - PINDAH KE KIRI BAWAH */}
      <button 
        onClick={() => setIsMusicPlaying(!isMusicPlaying)}
        className="fixed bottom-24 left-4 z-50 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      >
        <Music className={`w-5 h-5 ${isMusicPlaying ? 'text-amber-700' : 'text-amber-700 opacity-50'}`} />
      </button>

      {/* All Sections - TAMBAH ID BUAT NAVIGATION */}
      <section id="home">
        <HeroSection />
      </section>
      
      <section id="event">
        <EventDetails />
      </section>
      
      <section id="gallery">
        <Gallery />
      </section>
      
      <section id="rsvp">
        <RSVPForm />
      </section>
      
      <section id="guestbook">
        <GuestBook />
      </section>
      
      <section id="gift">
        <DigitalEnvelope />
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 text-center bg-white/30">
        <div className="max-w-2xl mx-auto relative z-10">
          <Heart className="w-8 h-8 text-amber-600 fill-amber-600 mx-auto mb-4" />
          <p className="text-amber-800 mb-2">Merupakan suatu kehormatan dan kebahagiaan bagi kami</p>
          <p className="text-amber-800 mb-8">apabila Bapak/Ibu/Saudara/i berkenan hadir</p>
          <div className="flex justify-center mb-4">
            <div className="flex items-center gap-2">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-amber-600 to-amber-600"></div>
              <div className="w-2 h-2 bg-amber-600 rounded-full"></div>
              <div className="w-12 h-0.5 bg-gradient-to-l from-transparent via-amber-600 to-amber-600"></div>
            </div>
          </div>
          <p className="text-amber-700 text-sm">© 2025 Budi & Siti Wedding</p>
        </div>
      </footer>

      {/* BACK TO TOP BUTTON */}
      <BackToTop />
    </div>
  );
}

export default App;
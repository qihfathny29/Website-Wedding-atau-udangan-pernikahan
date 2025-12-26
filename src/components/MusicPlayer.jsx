import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const MusicPlayer = ({ autoPlay = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const audioRef = useRef(null);

  // Handle audio loaded
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleCanPlay = () => {
      setIsLoaded(true);
      // Auto play setelah audio ready
      if (autoPlay) {
        playAudio();
      }
    };

    audio.addEventListener('canplay', handleCanPlay);
    return () => audio.removeEventListener('canplay', handleCanPlay);
  }, [autoPlay]);

  const playAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch (err) {
      console.log('Autoplay prevented by browser:', err);
      setIsPlaying(false);
    }
  };

  const pauseAudio = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const togglePlay = async () => {
    if (!isLoaded) return;

    if (isPlaying) {
      pauseAudio();
    } else {
      await playAudio();
    }
  };

  return (
    <>
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        playsInline
      >
        {/* Path ke file musik di public/audio/ */}
        <source 
          src="/audio/wedding-song.mp3" 
          type="audio/mpeg" 
        />
        Your browser does not support the audio element.
      </audio>

      {/* Music Toggle Button */}
      <button
        onClick={togglePlay}
        disabled={!isLoaded}
        className={`fixed bottom-24 left-4 z-50 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group ${
          !isLoaded ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5 text-amber-700 animate-pulse" />
        ) : (
          <VolumeX className="w-5 h-5 text-amber-700 opacity-50" />
        )}
      </button>

      {/* Loading indicator (opsional) */}
      {!isLoaded && (
        <div className="fixed bottom-24 left-16 z-50 bg-black/70 text-white text-xs px-2 py-1 rounded">
          Loading...
        </div>
      )}
    </>
  );
};

export default MusicPlayer;
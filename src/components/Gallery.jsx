import React, { useState, useEffect } from 'react';
import { Heart, X } from 'lucide-react';
import FadeInSection from './FadeInSection';
import { motion, AnimatePresence } from 'framer-motion';
import { createPortal } from 'react-dom';

const Gallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  // Foto dummy
  const photos = [
    { id: 1, url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800', alt: 'Photo 1', caption: 'Momen Bahagia' },
    { id: 2, url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800', alt: 'Photo 2', caption: 'Senyuman Cinta' },
    { id: 3, url: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800', alt: 'Photo 3', caption: 'Kebersamaan' },
    { id: 4, url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800', alt: 'Photo 4', caption: 'Kasih Sayang' },
  ];

  // Prevent scroll when lightbox open
  useEffect(() => {
    if (selectedPhoto) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedPhoto]);

  return (
    <section className="relative py-20 px-4 bg-white/50">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <FadeInSection>
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <Heart className="w-8 h-8 text-amber-600 fill-amber-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-amber-900 mb-4">Gallery</h2>
            <p className="text-amber-700">Momen Bahagia Kami</p>
          </div>
        </FadeInSection>

        {/* Grid Foto dengan stagger animation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((photo, index) => (
            <FadeInSection key={photo.id} delay={index * 0.1} direction="up">
              <div 
                className="group relative aspect-square overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer"
                onClick={() => setSelectedPhoto(photo)}
              >
                {/* Image */}
                <img 
                  src={photo.url} 
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 via-amber-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Caption yang muncul pas hover */}
                <div className="absolute inset-0 flex items-end justify-center p-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  <p className="text-white font-medium text-sm md:text-base text-center">
                    {photo.caption}
                  </p>
                </div>

                {/* Corner ornament */}
                <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>

      {/* Lightbox Modal - RENDERED WITH PORTAL */}
      {selectedPhoto && createPortal(
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 flex items-center justify-center p-4"
            style={{ zIndex: 99999 }}
            onClick={() => setSelectedPhoto(null)}
          >
            {/* Close Button */}
            <button 
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors duration-300"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedPhoto.url} 
                alt={selectedPhoto.alt}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <div className="text-center mt-6">
                <p className="text-white text-xl font-medium">{selectedPhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
};

export default Gallery;
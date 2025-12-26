import React from 'react';
import { Heart, Calendar, MapPin, Clock } from 'lucide-react';
import FadeInSection from './FadeInSection';

const EventDetails = () => {
  return (
    <section className="relative py-20 px-4">
      <div className="max-w-4xl mx-auto relative z-10">

        {/* Header dengan animasi */}
        <FadeInSection>
          <h2 className="text-4xl md:text-5xl font-serif text-amber-900 text-center mb-16">Acara</h2>
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Card Akad dengan animasi dari kiri */}
          <FadeInSection direction='left' delay={0.2}>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-2 border-amber-200 hover:shadow-2xl transition-shadow duration-300">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white fill-white" />
                </div>
              </div>
              <h3 className="text-2xl font-serif text-amber-900 text-center mb-4">Akad Nikah</h3>
              <div className="space-y-3 text-center">
                <div className="flex items-center justify-center gap-2 text-amber-800">
                  <Calendar className="w-5 h-5" />
                  <span>Sabtu, 15 Maret 2025</span>
                </div>
                <p className="text-amber-700 font-medium">08:00 - 10:00 WIB</p>
                <div className="flex items-start justify-center gap-2 text-amber-800">
                  <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span>Masjid Al-Ikhlas, Jakarta Selatan</span>
                </div>
              </div>

              {/* Google Maps Embed untuk Akad */}
              <div className="w-full mt-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.1753924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6e1e0e9bcc8!2sMonas!5e0!3m2!1sen!2sid!4v1234567890"
                  width="100%"
                  height="200"
                  style={{ border: 0, borderRadius: '12px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="shadow-md"
                  title="Lokasi Akad Nikah"
                />
              </div>
            </div>
          </FadeInSection>

          {/* Card Resepsi dengan animasi dari kanan */}
          <FadeInSection direction='right' delay={0.2}>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-2 border-amber-200 hover:shadow-2xl transition-shadow duration-300">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full flex items-center justify-center">
                  <Heart className="w-8 h-8 text-white fill-white" />
                </div>
              </div>
              <h3 className="text-2xl font-serif text-amber-900 text-center mb-4">Resepsi</h3>
              <div className="space-y-3 text-center">
                <div className="flex items-center justify-center gap-2 text-amber-800">
                  <Calendar className="w-5 h-5" />
                  <span>Sabtu, 15 Maret 2025</span>
                </div>
                <p className="text-amber-700 font-medium">11:00 - 14:00 WIB</p>
                <div className="flex items-start justify-center gap-2 text-amber-800">
                  <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                  <span>Gedung Harmoni, Jakarta Selatan</span>
                </div>
              </div>

              {/* Google Maps Embed untuk Resepsi */}
              <div className="w-full mt-6">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.1753924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6e1e0e9bcc8!2sMonas!5e0!3m2!1sen!2sid!4v1234567890"
                  width="100%"
                  height="200"
                  style={{ border: 0, borderRadius: '12px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="shadow-md"
                  title="Lokasi Resepsi"
                />
              </div>
            </div>
          </FadeInSection>
        </div>

        <FadeInSection delay={0.4}>
          <div className="text-center mt-12">
            <a
              href="https://maps.app.goo.gl/M2NW4PWSXEqnxsB37"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-gradient-to-r from-amber-700 to-amber-800 text-white rounded-full font-medium shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 inline-flex items-center gap-2 overflow-hidden"
            >
              {/* Ripple effect background */}
              <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <MapPin className="w-5 h-5 relative z-10 group-hover:rotate-12 transition-transform duration-300" />
              <span className="relative z-10">Lihat Lokasi di Maps</span>
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default EventDetails;
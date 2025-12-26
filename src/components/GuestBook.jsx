import React, { useState } from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';
import FadeInSection from './FadeInSection';
import { motion, AnimatePresence } from 'framer-motion';

const GuestBook = () => {
  const [ucapan, setUcapan] = useState({ nama: '', pesan: '' });
  const [ucapanList, setUcapanList] = useState([
    { id: 1, nama: 'Andi & Rina', pesan: 'Selamat menempuh hidup baru! Semoga menjadi keluarga sakinah mawaddah warahmah 💕', time: '2 jam lalu' },
    { id: 2, nama: 'Keluarga Besar Santoso', pesan: 'Barakallahu lakuma wa baraka alaikuma ❤️', time: '5 jam lalu' },
    { id: 3, nama: 'Teman Kantor', pesan: 'Happy wedding! Semoga lancar sampai hari H 🎉', time: '1 hari lalu' },
  ]);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (ucapan.nama && ucapan.pesan) {
      const newUcapan = {
        id: Date.now(),
        nama: ucapan.nama,
        pesan: ucapan.pesan,
        time: 'Baru saja'
      };
      setUcapanList([newUcapan, ...ucapanList]);
      setUcapan({ nama: '', pesan: '' });
      
      // Show success animation
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  return (
    <section className="relative py-20 px-4 bg-white/50">
      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <FadeInSection>
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <Heart className="w-8 h-8 text-amber-600 fill-amber-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-amber-900 mb-4">Ucapan & Doa</h2>
            <p className="text-amber-700">Berikan ucapan dan doa untuk kami</p>
          </div>
        </FadeInSection>

        {/* Form Ucapan */}
        <FadeInSection delay={0.2}>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-2 border-amber-200 mb-8 relative overflow-hidden">
            {/* Success Toast */}
            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg z-10 flex items-center gap-2"
                >
                  <Heart className="w-5 h-5 fill-white" />
                  <span className="font-medium">Ucapan terkirim!</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                value={ucapan.nama}
                onChange={(e) => setUcapan({ ...ucapan, nama: e.target.value })}
                placeholder="Nama Anda"
                required
                className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:outline-none bg-white/80 transition-all duration-300 hover:border-amber-300 focus:scale-[1.02]"
              />
              <textarea
                value={ucapan.pesan}
                onChange={(e) => setUcapan({ ...ucapan, pesan: e.target.value })}
                placeholder="Tulis ucapan & doa Anda..."
                required
                rows="4"
                className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:outline-none bg-white/80 resize-none transition-all duration-300 hover:border-amber-300 focus:scale-[1.02]"
              />
              <button
                type="submit"
                className="group relative w-full py-3 bg-gradient-to-r from-amber-700 to-amber-800 text-white rounded-full font-medium shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden flex items-center justify-center gap-2"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                <Send className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                <span className="relative z-10">Kirim Ucapan</span>
              </button>
            </form>
          </div>
        </FadeInSection>

        {/* List Ucapan */}
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          <AnimatePresence>
            {ucapanList.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
              >
                <FadeInSection delay={index * 0.05}>
                  <div className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-amber-100 hover:shadow-xl hover:border-amber-300 transition-all duration-300 hover:scale-[1.02]">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                        <MessageCircle className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-semibold text-amber-900">{item.nama}</h4>
                          <span className="text-xs text-amber-600 bg-amber-50 px-3 py-1 rounded-full">{item.time}</span>
                        </div>
                        <p className="text-amber-800 leading-relaxed">{item.pesan}</p>
                      </div>
                    </div>
                  </div>
                </FadeInSection>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #FFF8E7;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #D4A574;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6B4423;
        }
      `}</style>
    </section>
  );
};

export default GuestBook;
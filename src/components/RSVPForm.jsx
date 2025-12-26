import React, { useState } from 'react';
import { Heart, User, Users } from 'lucide-react';
import FadeInSection from './FadeInSection';
import { motion } from 'framer-motion';

const RSVPForm = () => {
  const [formData, setFormData] = useState({
    nama: '',
    jumlahTamu: 1,
    statusHadir: 'hadir'
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('RSVP Data:', formData);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ nama: '', jumlahTamu: 1, statusHadir: 'hadir' });
    }, 3000);
  };

  return (
    <section className="relative py-20 px-4">
      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header */}
        <FadeInSection>
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <Heart className="w-8 h-8 text-amber-600 fill-amber-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-amber-900 mb-4">Konfirmasi Kehadiran</h2>
            <p className="text-amber-700">Mohon konfirmasi kehadiran Anda</p>
          </div>
        </FadeInSection>

        {/* Form */}
        <FadeInSection delay={0.2}>
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border-2 border-amber-200">
            {submitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <Heart className="w-10 h-10 text-green-600 fill-green-600" />
                </motion.div>
                <h3 className="text-2xl font-serif text-amber-900 mb-2">Terima Kasih!</h3>
                <p className="text-amber-700">Konfirmasi Anda telah diterima</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nama */}
                <div className="group">
                  <label className="block text-amber-900 font-medium mb-2">
                    <User className="w-4 h-4 inline mr-2" />
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    name="nama"
                    value={formData.nama}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:outline-none bg-white/80 transition-all duration-300 hover:border-amber-300 focus:scale-[1.02]"
                    placeholder="Masukkan nama Anda"
                  />
                </div>

                {/* Jumlah Tamu */}
                <div className="group">
                  <label className="block text-amber-900 font-medium mb-2">
                    <Users className="w-4 h-4 inline mr-2" />
                    Jumlah Tamu
                  </label>
                  <input
                    type="number"
                    name="jumlahTamu"
                    value={formData.jumlahTamu}
                    onChange={handleChange}
                    min="1"
                    max="5"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:outline-none bg-white/80 transition-all duration-300 hover:border-amber-300 focus:scale-[1.02]"
                  />
                </div>

                {/* Status Kehadiran */}
                <div>
                  <label className="block text-amber-900 font-medium mb-3">Status Kehadiran</label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className={`flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                      formData.statusHadir === 'hadir' 
                        ? 'border-amber-600 bg-amber-50 scale-105 shadow-lg' 
                        : 'border-amber-200 bg-white/80 hover:border-amber-400 hover:scale-105'
                    }`}>
                      <input
                        type="radio"
                        name="statusHadir"
                        value="hadir"
                        checked={formData.statusHadir === 'hadir'}
                        onChange={handleChange}
                        className="mr-2"
                      />
                      <span className="font-medium text-amber-900">Hadir</span>
                    </label>

                    <label className={`flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                      formData.statusHadir === 'tidak_hadir' 
                        ? 'border-amber-600 bg-amber-50 scale-105 shadow-lg' 
                        : 'border-amber-200 bg-white/80 hover:border-amber-400 hover:scale-105'
                    }`}>
                      <input
                        type="radio"
                        name="statusHadir"
                        value="tidak_hadir"
                        checked={formData.statusHadir === 'tidak_hadir'}
                        onChange={handleChange}
                        className="mr-2"
                      />
                      <span className="font-medium text-amber-900">Tidak Hadir</span>
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group relative w-full py-4 bg-gradient-to-r from-amber-700 to-amber-800 text-white rounded-full font-medium shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  <span className="relative z-10">Kirim Konfirmasi</span>
                </button>
              </form>
            )}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default RSVPForm;
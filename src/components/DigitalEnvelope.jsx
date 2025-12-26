import React, { useState } from 'react';
import { Heart, Copy, Check, CreditCard } from 'lucide-react';
import FadeInSection from './FadeInSection';
import { motion } from 'framer-motion';

const DigitalEnvelope = () => {
  const [copied, setCopied] = useState(false);

  const rekening = {
    bank: 'Bank BCA',
    norek: '1234567890',
    atas_nama: 'Budi Santoso'
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(rekening.norek);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
            <h2 className="text-4xl md:text-5xl font-serif text-amber-900 mb-4">Amplop Digital</h2>
            <p className="text-amber-700 max-w-md mx-auto">Tanpa mengurangi rasa hormat, bagi Anda yang ingin memberikan tanda kasih</p>
          </div>
        </FadeInSection>

        {/* Card Rekening */}
        <FadeInSection delay={0.2}>
          <div className="group relative bg-gradient-to-br from-amber-100 via-amber-200 to-amber-300 rounded-3xl p-8 shadow-2xl border-4 border-amber-300 overflow-hidden hover:shadow-3xl transition-all duration-500">
            {/* Decorative Elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-amber-400 rounded-full opacity-20 blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-amber-400 rounded-full opacity-20 blur-3xl group-hover:scale-150 transition-transform duration-700"></div>

            {/* Card Content */}
            <div className="relative z-10 bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-4 shadow-lg">
              {/* Bank Icon & Name */}
              <div className="text-center mb-6">
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="w-20 h-20 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl group-hover:scale-110 transition-transform duration-300"
                >
                  <CreditCard className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-amber-900">{rekening.bank}</h3>
              </div>

              {/* Account Number */}
              <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-xl p-4 mb-4 border-2 border-amber-200 hover:border-amber-400 transition-colors duration-300">
                <p className="text-xs text-amber-700 mb-1 font-medium uppercase tracking-wider">Nomor Rekening</p>
                <p className="text-3xl font-bold text-amber-900 tracking-wider text-center">{rekening.norek}</p>
              </div>

              {/* Account Name */}
              <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-xl p-4 mb-4 border-2 border-amber-200">
                <p className="text-xs text-amber-700 mb-1 font-medium uppercase tracking-wider">Atas Nama</p>
                <p className="text-xl font-semibold text-amber-900 text-center">{rekening.atas_nama}</p>
              </div>

              {/* Copy Button */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleCopy}
                className="group/btn relative w-full py-4 bg-gradient-to-r from-amber-700 to-amber-800 text-white rounded-full font-medium shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-700 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></span>
                
                {copied ? (
                  <>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <Check className="w-6 h-6 relative z-10" />
                    </motion.div>
                    <span className="relative z-10 font-semibold">Berhasil Disalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-5 h-5 relative z-10 group-hover/btn:rotate-12 transition-transform duration-300" />
                    <span className="relative z-10">Salin Nomor Rekening</span>
                  </>
                )}
              </motion.button>
            </div>

            {/* Thank You Message */}
            <div className="text-center relative z-10">
              <p className="text-amber-900 font-medium flex items-center justify-center gap-2">
                <Heart className="w-4 h-4 text-amber-600 fill-amber-600" />
                Terima kasih atas perhatian dan doanya
                <Heart className="w-4 h-4 text-amber-600 fill-amber-600" />
              </p>
            </div>
          </div>
        </FadeInSection>

        {/* Additional Info */}
        <FadeInSection delay={0.4}>
          <div className="mt-8 text-center">
            <p className="text-amber-700 text-sm italic">
              "Doa restu Anda adalah hadiah terbaik untuk kami"
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default DigitalEnvelope;
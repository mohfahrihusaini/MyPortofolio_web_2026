"use client";

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, Variants } from "framer-motion";

export default function Contact() {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [showOptions, setShowOptions] = useState(false);
  
  // State dan Ref untuk efek Magnetic Button
  const btnRef = useRef<any>(null);
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!btnRef.current) return;
    const { left, top, width, height } = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.4; // 0.4 adalah kekuatan daya tarik magnet
    const y = (e.clientY - top - height / 2) * 0.4;
    setBtnPos({ x, y });
  };

  const handleMouseLeave = () => {
    setBtnPos({ x: 0, y: 0 });
  };

  // Variasi untuk animasi teks per kata
  const words = "Let's Work Together.".split(" ");
  const titleContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2 } 
    }
  };
  const wordVariants: Variants = {
    hidden: { opacity: 0, y: 60, rotate: 5 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotate: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    <section id="contact" className="w-full px-4 sm:px-8 md:px-16 py-10 sm:py-20 md:py-32 flex justify-center overflow-hidden">
      <div className="w-full max-w-6xl flex flex-row items-center justify-between gap-4 sm:gap-8 md:gap-16">
        
        {/* Bagian Kiri: Teks Ajakan */}
        <div className="flex-1 w-full">
          <motion.h2 
            variants={titleContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            className="text-lg sm:text-4xl md:text-7xl font-bold font-serif mb-2 sm:mb-4 md:mb-6 leading-tight flex flex-wrap gap-x-2 sm:gap-x-4 gap-y-1 sm:gap-y-2"
          >
            {words.map((word, idx) => (
              <motion.span 
                key={idx} 
                variants={wordVariants}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-gray-400 max-w-md text-[8px] sm:text-xs md:text-base leading-tight md:leading-relaxed"
          >
            Have a project or need help? Fill out the form, and we'll get back to you soon.
          </motion.p>
        </div>

        {/* Bagian Kanan: Informasi Kontak & Tombol */}
        <div className="flex-[0.8] md:flex-1 w-full relative">
          
          {/* Animasi Cahaya Beredar (Floating Glow Orb) */}
          <motion.div 
            className="absolute top-[10%] left-[20%] w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-zinc-200/20 rounded-full blur-[40px] md:blur-[80px] -z-10"
            animate={{
              x: [0, 40, -20, 0],
              y: [0, -30, 20, 0],
              scale: [1, 1.2, 0.8, 1]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Kotak Glassmorphism */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="bg-black/40 border border-white/10 p-3 sm:p-6 md:p-12 rounded-xl sm:rounded-[2rem] backdrop-blur-xl shadow-2xl relative overflow-hidden"
          >
            {/* Latar belakang redup kotak */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>

            {/* Email dengan fitur Copy */}
            <div 
              className="mb-3 sm:mb-5 md:mb-8 border-b border-white/10 pb-1.5 sm:pb-3 md:pb-4 group cursor-pointer relative"
              onClick={() => handleCopy("mohfahrih24@gmail.com")}
            >
              <p className="text-[6px] sm:text-[8px] md:text-xs text-gray-500 font-bold tracking-widest uppercase mb-0.5 sm:mb-1 transition-colors group-hover:text-gray-300">Email</p>
              <div className="flex items-center justify-between">
                <p className="text-white text-[8px] sm:text-sm md:text-lg font-medium group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform duration-300">
                  mohfahrih24@gmail.com
                </p>
                <AnimatePresence mode="wait">
                  {copiedText === "mohfahrih24@gmail.com" ? (
                    <motion.span key="copied" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-[6px] sm:text-xs text-green-400 font-medium">Copied!</motion.span>
                  ) : (
                    <motion.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 0 }} whileHover={{ opacity: 1 }} className="text-[6px] sm:text-xs text-gray-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">Copy</motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* WhatsApp dengan fitur Copy */}
            <div 
              className="mb-3 sm:mb-5 md:mb-8 border-b border-white/10 pb-1.5 sm:pb-3 md:pb-4 group cursor-pointer relative"
              onClick={() => handleCopy("+6289635551386")}
            >
              <p className="text-[6px] sm:text-[8px] md:text-xs text-gray-500 font-bold tracking-widest uppercase mb-0.5 sm:mb-1 transition-colors group-hover:text-gray-300">WhatsApp</p>
              <div className="flex items-center justify-between">
                <p className="text-white text-[8px] sm:text-sm md:text-lg font-medium group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform duration-300">
                  +6289635551386
                </p>
                <AnimatePresence mode="wait">
                  {copiedText === "+6289635551386" ? (
                    <motion.span key="copied" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="text-[6px] sm:text-xs text-green-400 font-medium">Copied!</motion.span>
                  ) : (
                    <motion.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 0 }} whileHover={{ opacity: 1 }} className="text-[6px] sm:text-xs text-gray-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">Copy</motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Response Time */}
            <div className="mb-4 sm:mb-8 md:mb-10 group">
              <p className="text-[6px] sm:text-[8px] md:text-xs text-gray-500 font-bold tracking-widest uppercase mb-0.5 sm:mb-1">Response Time</p>
              <p className="text-white text-[8px] sm:text-sm md:text-lg font-medium group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform duration-300">Usually Within 24 hours</p>
            </div>

            {/* Tombol Kirim Pesan Magnetik dengan Opsi Pilihan */}
            <div 
              className="relative w-full h-[30px] sm:h-[45px] md:h-[60px]"
              onMouseMove={!showOptions ? handleMouseMove : undefined}
              onMouseLeave={!showOptions ? handleMouseLeave : undefined}
            >
              <AnimatePresence mode="wait">
                {!showOptions ? (
                  <motion.div
                    key="send-btn"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                    animate={{ x: btnPos.x, y: btnPos.y }}
                    transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
                    className="absolute left-0 top-0"
                  >
                    <button 
                      ref={btnRef}
                      onClick={() => setShowOptions(true)}
                      className="inline-flex items-center gap-1 sm:gap-3 bg-white text-black px-3 py-1.5 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full text-[6px] sm:text-[10px] md:text-sm font-bold uppercase tracking-widest shadow-xl group hover:bg-gray-100"
                    >
                      SEND A MESSAGE 
                      <span className="text-xs sm:text-sm md:text-lg group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform duration-300">&rarr;</span>
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="options"
                    initial={{ opacity: 0, scale: 0.8, x: -20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    className="absolute left-0 top-0 flex items-center gap-1 sm:gap-2 md:gap-4"
                  >
                    <Link 
                      href="https://wa.me/6289635551386?text=Halo%20Fachri,%20saya%20tertarik%20bekerja%20sama%20dengan%20Anda!"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 sm:gap-2 bg-[#25D366] text-white px-2 py-1.5 sm:px-4 sm:py-2.5 md:px-6 md:py-4 rounded-full text-[6px] sm:text-[10px] md:text-sm font-bold uppercase tracking-widest shadow-xl group hover:bg-[#20b858] transition-colors"
                    >
                      WhatsApp
                    </Link>
                    <Link 
                      href="mailto:mohfahrih24@gmail.com"
                      className="inline-flex items-center gap-1 sm:gap-2 bg-white text-black px-2 py-1.5 sm:px-4 sm:py-2.5 md:px-6 md:py-4 rounded-full text-[6px] sm:text-[10px] md:text-sm font-bold uppercase tracking-widest shadow-xl group hover:bg-gray-200 transition-colors"
                    >
                      Email
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
          </motion.div>
        </div>
        
      </div>
    </section>
  );
}
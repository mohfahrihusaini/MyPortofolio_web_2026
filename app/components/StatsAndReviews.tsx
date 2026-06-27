"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const reviews = [
  { name: "John Smith", text: "Kerja sama yang luar biasa. Sistem reservasi barbershop kami kini berjalan sepenuhnya otomatis. Sangat responsif dan profesional." },
  { name: "Alexander", text: "Desain UI/UX yang diberikan tidak hanya indah secara visual, tetapi juga sangat intuitif bagi pelanggan setia kami." },
  { name: "Cient Reyes", text: "Pengembangan web administrasi furnitur sangat membantu manajemen operasional saya. Fitur pelacakannya sangat akurat dan mudah digunakan." },
  { name: "Steven Mer", text: "Penyampaian proyek tepat waktu dengan kualitas kode yang sangat rapi. Sangat merekomendasikan Fachri untuk proyek Full Stack." },
];

export default function StatsAndReviews() {
  const [reviewIndex, setReviewIndex] = useState(0);

  // Interval untuk slider berjalan lambat (3 detik)
  useEffect(() => {
    const timer = setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % reviews.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section 
      className="w-full px-4 sm:px-8 md:px-16 py-16 sm:py-20 flex flex-col items-center relative"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 2.5, ease: "easeOut" }}
    >
      
      {/* --- BAGIAN 1: STATISTIK --- */}
      {/* Kontainer Utama Pembungkus */}
      <div className="flex flex-row items-stretch justify-between w-full max-w-5xl mb-16 sm:mb-24 md:mb-32 z-10 bg-[#e5e5e5] p-2 sm:p-3 md:p-4 rounded-3xl sm:rounded-[2.5rem] md:rounded-[3rem] shadow-[0_0_40px_rgba(255,255,255,0.1)] gap-1 sm:gap-3 md:gap-4">
        
        {/* Kartu Customer Rate (Dengan Custom Background Image) */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="w-1/4 py-3 px-2 sm:py-5 sm:px-4 md:py-8 md:px-6 rounded-2xl sm:rounded-[2.5rem] md:rounded-full flex items-center justify-center shadow-inner relative overflow-hidden group bg-cover bg-center border border-gray-800 cursor-pointer"
          style={{ backgroundImage: `url('/assets/images/background section customer rate.jpg')` }}
        >
          {/* Latar gelap transparan opsional agar teks tetap terbaca di atas gambar */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500"></div>
          <h3 className="text-white text-[6px] sm:text-[10px] md:text-xl font-bold uppercase tracking-widest text-center z-10 leading-snug">
            Customer <br /> Rate
          </h3>
        </motion.div>

        {/* Kartu Experience */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="bg-[#b3b3b3]/60 hover:bg-[#b3b3b3]/90 transition-colors duration-300 text-black w-1/4 py-3 px-2 sm:py-5 sm:px-4 md:py-8 md:px-6 rounded-2xl sm:rounded-[2.5rem] md:rounded-full flex flex-col items-center justify-center shadow-md cursor-pointer"
        >
          <h3 className="text-lg sm:text-3xl md:text-5xl font-bold mb-0.5 sm:mb-1">3 +</h3>
          <p className="text-[4px] sm:text-[8px] md:text-xs font-bold tracking-widest uppercase text-gray-700 text-center">Year Experience</p>
        </motion.div>

        {/* Kartu Projects */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="bg-[#b3b3b3]/60 hover:bg-[#b3b3b3]/90 transition-colors duration-300 text-black w-1/4 py-3 px-2 sm:py-5 sm:px-4 md:py-8 md:px-6 rounded-2xl sm:rounded-[2.5rem] md:rounded-full flex flex-col items-center justify-center shadow-md cursor-pointer"
        >
          <h3 className="text-lg sm:text-3xl md:text-5xl font-bold mb-0.5 sm:mb-1">20 +</h3>
          <p className="text-[4px] sm:text-[8px] md:text-xs font-bold tracking-widest uppercase text-gray-700 text-center">Project Completed</p>
        </motion.div>

        {/* Kartu Satisfaction */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="bg-[#b3b3b3]/60 hover:bg-[#b3b3b3]/90 transition-colors duration-300 text-black w-1/4 py-3 px-2 sm:py-5 sm:px-4 md:py-8 md:px-6 rounded-2xl sm:rounded-[2.5rem] md:rounded-full flex flex-col items-center justify-center shadow-md cursor-pointer"
        >
          <h3 className="text-lg sm:text-3xl md:text-5xl font-bold mb-0.5 sm:mb-1">80 %</h3>
          <p className="text-[4px] sm:text-[8px] md:text-xs font-bold tracking-widest uppercase text-gray-700 text-center">Client Satisfaction</p>
        </motion.div>
      </div>


      {/* --- BAGIAN 2: ULASAN KLIEN --- */}
      <div className="w-full max-w-6xl relative overflow-hidden pt-4 sm:pt-10 pb-10 sm:pb-20">
        {/* Efek Latar Belakang Blur (Glow) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[120%] bg-zinc-800/30 blur-[100px] rounded-full -z-10 pointer-events-none"></div>

        {/* Judul Ulasan */}
        <div className="text-center mb-8 sm:mb-16 relative z-10">
          <h2 className="text-base sm:text-2xl md:text-3xl font-serif text-gray-300 mb-2 sm:mb-4">
            What our Client Say
          </h2>
          <div className="w-8 h-[2px] bg-gray-500 mx-auto"></div>
        </div>

        {/* Pembungkus Utama Slider - Menggunakan scale CSS agar proporsi dan matematika slider tidak berubah di HP */}
        <div className="w-full flex justify-center h-[200px] sm:h-[280px] md:h-[350px]">
          <div className="relative origin-top scale-[0.6] sm:scale-[0.8] md:scale-100 w-full h-[350px]">
            {/* Titik Tengah Aktual Layar/Kontainer */}
            <div className="absolute left-1/2 top-0 h-full w-0">
              {/* Flex Container yang Bergeser */}
              <div 
                className="flex items-center transition-transform duration-1000 ease-in-out h-full absolute top-0"
                style={{ transform: `translateX(-${(reviewIndex * 352) + 176}px)` }}
              >
                {reviews.map((review, idx) => {
                  const isActive = idx === reviewIndex;
                  return (
                    <div 
                      key={idx} 
                      className={`w-[320px] h-auto shrink-0 mx-4 bg-[#0a0a0a] border border-gray-800 p-8 rounded-2xl flex flex-col gap-4 shadow-2xl relative transition-all duration-1000 ${isActive ? 'scale-[1.15] opacity-100 z-10' : 'scale-90 opacity-40 z-0'}`}
                    >
                      <span className="text-5xl font-serif text-gray-700 absolute top-4 left-4 opacity-50">“</span>
                      <h4 className="text-white font-bold text-lg mt-4 z-10">{review.name}</h4>
                      <p className="text-gray-400 text-sm leading-relaxed z-10">
                        {review.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Indikator Slider */}
        <div className="flex justify-center mt-4 sm:mt-12 gap-1 sm:gap-2 relative z-10">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setReviewIndex(idx)}
              className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 ${idx === reviewIndex ? 'w-4 sm:w-8 bg-white' : 'w-1.5 sm:w-2 bg-gray-600 hover:bg-gray-400'}`}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
}
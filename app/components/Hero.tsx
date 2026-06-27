"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    // pt-[73px] adalah estimasi tinggi pasti dari navbar agar gambar pas menempel di garis bawahnya
    <section className="w-full px-4 sm:px-8 md:px-16 pt-[73px] pb-10">
      <div className="flex flex-row items-start justify-between gap-4 sm:gap-8 md:gap-12">
        
        {/* Konten Kiri: Teks */}
        {/* Padding atas teks sedikit ditambah agar teks tidak terlalu mepet ke atas (navbar) */}
        <div className="flex-1 flex flex-col items-start text-left gap-1 sm:gap-2 pt-6 sm:pt-12 md:pt-20 w-full">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-base md:text-xl font-medium tracking-wide border-b border-gray-600 pb-1 mb-1 md:mb-2"
          >
            Hi There !
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            // Menggunakan flex-row agar margin kolom sebelah kanan (nama) sejajar
            className="flex flex-row items-start justify-start gap-x-2 sm:gap-x-4 md:gap-x-6 text-[1.5rem] sm:text-4xl md:text-[4.5rem] font-bold leading-[0.95] tracking-tight"
          >
            {/* Kolom Kiri: I'M */}
            <span className="text-xs sm:text-xl md:text-2xl font-sans font-light mt-0.5 sm:mt-1 md:mt-3 text-gray-300">
              I'M
            </span>
            
            {/* Kolom Kanan: Nama, dipisah per baris agar M, F, H lurus ke bawah */}
            <div className="flex flex-col font-serif text-left">
              <span>Muhammad</span>
              <span>Fachri</span>
              <span>Husaini</span>
            </div>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-200 mt-2 sm:mt-4 md:mt-6 max-w-lg leading-relaxed text-[10px] sm:text-sm md:text-base"
          >
            Full Stack Developer · UI/UX Designer · Web Developer · Informatic Engineering · Social Media Designer — all in one person.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-start gap-2 sm:gap-4 mt-4 sm:mt-8"
          >
            <Link href="#work" className="border border-white/30 text-white px-3 py-1.5 sm:px-6 sm:py-2 rounded-full text-[10px] sm:text-sm font-semibold hover:bg-white hover:text-black transition-all">
              See My Work
            </Link>
            <Link href="#contact" className="bg-white text-black px-3 py-1.5 sm:px-6 sm:py-2 rounded-full text-[10px] sm:text-sm font-semibold hover:bg-gray-200 transition-all">
              Hire Me
            </Link>
          </motion.div>
        </div>

        {/* Konten Kanan: Foto Profil */}
        <div className="flex-[0.8] md:flex-1 flex justify-end w-full">
          {/* Kotak ditarik sedikit ke atas dengan -mt-[1px] untuk memastikan dia benar-benar menyentuh garis border bawah navbar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative w-[130px] h-[180px] sm:w-[220px] sm:h-[300px] md:w-[320px] md:h-[420px] lg:w-[340px] lg:h-[440px] bg-zinc-800 rounded-b-[100px] sm:rounded-b-[150px] md:rounded-b-[200px] overflow-hidden shadow-2xl border-b-2 sm:border-b-4 border-white/5 -mt-[1px]"
          >
            <Image 
              src="/assets/images/foto_profil.png" 
              alt="Muhammad Fachri Husaini"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>

      </div>

      {/* Garis Pembatas (Divider) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="flex items-center w-full mt-12 sm:mt-16 md:mt-24"
      >
        <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
        <div className="flex-1 h-[1px] bg-gray-500"></div>
        <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
      </motion.div>
    </section>
  );
}
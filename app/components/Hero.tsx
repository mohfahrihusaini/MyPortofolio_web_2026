"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    // pt-[73px] adalah estimasi tinggi pasti dari navbar agar gambar pas menempel di garis bawahnya
    <section className="w-full px-8 md:px-16 pt-[73px] pb-10">
      <div className="flex flex-col-reverse md:flex-row items-start justify-between gap-12">
        
        {/* Konten Kiri: Teks */}
        {/* Padding atas teks sedikit ditambah agar teks tidak terlalu mepet ke atas (navbar) */}
        <div className="flex-1 flex flex-col items-start gap-2 pt-12 md:pt-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xl font-medium tracking-wide border-b border-gray-600 pb-1 mb-2"
          >
            Hi There !
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            // Menggunakan CSS Grid agar margin kolom sebelah kanan (nama) sejajar sempurna 100%
            className="grid grid-cols-[auto_1fr] gap-x-4 md:gap-x-6 text-5xl md:text-[5.5rem] font-bold leading-[0.95] tracking-tight"
          >
            {/* Kolom Kiri: I'M */}
            <span className="text-xl md:text-3xl font-sans font-light mt-2 md:mt-4 text-gray-300">
              I'M
            </span>
            
            {/* Kolom Kanan: Nama, dipisah per baris agar M, F, H lurus ke bawah */}
            <div className="flex flex-col font-serif">
              <span>Muhammad</span>
              <span>Fachri</span>
              <span>Husaini</span>
            </div>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-200 mt-6 max-w-lg leading-relaxed text-base md:text-lg"
          >
            Full Stack Developer · UI/UX Designer · Web Developer · Informatic Engineering · Social Media Designer — all in one person.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center gap-4 mt-8"
          >
            <Link href="#work" className="border border-white/30 text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-white hover:text-black transition-all">
              See My Work
            </Link>
            <Link href="#contact" className="bg-white text-black px-6 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-all">
              Hire Me
            </Link>
          </motion.div>
        </div>

        {/* Konten Kanan: Foto Profil */}
        <div className="flex-1 flex justify-center md:justify-end w-full">
          {/* Kotak ditarik sedikit ke atas dengan -mt-[1px] untuk memastikan dia benar-benar menyentuh garis border bawah navbar */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative w-[300px] h-[400px] md:w-[400px] md:h-[520px] bg-zinc-800 rounded-b-[200px] overflow-hidden shadow-2xl border-b-4 border-white/5 -mt-[1px]"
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
        className="flex items-center w-full mt-24"
      >
        <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
        <div className="flex-1 h-[1px] bg-gray-500"></div>
        <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
      </motion.div>
    </section>
  );
}
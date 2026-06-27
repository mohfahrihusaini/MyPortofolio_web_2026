"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";

const projects = [
  {
    id: 1,
    year: "2025",
    title: "Make Applications\nReservation\nBarbershop",
    description:
      "Sistem reservasi barbershop berbasis Android yang dirancang untuk mempermudah pelanggan dalam memesan jadwal dan membantu pemilik mengelola operasional secara real-time.",
    tags: [
      "APP DEVELOPMENT",
      "UI/UX DESIGN",
      "FRONTEND ENGINEERING",
      "BACKEND ENGINEERING",
    ],
    image: "/assets/projects/barbershop/mockup-layang.png",
    link: "/project/barbershop",
    imageClass: "object-contain p-6 md:p-10", // Mengambang di tengah
  },
  {
    id: 2,
    year: "2024",
    title: "Furnitrack\nFurniture\nManagement",
    description:
      "Aplikasi manajemen stok dan katalog furnitur dengan tampilan modern untuk memudahkan pemilik melacak barang dan pembeli menemukan produk idaman.",
    tags: ["WEB DEVELOPMENT", "UI/UX DESIGN", "REACT", "TAILWIND"],
    image: "/assets/projects/mockup project furnitrack/Artboard.png",
    link: "/project/furnitrack",
    // Menghapus padding agar gambar bisa benar-benar menyentuh batas ujung div
    // Menambahkan scale agar gambarnya lebih besar dan menempel kuat di pojok
    imageClass: "object-contain object-right-bottom scale-[1.15] translate-y-4 translate-x-4",
  },
  {
    id: 3,
    year: "2024",
    title: "JobGuard\nCareer\nPortal",
    description:
      "Platform pencarian kerja cerdas dengan fitur canggih yang membantu pelamar kerja menemukan pekerjaan impian mereka dengan lebih mudah dan aman.",
    tags: ["APP DEVELOPMENT", "UI/UX DESIGN", "NEXT.JS", "NODE.JS"],
    image: "/assets/projects/mockup project jobguard/tumbnail 2.png",
    link: "/project/jobguard",
    imageClass: "object-contain object-center scale-[1.05]", // Memastikan gambarnya terpusat dengan baik
  },
];

const sliderVariants: Variants = {
  enter: (direction: number) => {
    return {
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
    };
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: "spring", stiffness: 300, damping: 30 },
      opacity: { duration: 0.5 },
      scale: { duration: 0.5 },
    },
  },
  exit: (direction: number) => {
    return {
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 1.05,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
        scale: { duration: 0.5 },
      },
    };
  },
};

export default function ProjectShowcase() {
  const [[page, direction], setPage] = useState([0, 0]);

  const projectIndex = Math.abs(page % projects.length);
  const activeProject = projects[projectIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setPage([page + 1, 1]);
    }, 10000);
    return () => clearInterval(timer);
  }, [page]);

  return (
    <motion.section 
      id="work" 
      className="w-full px-4 sm:px-8 md:px-16 py-16 sm:py-24 overflow-hidden relative"
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 2.5, ease: "easeOut" }}
    >
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={page}
          custom={direction}
          variants={sliderVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="flex flex-row items-center justify-between gap-4 sm:gap-8 md:gap-12 w-full"
        >
          {/* Kiri: Teks & Info Proyek */}
          <div className="flex-1 w-full flex flex-col items-start">
            <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm mb-1 sm:mb-2 font-medium">
              {activeProject.year}
            </p>
            <h2 className="text-lg sm:text-3xl md:text-[3.2rem] font-serif mb-2 sm:mb-6 leading-tight whitespace-pre-line">
              {activeProject.title}
            </h2>

            {/* Deskripsi Proyek Singkat */}
            <p className="text-gray-400 text-[8px] sm:text-xs md:text-base mb-3 sm:mb-8 max-w-md leading-relaxed min-h-[50px] sm:min-h-[80px] h-auto">
              {activeProject.description}
            </p>

            {/* Tags / Kategori Layanan */}
            <div className="flex flex-wrap gap-1 sm:gap-3 mb-4 sm:mb-10 min-h-[30px] sm:min-h-[60px]">
              {activeProject.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="border border-gray-600 rounded-full px-2 sm:px-4 py-0.5 sm:py-1.5 text-[6px] sm:text-[8px] md:text-xs font-semibold text-gray-300 uppercase tracking-wider h-fit"
                >
                  {tag}
                </span>
              ))}
            </div>
            
            {/* Navigasi Manual & Tombol */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-8 w-full">
              {/* Tombol View Project */}
              <Link
                href={activeProject.link}
                className="text-[8px] sm:text-[10px] md:text-sm font-semibold tracking-widest uppercase hover:text-white text-gray-300 transition-colors flex items-center gap-1 sm:gap-3"
              >
                VIEW PROJECT
                <span className="text-xs sm:text-lg">&rarr;</span>
              </Link>

              {/* Slider Dots Indicator */}
              <div className="flex items-center gap-1 sm:gap-2 sm:ml-auto">
                {projects.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (idx > projectIndex) setPage([page + (idx - projectIndex), 1]);
                      else if (idx < projectIndex) setPage([page - (projectIndex - idx), -1]);
                    }}
                    className={`h-1 sm:h-2 rounded-full transition-all duration-500 ${
                      idx === projectIndex ? "w-4 sm:w-8 bg-white" : "w-1 sm:w-2 bg-gray-600 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Kanan: Gambar Isometric */}
          <div className="flex-[0.8] md:flex-1 flex flex-col items-end w-full">
            {/* Kotak Latar Belakang Gambar menggunakan background gambar custom */}
            <div 
              className="relative w-full h-[140px] sm:h-[240px] md:h-[400px] lg:h-[500px] rounded-xl sm:rounded-3xl overflow-hidden flex justify-center items-center shadow-2xl group border border-white/5 bg-cover bg-center"
              style={{ backgroundImage: `url('/assets/images/background_showcase.jpg')` }}
            >
              <Image
                src={activeProject.image}
                alt={activeProject.title}
                fill
                className={`${activeProject.imageClass} drop-shadow-2xl group-hover:scale-105 transition-transform duration-700 ease-out`}
                priority
              />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
}
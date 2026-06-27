"use client";

import { motion } from "framer-motion";

export default function Services() {
  return (
    <section id="service" className="w-full px-4 sm:px-8 md:px-16 py-16 sm:py-20 flex flex-col items-center">
      {/* Judul Section */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-16"
      >
        <p className="text-gray-400 text-sm font-medium mb-2 tracking-wide">
          Features
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold">What I Do</h2>
        <div className="w-12 h-1 bg-white mx-auto mt-4 rounded-full"></div>
      </motion.div>

      {/* Grid Kartu Layanan */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-6 w-full max-w-5xl">
        {/* Kartu 1: Admin Management */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          whileHover={{ y: -10 }}
          className="relative group bg-[#e5e5e5]/95 backdrop-blur-xl border border-white/60 text-black p-3 sm:p-5 md:p-8 rounded-xl md:rounded-2xl flex flex-col items-start shadow-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300 overflow-hidden cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

          <div className="mb-2 sm:mb-4 md:mb-6 bg-black text-white p-1.5 sm:p-2 md:p-3 rounded-lg md:rounded-xl shadow-md transform group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-xl transition-all duration-300 z-10">
            {/* Ikon */}
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-7 md:h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <h3 className="text-[8px] sm:text-xs md:text-xl font-bold mb-1 md:mb-3 z-10 group-hover:text-zinc-800 transition-colors">
            Admin <br /> management
          </h3>
          <p className="text-gray-700 text-[6px] sm:text-[10px] md:text-sm leading-tight md:leading-relaxed font-medium z-10">
            Membangun dasbor terpusat untuk memantau operasional bisnis, mengelola alur kerja pesanan, dan merekap data laporan harian.
          </p>
        </motion.div>

        {/* Kartu 2: App Development */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          whileHover={{ y: -10 }}
          className="relative group bg-[#e5e5e5]/95 backdrop-blur-xl border border-white/60 text-black p-3 sm:p-5 md:p-8 rounded-xl md:rounded-2xl flex flex-col items-start shadow-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300 overflow-hidden cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

          <div className="mb-2 sm:mb-4 md:mb-6 bg-black text-white p-1.5 sm:p-2 md:p-3 rounded-lg md:rounded-xl shadow-md transform group-hover:scale-110 group-hover:-rotate-12 group-hover:shadow-xl transition-all duration-300 z-10">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-7 md:h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h3 className="text-[8px] sm:text-xs md:text-xl font-bold mb-1 md:mb-3 z-10 group-hover:text-zinc-800 transition-colors">
            App <br /> Development
          </h3>
          <p className="text-gray-700 text-[6px] sm:text-[10px] md:text-sm leading-tight md:leading-relaxed font-medium z-10">
            Merancang aplikasi seluler lintas platform yang responsif, mengutamakan kecepatan, dan terintegrasi dengan cloud.
          </p>
        </motion.div>

        {/* Kartu 3: Web Development */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
          whileHover={{ y: -10 }}
          className="relative group bg-[#e5e5e5]/95 backdrop-blur-xl border border-white/60 text-black p-3 sm:p-5 md:p-8 rounded-xl md:rounded-2xl flex flex-col items-start shadow-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300 overflow-hidden cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

          <div className="mb-2 sm:mb-4 md:mb-6 bg-black text-white p-1.5 sm:p-2 md:p-3 rounded-lg md:rounded-xl shadow-md transform group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-xl transition-all duration-300 z-10">
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-7 md:h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <h3 className="text-[8px] sm:text-xs md:text-xl font-bold mb-1 md:mb-3 z-10 group-hover:text-zinc-800 transition-colors">
            Web <br /> Development
          </h3>
          <p className="text-gray-700 text-[6px] sm:text-[10px] md:text-sm leading-tight md:leading-relaxed font-medium z-10">
            Menciptakan situs web modern dengan arsitektur tangguh, performa SEO optimal, serta integrasi CMS yang andal.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
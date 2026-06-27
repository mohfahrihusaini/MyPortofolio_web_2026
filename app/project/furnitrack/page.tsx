"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import Navbar from "../../components/Navbar";

export default function DetailProjectFurnitrack() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  return (
    <main className="bg-black min-h-screen text-white font-sans overflow-x-hidden selection:bg-white selection:text-black">
      <Navbar />

      {/* --- HERO HEADER SECTION --- */}
      <section className="w-full px-4 sm:px-8 md:px-16 pt-24 md:pt-32 pb-6 md:pb-12 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[300px] bg-zinc-800/40 blur-[120px] rounded-full -z-10 pointer-events-none"></div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-6xl mx-auto"
        >
          <motion.h1 
            variants={fadeUp}
            className="text-5xl md:text-7xl lg:text-[5rem] font-bold font-serif tracking-tight mb-8 leading-[1.1]"
          >
            Furnitrack <br /> <span className="text-gray-400">Management.</span>
          </motion.h1>
          
          <motion.p 
            variants={fadeUp}
            className="text-gray-400 max-w-3xl text-[8px] sm:text-xs md:text-lg leading-relaxed mb-6 sm:mb-12"
          >
            Aplikasi pelacakan pesanan furnitur interaktif yang menjembatani transparansi antara pengrajin dan pelanggan. Sistem ini memungkinkan pelanggan untuk memantau progres pembuatan furnitur mereka secara real-time, langkah demi langkah, hingga pesanan siap dikirim ke rumah.
          </motion.p>

          <motion.div 
            variants={fadeUp}
            className="flex flex-row items-center justify-between bg-white/5 border border-white/10 backdrop-blur-xl rounded-xl sm:rounded-[2rem] px-2 sm:px-6 md:px-8 py-2 sm:py-4 md:py-6 shadow-2xl w-full max-w-fit divide-x divide-white/10"
          >
            <div className="flex flex-col gap-1 sm:gap-2 px-2 sm:px-4 md:px-6 shrink-0 justify-center">
              <span className="text-[6px] sm:text-[8px] md:text-xs text-gray-500 uppercase tracking-widest font-bold">Category</span>
              <div className="flex flex-row gap-1 sm:gap-2">
                <span className="bg-white text-black px-1.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[5px] sm:text-[8px] md:text-xs font-bold whitespace-nowrap">Web Development</span>
                <span className="bg-white text-black px-1.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[5px] sm:text-[8px] md:text-xs font-bold whitespace-nowrap">DB Architecture</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-1 sm:gap-2 px-2 sm:px-4 md:px-6 shrink-0 justify-center">
              <span className="text-[6px] sm:text-[8px] md:text-xs text-gray-500 uppercase tracking-widest font-bold">Year</span>
              <span className="text-white text-[6px] sm:text-xs md:text-base font-medium whitespace-nowrap">2024</span>
            </div>
            
            <div className="flex flex-col gap-1 sm:gap-2 px-2 sm:px-4 md:px-6 shrink-0 justify-center">
              <span className="text-[6px] sm:text-[8px] md:text-xs text-gray-500 uppercase tracking-widest font-bold">Location</span>
              <span className="text-white text-[6px] sm:text-xs md:text-base font-medium whitespace-nowrap">Semarang, Indonesia</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* --- SHOWCASE IMAGE 1 --- */}
      <section className="w-full px-8 md:px-16 py-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-zinc-900/50 backdrop-blur-md border border-white/5 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-16 flex flex-row items-center justify-between gap-4 sm:gap-8 md:gap-12 shadow-2xl overflow-hidden group"
        >
          <div className="flex-1 w-full relative h-[350px] md:h-[450px]">
            <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay rounded-3xl" style={{ backgroundImage: `url('/assets/images/background_showcase.jpg')` }}></div>
            <Image 
              src="/assets/projects/mockup project furnitrack/268shots_so.png" 
              alt="Furnitrack System"
              fill
              className="object-contain object-bottom scale-110 translate-y-6 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] group-hover:scale-[1.15] transition-transform duration-700 ease-out z-10"
            />
          </div>
          <div className="flex-1 w-full z-10">
            <h2 className="text-sm sm:text-2xl md:text-4xl font-serif font-bold mb-2 sm:mb-6">Transparent Order Tracking</h2>
            <p className="text-gray-400 text-[6px] sm:text-[10px] md:text-base leading-relaxed mb-3 sm:mb-8">
              Membangun kepercayaan pelanggan melalui transparansi penuh. Pelanggan tidak perlu lagi repot menelepon hanya untuk menanyakan status pesanan. Melalui antarmuka visual, mereka dapat memantau setiap tahapan produksi furnitur kesayangan mereka secara mandiri.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="bg-white text-black rounded-full w-3 h-3 sm:w-5 sm:h-5 md:w-8 md:h-8 flex items-center justify-center font-bold text-[6px] sm:text-[10px] md:text-xs shrink-0 mt-0 md:mt-1 shadow-lg">✓</div>
                <div>
                  <h4 className="font-bold text-[8px] sm:text-[10px] md:text-base text-white mb-0.5 sm:mb-1">Live Progress Timeline</h4>
                  <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-400">Menyajikan linimasa visual (mulai dari pemilihan bahan, pemotongan kayu, perakitan, finishing, hingga pengiriman) yang memperlihatkan sejauh mana furnitur sedang dikerjakan.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-white text-black rounded-full w-3 h-3 sm:w-5 sm:h-5 md:w-8 md:h-8 flex items-center justify-center font-bold text-[6px] sm:text-[10px] md:text-xs shrink-0 mt-0 md:mt-1 shadow-lg">✓</div>
                <div>
                  <h4 className="font-bold text-[8px] sm:text-[10px] md:text-base text-white mb-0.5 sm:mb-1">Push Notification Updates</h4>
                  <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-400">Setiap kali tahap produksi berpindah, sistem secara otomatis mengirimkan notifikasi ke perangkat pelanggan, menciptakan rasa aman sekaligus membangun antusiasme.</p>
                </div>
              </li>
            </ul>
          </div>
        </motion.div>
      </section>

      {/* --- ABOUT THE PROJECT --- */}
      <section className="w-full px-8 md:px-16 py-20 max-w-7xl mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
          variants={staggerContainer}
          className="flex flex-row gap-4 sm:gap-8 md:gap-24"
        >
          <motion.div variants={fadeUp} className="w-1/3">
            <h2 className="text-sm sm:text-[6px] sm:text-xs md:text-xl md:text-3xl font-serif font-bold mb-2 sm:mb-8">About the project</h2>
            <div className="flex flex-col gap-6">
              <div className="border-b border-white/10 pb-4">
                <p className="text-[10px] text-gray-500 tracking-widest uppercase mb-1 font-bold">Industry</p>
                <p className="font-medium text-[6px] sm:text-[10px] md:text-sm text-gray-200">Furniture & Logistics</p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="text-[10px] text-gray-500 tracking-widest uppercase mb-1 font-bold">Duration</p>
                <p className="font-medium text-[6px] sm:text-[10px] md:text-sm text-gray-200">4 Month</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 tracking-widest uppercase mb-1 font-bold">Services</p>
                <p className="font-medium text-[6px] sm:text-[10px] md:text-sm text-gray-200">Full Stack Web Development</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={fadeUp} className="w-2/3">
            <p className="text-gray-300 text-[8px] sm:text-sm md:text-2xl font-serif leading-relaxed mb-2 sm:mb-8">
              "Mengubah kecemasan pelanggan menunggu furnitur kustom menjadi pengalaman yang interaktif, transparan, dan memuaskan."
            </p>
            <p className="text-gray-400 text-[6px] sm:text-[10px] md:text-base leading-relaxed mb-2 sm:mb-6">
              Pengembangan Furnitrack berangkat dari permasalahan klasik di industri mebel kustom: kurangnya komunikasi. Pembuatan furnitur memakan waktu berminggu-minggu, membuat pelanggan sering cemas dan terus-menerus menghubungi pengrajin hanya untuk menanyakan progres pesanan mereka. Furnitrack hadir sebagai portal interaktif yang menjembatani rasa penasaran tersebut.
            </p>
            <p className="text-gray-400 text-[6px] sm:text-[10px] md:text-base leading-relaxed">
              Secara arsitektur teknis, aplikasi ini dibangun dengan sistem pembaruan status yang sangat responsif. Basis data dirancang untuk menangani ratusan ID pesanan secara paralel, di mana setiap ID terhubung ke panel pelanggan dan panel admin secara asinkron. Keamanan data juga dijaga ketat agar privasi setiap pelanggan tetap terjamin saat mereka memantau progres pesanan kustom mereka.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* --- SHOWCASE IMAGE 2 --- */}
      <section className="w-full px-8 md:px-16 py-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-16 flex flex-row items-center justify-between gap-4 sm:gap-8 md:gap-12 shadow-2xl group"
        >
          <div className="flex-1 w-full">
            <h2 className="text-sm sm:text-2xl md:text-4xl font-serif font-bold mb-2 sm:mb-6 text-white">Seamless Admin Updates</h2>
            <p className="text-gray-400 text-[6px] sm:text-[10px] md:text-base leading-relaxed mb-3 sm:mb-8">
              Kenyamanan bagi pelanggan berawal dari kemudahan bagi admin bengkel. Furnitrack menyediakan *Dashboard Admin* khusus bagi pengelola atau pengrajin untuk mengunggah pembaruan status pesanan hanya dalam hitungan detik.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className="text-white font-bold mt-1 text-[6px] sm:text-xs md:text-xl leading-none">•</span>
                <div>
                  <h4 className="font-bold text-[8px] sm:text-[10px] md:text-base text-white mb-0.5 sm:mb-1">One-Click Status Update</h4>
                  <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-400">Admin hanya perlu memilih daftar pesanan, lalu menekan tombol persentase tahap produksi selanjutnya. Status langsung tersinkronisasi dan tampil di aplikasi pelanggan saat itu juga.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-white font-bold mt-1 text-[6px] sm:text-xs md:text-xl leading-none">•</span>
                <div>
                  <h4 className="font-bold text-[8px] sm:text-[10px] md:text-base text-white mb-0.5 sm:mb-1">Lampiran Bukti Visual (Photo Progress)</h4>
                  <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-400">Untuk semakin menambah kepercayaan, admin dapat melampirkan foto hasil pengerjaan nyata (misalnya saat kayu selesai dipotong atau diamplas) sebagai bukti otentik progres pembuatan kepada pelanggan.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex-1 w-full relative h-[350px] md:h-[450px]">
            <Image 
              src="/assets/projects/mockup project furnitrack/Pixel-7a.png" 
              alt="Mobile Access Furnitrack"
              fill
              className="object-contain object-bottom scale-110 translate-y-6 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] group-hover:-translate-y-2 transition-transform duration-700 ease-out z-10"
            />
          </div>
        </motion.div>
      </section>

      {/* --- CHALLENGES (PROBLEM & SOLUTION) --- */}
      <section className="w-full px-8 md:px-16 py-24 max-w-6xl mx-auto">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-50px" }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeUp} className="text-xl sm:text-3xl md:text-5xl font-serif font-bold mb-6 sm:mb-16 text-center">Challenges & Solutions</motion.h2>
          
          <div className="grid grid-cols-2 gap-4 sm:gap-8 md:gap-12">
            <motion.div variants={fadeUp} className="bg-white/5 border border-white/10 p-10 rounded-[2rem] backdrop-blur-md">
              <div className="w-4 h-4 sm:w-8 sm:h-8 md:w-12 md:h-12 bg-zinc-800 rounded-full flex items-center justify-center mb-2 sm:mb-6">
                <span className="text-white font-serif italic text-[6px] sm:text-xs md:text-xl">01</span>
              </div>
              <h3 className="text-[8px] sm:text-base md:text-2xl font-bold text-white mb-1 sm:mb-4">The Problem</h3>
              <p className="text-gray-400 text-[6px] sm:text-[10px] md:text-base leading-relaxed">
                Pemilik usaha furnitur kustom sering kali kewalahan melayani pertanyaan *"Barang pesanan saya sudah sampai mana, Pak?"* dari puluhan pelanggan setiap harinya. Pelayanan manual ini tidak hanya menyita waktu produktif para pekerja, tetapi juga menimbulkan kesan kurang profesional. Di sisi lain, pelanggan yang membeli furnitur bernilai jutaan rupiah sering merasa gelisah dan khawatir karena ketiadaan transparansi mengenai sejauh mana barang mereka dikerjakan.
              </p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="bg-gradient-to-br from-zinc-800 to-black border border-gray-700 p-10 rounded-[2rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[40px]"></div>
              <div className="w-4 h-4 sm:w-8 sm:h-8 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center mb-2 sm:mb-6 text-black">
                <span className="font-serif italic text-[6px] sm:text-xs md:text-xl font-bold">02</span>
              </div>
              <h3 className="text-[8px] sm:text-base md:text-2xl font-bold text-white mb-1 sm:mb-4">The Solution</h3>
              <p className="text-gray-400 text-[6px] sm:text-[10px] md:text-base leading-relaxed">
                Furnitrack membalikkan keadaan tersebut dengan memperkenalkan sistem pelacakan mandiri (Self-Service Tracking). Dengan menyediakan antarmuka admin yang sangat sederhana, para pekerja bengkel dapat memperbarui progres dan mengunggah foto hanya dengan beberapa klik singkat. Dampaknya luar biasa: keluhan dan beban layanan pelanggan berkurang drastis, sementara tingkat kepuasan pelanggan melonjak tajam karena mereka merasa dilibatkan dalam proses lahirnya karya furnitur mereka.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* --- NEXT PROJECTS --- */}
      <section className="w-full px-8 md:px-16 py-24 border-t border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-sm sm:text-2xl md:text-4xl font-serif font-bold">Next Projects</h2>
            <Link href="/" className="text-[6px] sm:text-[10px] md:text-sm font-bold tracking-widest uppercase hover:text-white text-gray-500 transition-colors">
              VIEW ALL
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {/* Card Barbershop */}
            <Link href="/project/barbershop" className="group">
              <div className="w-full h-[300px] bg-zinc-900 border border-white/5 rounded-3xl mb-6 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-40 transition-opacity duration-500" style={{ backgroundImage: `url('/assets/images/background_showcase.jpg')` }}></div>
                <Image 
                  src="/assets/projects/barbershop/thumbnail-iphone.png"
                  alt="Barbershop App"
                  fill
                  className="object-contain object-bottom scale-110 translate-y-4 group-hover:scale-[1.15] transition-transform duration-700 z-10"
                />
              </div>
              <h4 className="font-bold text-[10px] sm:text-lg md:text-2xl text-white mb-1 sm:mb-2">Barbershop Reservation</h4>
              <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">App Development</p>
            </Link>

            {/* Card JobGuard */}
            <Link href="/project/jobguard" className="group">
              <div className="w-full h-[300px] bg-zinc-900 border border-white/5 rounded-3xl mb-6 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-40 transition-opacity duration-500" style={{ backgroundImage: `url('/assets/images/background_showcase.jpg')` }}></div>
                <Image 
                  src="/assets/projects/mockup project jobguard/tumbnail 2.png"
                  alt="JobGuard"
                  fill
                  className="object-contain object-bottom scale-110 translate-y-4 group-hover:scale-[1.15] transition-transform duration-700 z-10"
                />
              </div>
              <h4 className="font-bold text-[10px] sm:text-lg md:text-2xl text-white mb-1 sm:mb-2">JobGuard Career Portal</h4>
              <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">App Development</p>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import Navbar from "../../components/Navbar";

export default function DetailProject() {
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
        {/* Glow Background Latar Belakang */}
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
            App Reservation <br /> <span className="text-gray-400">Barbershop.</span>
          </motion.h1>
          
          <motion.p 
            variants={fadeUp}
            className="text-gray-400 max-w-3xl text-[8px] sm:text-xs md:text-lg leading-relaxed mb-6 sm:mb-12"
          >
            Sebuah ekosistem reservasi barbershop mutakhir berbasis aplikasi Android yang dirancang secara khusus untuk mendigitalkan pengalaman pangkas rambut konvensional. Memadukan antarmuka pengguna yang sangat intuitif dengan arsitektur backend yang tangguh, sistem ini menjembatani kesenjangan komunikasi antara pelanggan dan kapster, meminimalisir waktu tunggu yang membosankan, sekaligus memberikan kendali operasional penuh bagi pemilik bisnis secara real-time.
          </motion.p>

          {/* Info Bar (Glassmorphism Pill) */}
          <motion.div 
            variants={fadeUp}
            className="flex flex-row items-center justify-between bg-white/5 border border-white/10 backdrop-blur-xl rounded-xl sm:rounded-[2rem] px-2 sm:px-6 md:px-8 py-2 sm:py-4 md:py-6 shadow-2xl w-full max-w-fit divide-x divide-white/10"
          >
            <div className="flex flex-col gap-1 sm:gap-2 px-2 sm:px-4 md:px-6 shrink-0 justify-center">
              <span className="text-[6px] sm:text-[8px] md:text-xs text-gray-500 uppercase tracking-widest font-bold">Category</span>
              <div className="flex flex-row gap-1 sm:gap-2">
                <span className="bg-white text-black px-1.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[5px] sm:text-[8px] md:text-xs font-bold whitespace-nowrap">App Development</span>
                <span className="bg-white text-black px-1.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[5px] sm:text-[8px] md:text-xs font-bold whitespace-nowrap">UI/UX Design</span>
              </div>
            </div>
            
            <div className="flex flex-col gap-1 sm:gap-2 px-2 sm:px-4 md:px-6 shrink-0 justify-center">
              <span className="text-[6px] sm:text-[8px] md:text-xs text-gray-500 uppercase tracking-widest font-bold">Year</span>
              <span className="text-white text-[6px] sm:text-xs md:text-base font-medium whitespace-nowrap">2025</span>
            </div>
            
            <div className="flex flex-col gap-1 sm:gap-2 px-2 sm:px-4 md:px-6 shrink-0 justify-center">
              <span className="text-[6px] sm:text-[8px] md:text-xs text-gray-500 uppercase tracking-widest font-bold">Location</span>
              <span className="text-white text-[6px] sm:text-xs md:text-base font-medium whitespace-nowrap">Jepara, Indonesia</span>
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
            {/* Latar belakang kustom jika diinginkan */}
            <div className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay rounded-3xl" style={{ backgroundImage: `url('/assets/images/background_showcase.jpg')` }}></div>
            <Image 
              src="/assets/projects/barbershop/thumbnail-iphone.png" 
              alt="Feature Barbershop"
              fill
              className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 ease-out z-10"
            />
          </div>
          <div className="flex-1 w-full z-10">
            <h2 className="text-sm sm:text-2xl md:text-4xl font-serif font-bold mb-2 sm:mb-6">Seamless & Real-Time Booking</h2>
            <p className="text-gray-400 text-[6px] sm:text-[10px] md:text-base leading-relaxed mb-3 sm:mb-8">
              Kami merancang ulang pengalaman memesan jadwal potong rambut dari nol. Dengan menghilangkan ketergantungan pada obrolan manual atau panggilan telepon, aplikasi ini memungkinkan pengguna untuk melihat ketersediaan jadwal setiap kapster, durasi layanan, hingga estimasi harga secara presisi. Algoritma penjadwalan cerdas kami memastikan tidak akan pernah ada bentrok waktu (*double-booking*).
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="bg-white text-black rounded-full w-3 h-3 sm:w-5 sm:h-5 md:w-8 md:h-8 flex items-center justify-center font-bold text-[6px] sm:text-[10px] md:text-xs shrink-0 mt-0 md:mt-1 shadow-lg">✓</div>
                <div>
                  <h4 className="font-bold text-[8px] sm:text-[10px] md:text-base text-white mb-0.5 sm:mb-1">Booking Instan dengan Sinkronisasi Aktif</h4>
                  <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-400">Pilih tanggal, slot waktu, dan spesialis tata rambut secara instan. Sistem kami secara otomatis mengunci slot tersebut dan menyinkronkan data ke seluruh perangkat kasir maupun admin dalam hitungan milidetik.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-white text-black rounded-full w-3 h-3 sm:w-5 sm:h-5 md:w-8 md:h-8 flex items-center justify-center font-bold text-[6px] sm:text-[10px] md:text-xs shrink-0 mt-0 md:mt-1 shadow-lg">✓</div>
                <div>
                  <h4 className="font-bold text-[8px] sm:text-[10px] md:text-base text-white mb-0.5 sm:mb-1">Live Queue & Push Notifications</h4>
                  <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-400">Pelanggan tidak perlu lagi menunggu berjam-jam di lokasi. Mereka dapat memantau posisi antrean secara live dari rumah, dan menerima notifikasi push pengingat 30 menit sebelum giliran mereka tiba.</p>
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
                <p className="font-medium text-[6px] sm:text-[10px] md:text-sm text-gray-200">Reservation Barbershop</p>
              </div>
              <div className="border-b border-white/10 pb-4">
                <p className="text-[10px] text-gray-500 tracking-widest uppercase mb-1 font-bold">Duration</p>
                <p className="font-medium text-[6px] sm:text-[10px] md:text-sm text-gray-200">3 Month</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 tracking-widest uppercase mb-1 font-bold">Services</p>
                <p className="font-medium text-[6px] sm:text-[10px] md:text-sm text-gray-200">Full Stack App Development</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div variants={fadeUp} className="w-2/3">
            <p className="text-gray-300 text-[8px] sm:text-sm md:text-2xl font-serif leading-relaxed mb-2 sm:mb-8">
              "Sebuah visi untuk mentransformasi bisnis pangkas rambut lokal menjadi industri modern berbasis data tanpa menghilangkan sentuhan personal pelayanannya."
            </p>
            <p className="text-gray-400 text-[6px] sm:text-[10px] md:text-base leading-relaxed mb-2 sm:mb-6">
              Pengembangan sistem ini bermula dari observasi mendalam terhadap inefisiensi jam operasional barbershop. Klien sering mengeluhkan masalah antrean yang tidak terprediksi, sementara pihak manajemen kesulitan melacak loyalitas pelanggan dan pendapatan harian. Dengan mengusung konsep Mobile-First, aplikasi ini menghadirkan antarmuka pengguna yang bersih (clean UI), alur interaksi yang sangat intuitif, serta aksesibilitas tinggi untuk segala rentang usia pengguna.
            </p>
            <p className="text-gray-400 text-[6px] sm:text-[10px] md:text-base leading-relaxed">
              Dari sudut pandang arsitektur perangkat lunak, sistem ini dibangun di atas pondasi tumpukan teknologi modern (Modern Tech Stack). Kami mengimplementasikan manajemen state (State Management) yang reaktif di sisi frontend, merancang skema database non-relasional yang dinamis, serta mengamankan alur data menggunakan otentikasi berbasis token JWT. Semua elemen ini dijahit secara khusus untuk memastikan skalabilitas tinggi, memungkinkan aplikasi untuk memproses ratusan reservasi per jam tanpa hambatan.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* --- SHOWCASE IMAGE 2 (ADMIN) --- */}
      <section className="w-full px-8 md:px-16 py-12 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-16 flex flex-row items-center justify-between gap-4 sm:gap-8 md:gap-12 shadow-2xl group"
        >
          <div className="flex-1 w-full">
            <h2 className="text-sm sm:text-2xl md:text-4xl font-serif font-bold mb-2 sm:mb-6 text-white">Empowering the Business Side</h2>
            <p className="text-gray-400 text-[6px] sm:text-[10px] md:text-base leading-relaxed mb-3 sm:mb-8">
              Membangun aplikasi untuk pelanggan hanyalah setengah dari solusi. Jantung utama dari ekosistem ini adalah Dashboard Admin yang kami bangun secara spesifik untuk pemilik dan manajer toko. Sebuah sentral komando (*Command Center*) yang menyajikan analitik harian, manajemen karyawan, hingga rekapitulasi finansial otomatis dalam satu pandangan.
            </p>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <span className="text-white font-bold mt-1 text-[6px] sm:text-xs md:text-xl leading-none">•</span>
                <div>
                  <h4 className="font-bold text-[8px] sm:text-[10px] md:text-base text-white mb-0.5 sm:mb-1">Manajemen Toko Dinamis & Terpusat</h4>
                  <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-400">Atur jam buka-tutup darurat, aktifkan/non-aktifkan ketersediaan kapster yang sedang berhalangan, serta ubah katalog layanan dan harga yang akan langsung tersinkronisasi (Real-time update) ke seluruh aplikasi pelanggan tanpa perlu update dari Play Store.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="text-white font-bold mt-1 text-[6px] sm:text-xs md:text-xl leading-none">•</span>
                <div>
                  <h4 className="font-bold text-[8px] sm:text-[10px] md:text-base text-white mb-0.5 sm:mb-1">Validasi Pembayaran & Insight Laporan</h4>
                  <p className="text-[6px] sm:text-[8px] md:text-sm text-gray-400">Pantau seluruh antrean aktif dan validasi bukti transaksi (Cash, Qris, Transfer) dengan aman. Sistem juga secara otomatis menggenerasi laporan grafik pendapatan mingguan dan melacak metrik retensi pelanggan untuk membantu pengambilan keputusan strategis.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex-1 w-full relative h-[350px] md:h-[450px]">
            <Image 
              src="/assets/projects/barbershop/mockup-layang.png" 
              alt="Admin Barbershop"
              fill
              className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] group-hover:-translate-y-4 transition-transform duration-700 ease-out"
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
                Manajemen barbershop konvensional terjebak dalam lingkaran inefisiensi operasional. Pencatatan pesanan melalui aplikasi pesan singkat (WhatsApp/DM) sangat rentan terhadap miskomunikasi, salah catat jadwal, hingga fenomena "No-Show" (pelanggan tidak datang). Hal ini tidak hanya membuang waktu produktif kapster, tetapi juga menciptakan antrean panjang yang membuat pelanggan lain frustrasi, serta mempersulit pemilik saat harus merekap laporan buku kas di penghujung hari.
              </p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="bg-gradient-to-br from-zinc-800 to-black border border-gray-700 p-10 rounded-[2rem] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[40px]"></div>
              <div className="w-4 h-4 sm:w-8 sm:h-8 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center mb-2 sm:mb-6 text-black">
                <span className="font-serif italic text-[6px] sm:text-xs md:text-xl font-bold">02</span>
              </div>
              <h3 className="text-[8px] sm:text-base md:text-2xl font-bold text-white mb-1 sm:mb-4">The Solution</h3>
              <p className="text-gray-400 text-[6px] sm:text-[10px] md:text-base leading-relaxed">
                Kami merancang pendekatan rekayasa perangkat lunak yang menyeluruh (End-to-End Solution). Dengan infrastruktur cloud database berskala tinggi (NoSQL Database), kami memastikan setiap slot waktu yang dipesan pelanggan segera terkunci secara instan (Lock-mechanism). Sistem Notifikasi Push otomatis bekerja mengingatkan pelanggan, sementara Dasbor Web Admin mengubah pencatatan manual menjadi rekap metrik digital. Hasilnya: produktivitas toko naik sebesar 40% dan tingkat no-show turun drastis.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* --- MORE PROJECTS --- */}
      <section className="w-full px-8 md:px-16 py-24 border-t border-white/5 bg-[#050505]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-sm sm:text-2xl md:text-4xl font-serif font-bold">Next Projects</h2>
            <Link href="/" className="text-[6px] sm:text-[10px] md:text-sm font-bold tracking-widest uppercase hover:text-white text-gray-500 transition-colors">
              VIEW ALL
            </Link>
          </div>
          
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {/* Card Furnitrack */}
            <Link href="/project/furnitrack" className="group">
              <div className="w-full h-[300px] bg-zinc-900 border border-white/5 rounded-3xl mb-6 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-40 transition-opacity duration-500" style={{ backgroundImage: `url('/assets/images/background_showcase.jpg')` }}></div>
                <Image 
                  src="/assets/projects/mockup project furnitrack/Artboard.png"
                  alt="Furnitrack"
                  fill
                  className="object-contain object-bottom scale-110 translate-y-4 group-hover:scale-[1.15] transition-transform duration-700 z-10"
                />
              </div>
              <h4 className="font-bold text-[10px] sm:text-lg md:text-2xl text-white mb-1 sm:mb-2">Furnitrack Management</h4>
              <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Web Development</p>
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
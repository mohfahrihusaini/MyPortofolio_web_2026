"use client";

import { useState, useEffect } from "react";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const [active, setActive] = useState("Home");

  useEffect(() => {
    // Jika path URL mengandung '/project/', set state aktif ke 'Work'
    if (pathname?.includes("/project/")) {
      setActive("Work");
    } else if (pathname === "/") {
      // Untuk hash tracking bisa dilakukan, namun minimal set 'Home' jika buka root
      // Untuk menghindari bentrok saat user klik Service/Contact di root, kita hanya set 
      // jika belum di root. Namun untuk kesederhanaan, jika pathname root, default ke Home
      // atau biarkan user interaction mengatur state.
    }
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Work", href: "/#work" },
    { name: "Service", href: "/#service" },
    { name: "Contact", href: "/#contact" }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between py-4 sm:py-5 px-4 sm:px-8 md:px-16 text-white border-b border-white/10 bg-black/40 backdrop-blur-md">
      {/* Logo / Title */}
      <div className="text-xl font-bold tracking-wider">
        Portofolio
      </div>

      {/* Navigation Links */}
      <ul className="flex items-center gap-1 sm:gap-2 text-[6px] sm:text-[10px] md:text-sm uppercase tracking-widest text-gray-400 bg-black/20 p-0.5 sm:p-1 rounded-full border border-white/5">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link 
              href={link.href} 
              onClick={() => setActive(link.name)}
              className="relative px-2 py-1 sm:px-5 sm:py-2 inline-block rounded-full"
            >
              <span 
                className={`relative z-10 transition-colors duration-300 ${
                  active === link.name ? "text-black font-bold" : "text-gray-400 hover:text-white"
                }`}
              >
                {link.name}
              </span>
              
              {active === link.name && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute inset-0 bg-white rounded-full z-0 shadow-lg"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </Link>
          </li>
        ))}
      </ul>

      {/* Hire Me Button */}
      <div>
        <Link 
          href="https://wa.me/6289635551386?text=Halo%20Fachri,%20saya%20tertarik%20bekerja%20sama%20dengan%20Anda!" 
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-black px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold hover:bg-gray-200 transition-colors"
        >
          Hire Me
        </Link>
      </div>
    </nav>
  );
}
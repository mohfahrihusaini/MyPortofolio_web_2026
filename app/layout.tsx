import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// Mengimpor font Sans-Serif untuk teks biasa
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter" 
});

// Mengimpor font Serif untuk judul agar sesuai desain Figma
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair" 
});

export const metadata: Metadata = {
  title: "Portofolio | Muhammad Fachri Husaini",
  description: "Full Stack Developer & UI/UX Designer based in Jepara.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Class scroll-smooth otomatis membuat navigasi antar section menjadi halus
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-gradient-to-b from-black via-[#0a0a0a] to-[#2a2a2a] text-white min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
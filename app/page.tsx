import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectShowcase from "./components/ProjectShowcase";
import Services from "./components/Services";
import StatsAndReviews from "./components/StatsAndReviews";
import Contact from "./components/Contact"; // <-- Import komponen kontak

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <ProjectShowcase />
      <Services />
      <StatsAndReviews />
      <Contact /> {/* <-- Panggil di sini sebagai penutup halaman */}
    </main>
  );
}
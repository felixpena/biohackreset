import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Product from "@/components/Product";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212]">
      <Navbar />
      <Hero />
      <Benefits />
      <Product />
      <Contact />
      <Footer />
    </main>
  );
}

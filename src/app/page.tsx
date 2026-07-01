"use client";

import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import CircularGalleryDemo from "@/components/CircularGalleryDemo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-primary selection:bg-white selection:text-black">
      {/* Custom Mouse Cursor */}
      <CustomCursor />
      
      {/* Navigation */}
      <Header />
      
      {/* Scroll Sections */}
      <Hero />
      <About />
      <Work />
      <Contact />
      <CircularGalleryDemo />
      
      {/* Footer */}
      <Footer />
    </main>
  );
}

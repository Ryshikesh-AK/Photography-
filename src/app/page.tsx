"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import CircularGalleryDemo from "@/components/CircularGalleryDemo";
import Footer from "@/components/Footer";

export default function Home() {
  const { scrollYProgress } = useScroll();

  // Transition background color smoothly to pitch black after hero section
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.25, 1],
    ["#0d0d0d", "#000000", "#000000"]
  );

  return (
    <motion.main 
      style={{ backgroundColor }}
      className="relative min-h-screen text-primary selection:bg-white selection:text-black transition-colors duration-500"
    >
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
    </motion.main>
  );
}

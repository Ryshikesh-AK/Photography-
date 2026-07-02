"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  const fadeInVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] }
    }
  };

  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="about">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center">
        {/* Left Side: Portrait Image */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-10%" }}
          variants={fadeInVariants}
          className="relative aspect-[4/5] w-full overflow-hidden"
        >
          <img 
            alt="Ashi2 Portrait" 
            className="w-full h-full object-cover grayscale filter contrast-125 hover:scale-105 transition-transform duration-700" 
            src="/Ashi2.jpg"
          />
        </motion.div>

        {/* Right Side: Copy & Info */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: "-10%" }}
          variants={fadeInVariants}
          className="flex flex-col justify-center"
        >
          <span className="font-sans text-xs uppercase tracking-widest text-outline mb-6 block">
            ABOUT THE ARTIST
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-primary mb-8 leading-tight font-medium">
            Ashin Krishna
          </h2>
          <div className="space-y-6 text-on-surface-variant font-sans text-base md:text-lg max-w-xl leading-relaxed">
            <p>
              Capturing the silent dialogues between architecture, human form, and the vast landscapes that define our existence. Monolith Visuals was founded on the principle that every frame should feel like a single breath caught in time.
            </p>
            <p>
              Based in India, working globally. Ashin&apos;s approach merges high-contrast editorial techniques with a profound cinematic sensitivity.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

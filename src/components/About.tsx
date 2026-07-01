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
          viewport={{ once: true, margin: "-10%" }}
          variants={fadeInVariants}
          className="relative aspect-[3/4] w-full overflow-hidden"
        >
          <img 
            alt="Elias Thorne Portrait" 
            className="w-full h-full object-cover grayscale filter contrast-125 hover:scale-105 transition-transform duration-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmXtlz9OHfVq6J29MtskjjcTK-tHtzQh6YK44-sklelxGMkjm3-xkoiBLhI48Z8dnbiEPcViqVJ8wlywKhoVkF8oDTUGEx28AEWTqcgr-mzaKWJ1bqbkBIYOoRL3dRlg0gnoc2yN7-aIzPxhMGw8cTPoayiv3kNBdD-BoT1t0ali_hfi9LpbFOmYoWTuMbeNvd3hoKRPK9lye0ki2ly0IC56KGBauZhx_70yxUynA7Ka8nNWFQ4lQBXq5J0DkTLp0cadPE4w6GHUfz"
          />
        </motion.div>

        {/* Right Side: Copy & Info */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={fadeInVariants}
          className="flex flex-col justify-center"
        >
          <span className="font-sans text-xs uppercase tracking-widest text-outline mb-6 block">
            ABOUT THE ARTIST
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-primary mb-8 leading-tight font-medium">
            Elias Thorne, Visual Storyteller
          </h2>
          <div className="space-y-6 text-on-surface-variant font-sans text-base md:text-lg max-w-xl leading-relaxed">
            <p>
              Capturing the silent dialogues between architecture, human form, and the vast landscapes that define our existence. Ephemeral Studio was founded on the principle that every frame should feel like a single breath caught in time.
            </p>
            <p>
              Based in Berlin, working globally. Elias&apos;s approach merges high-contrast editorial techniques with a profound cinematic sensitivity.
            </p>
          </div>

          <div className="mt-12">
            <span className="font-sans text-xs uppercase tracking-widest text-outline mb-4 block">
              SELECTED CLIENTS
            </span>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 font-display text-xl text-primary opacity-80">
              <li className="hover:opacity-100 transition-opacity">Vogue</li>
              <li className="hover:opacity-100 transition-opacity">Leica</li>
              <li className="hover:opacity-100 transition-opacity">National Geographic</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

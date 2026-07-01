"use client";

import React, { useRef, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const magneticRef = useRef<HTMLDivElement>(null);

  // Motion values for magnetic button
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!magneticRef.current) return;
    const rect = magneticRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate mouse position relative to center of element
    const mouseX = e.clientX - (rect.left + width / 2);
    const mouseY = e.clientY - (rect.top + height / 2);

    // Apply translation with multiplier (30% magnetic pull)
    x.set(mouseX * 0.35);
    y.set(mouseY * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const scrollReveal = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] }
    }
  };

  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop bg-background overflow-hidden" id="contact">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        variants={scrollReveal}
        className="max-w-container-max mx-auto text-center"
      >
        <span className="font-sans text-xs uppercase tracking-widest text-outline mb-12 block">
          COLLABORATE
        </span>
        
        <form 
          ref={formRef}
          onSubmit={(e) => e.preventDefault()}
          className="max-w-4xl mx-auto font-display text-3xl md:text-5xl leading-[1.4] mb-24 text-primary"
        >
          Hello, my name is{" "}
          <input 
            className="bg-transparent border-b border-white/20 px-2 py-1 text-center focus:outline-none focus:border-white transition-colors duration-300 w-full md:w-auto min-w-[200px]" 
            placeholder="your name" 
            type="text"
          />{" "}
          and I&apos;d love to collaborate on a{" "}
          <select 
            className="bg-background border-b border-white/20 px-2 py-1 text-center focus:outline-none focus:border-white transition-colors duration-300 appearance-none cursor-pointer"
          >
            <option>Editorial</option>
            <option>Commercial</option>
            <option>Exhibition</option>
          </select>{" "}
          project.
        </form>

        {/* Magnetic Area */}
        <div 
          ref={magneticRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="inline-block py-10 px-20 magnetic-area"
        >
          <motion.a 
            href="mailto:hello@ephemeral.studio"
            style={{ x: springX, y: springY }}
            className="font-display text-4xl md:text-6xl text-primary uppercase tracking-tighter hover:opacity-70 transition-opacity duration-300 block"
          >
            LET&apos;S TALK
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}

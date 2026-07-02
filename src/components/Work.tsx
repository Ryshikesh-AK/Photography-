"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const works = [
  {
    title: "The Brutalist Echo",
    category: "STRUCTURE / TOKYO / 2024",
    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVxJUu-Bs1eVN3RlpnnhqsWpKth-_X0WZR0H1sLHU9BtISlKDD05y2w1ZJjPDd74npfoBGQT9ZY-7aMCqXYl5Xc6YoWtHUjQP1ry6Yv3G0YudUQ37ATrSZN85fN-fjqlclsh7fFiiEtxwHLdDTvbF2XmVmG-AU70WHmVMSTo3oefyglB1ADjfE6MewNbrVfa7TdLMvrjj04LpeimARHDvnjVZZviwztl9i_-olKRXbHAdYRtn1MjqqYow1uwSrAghxq8hjGQRFZy03",
    gridClass: "col-span-12 md:col-span-8 aspect-[16/9]",
  },
  {
    title: "Monolith V",
    category: "SILENCE / BERLIN / 2023",
    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_KKLi_0siHc-y_O5t1Nm6SylKtaMKf1HsURKLE17Y6azLUn6IwepP6jHpAlb8Rr0WIQOMo0EJINyLLjqOq7spI9RYQF0SeO4pQrx4Zb-HNS9gZ5gsON2WANZEob65fHKmBNIVEttVu2S6nUj62sOu1YPuhWkWTz-l4DWny8UBEDt_z6G-hLeTTzVjW3RP78NJxtwbOSDUf7MDPGy0MfwE2aoR1DyRZt94Dj-sI7dNKvw6sqA7ETJ8WSao4IkPvbS2iAIjoz60ifTJ",
    gridClass: "col-span-12 md:col-span-4 aspect-[3/4] md:mt-24",
  },
  {
    title: "Obsidian Shore",
    category: "COAST / ICELAND / 2022",
    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9Awj412clA9TwZo0Iseb25LfoXEkITUTKQmKkLKkM9n_IwjcC0H9R5_Ck8LGJz0VJN98_-yaUMDMRJlKhDfn59fHZT65foYLQRe5-4OF1jEVRa_zYgz6UdstUMhitA5utDttn6G7XcOwCUTe52f6nfkANLDY9nOqy6Bo4teIJNaAmoz2zkDDQO8Q5aXZkCQPAdmTvx61T8bEDTV0z6GMdcuAlpUkVgInq4tzl6Ds9IlNJwNwOKVl4q0pia-x6HcGciFt3GTWR6Guc",
    gridClass: "col-span-12 md:col-span-5 aspect-[4/5]",
  },
  {
    title: "Light Geometry",
    category: "INTERIOR / MILAN / 2023",
    imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEwPNJKXQ37YCoOf_eW-vZCkq2Mn_tMCAh5P9qDTTHaUeKzhMO_8dKOwgQTih5hG4YifHteDqfw2OpGXrTBlgkQzgwGBUiTad115bMKnyFWCJOsL_q85O1AQrlBsth1ZpbzpLRbiE27RgEyNIUt1y0Ab682X0l4c7UvY3QAP6cBzfxbiK_yQefiiRLhDMNvFTct-y2P1NotqlcYINVqY6wbtITt_UiQLSJu0Xow4YpT5uiYqipvJ3avFiqXcdGMu2qdcOgcsGlJfRO",
    gridClass: "col-span-12 md:col-span-7 aspect-video md:-mt-12",
  },
];

export default function Work() {
  const scrollReveal = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as [number, number, number, number] }
    }
  };

  return (
    <section className="py-section-gap bg-surface-container-lowest" id="work">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="mb-24 flex justify-between items-end">
          <h2 className="font-display text-4xl md:text-5xl font-medium text-primary">
            Featured Works
          </h2>
          <Link 
            className="font-sans text-xs uppercase tracking-widest border-b border-white/20 pb-1 hover:border-white transition-all duration-300" 
            href="/archive"
          >
            VIEW ARCHIVE
          </Link>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-12 gap-gutter">
          {works.map((work, idx) => (
            <motion.div
              key={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, margin: "-10%" }}
              variants={scrollReveal}
              className={`${work.gridClass} group relative overflow-hidden bg-zinc-900 cursor-pointer`}
            >
              {/* Image */}
              <motion.img 
                src={work.imgUrl} 
                alt={work.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-outline">
                  {work.category}
                </span>
                <h3 className="font-display text-2xl mt-2 text-primary">
                  {work.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

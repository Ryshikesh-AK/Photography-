"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ⚠️ FIXED: Now dynamically targeting your single-tense "/image/" directory
const TOTAL_FRAMES = 240; 
const FRAME_PATH = (index: number) => 
  `/image/ezgif-frame-${index.toString().padStart(3, "0")}.png`;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // 1. Track Scroll Progress over a specific scroll distance (e.g., 400vh)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 2. Map the 0 to 1 scroll progress directly to frame indices
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, TOTAL_FRAMES]);

  // 3. Setup typography transformations for text overlays cleanly at the top level

  const text2Opacity = useTransform(scrollYProgress, [0.18, 0.28, 0.48, 0.62], [0, 1, 1, 0]);
  const text2Y = useTransform(scrollYProgress, [0.18, 0.28], [40, 0]);

  const text3Opacity = useTransform(scrollYProgress, [0.70, 0.82, 0.92, 0.96], [0, 1, 1, 0]);

  // 4. Preload all images in memory from the correct "/image/" directory
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i);
      img.onload = () => {
        loadedCount++;
        setLoadingProgress(Math.floor((loadedCount / TOTAL_FRAMES) * 100));
        if (loadedCount === TOTAL_FRAMES) {
          setIsLoading(false);
        }
      };
      // Handle loading failure gracefully if a frame name doesn't match perfectly
      img.onerror = () => {
        console.error(`Failed to load frame asset at path: ${FRAME_PATH(i)}`);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // 5. High-performance canvas drawing loop helper
  const drawImageToCanvas = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || images.length < TOTAL_FRAMES) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[Math.floor(index) - 1];
    if (!img) return;

    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // 6. Handle canvas responsiveness on window resizing
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      const currentProgress = scrollYProgress.get();
      const currentFrame = 1 + currentProgress * (TOTAL_FRAMES - 1);
      drawImageToCanvas(currentFrame);
    };

    window.addEventListener("resize", handleResize);
    handleResize(); 

    return () => window.removeEventListener("resize", handleResize);
  }, [images]);

  // 7. Listener that redraws the canvas instantly as Framer Motion calculates new scroll metrics
  useMotionValueEvent(frameIndex, "change", (latest) => {
    requestAnimationFrame(() => drawImageToCanvas(latest));
  });

  const canvasOpacity = useTransform(scrollYProgress, [0.85, 0.98], [1, 0]);

  // 8. GSAP ScrollTrigger animation for text overlays
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [headlineRef.current, subtitleRef.current],
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          stagger: 0.3,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "25% top",
            scrub: 1,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#0d0d0d]">
      {/* Fixed Full Screen Canvas Background */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <motion.canvas 
          ref={canvasRef} 
          style={{ opacity: canvasOpacity }}
          className="absolute top-0 left-0 w-full h-full object-cover" 
        />
        
        {/* Cinematic Text Overlay 1 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <div>
            <h1 
              ref={headlineRef} 
              className="font-serif text-5xl md:text-8xl text-white tracking-tight uppercase"
            >
              Capturing Space
            </h1>
            <p 
              ref={subtitleRef} 
              className="font-sans text-sm tracking-[0.3em] uppercase text-white/60 mt-4"
            >
              Scroll down to begin the visual journey
            </p>
          </div>
        </div>

        {/* Cinematic Text Overlay 2 */}
        <div className="absolute inset-0 flex items-center justify-center text-center p-4">
          <motion.div style={{ opacity: text2Opacity, y: text2Y }} className="max-w-xl">
            <h2 className="font-serif text-3xl md:text-5xl text-white italic leading-relaxed">
              &quot;Light is the ink, the camera is our pen.&quot;
            </h2>
          </motion.div>
        </div>

        {/* Cinematic Text Overlay 3 */}
        <div className="absolute inset-0 flex items-center justify-start p-12 md:p-24">
          <motion.div style={{ opacity: text3Opacity }}>
            <h3 className="font-serif text-4xl md:text-7xl text-white uppercase tracking-wider">
              The Archive
            </h3>
          </motion.div>
        </div>
      </div>

      {/* Preloader Screen */}
      {isLoading && (
        <div className="fixed inset-0 bg-[#0d0d0d] z-50 flex flex-col items-center justify-center">
          <div className="font-serif text-3xl text-white animate-pulse mb-2">Loading Sequence</div>
          <div className="font-sans text-xs tracking-widest text-white/40">{loadingProgress}%</div>
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DynamicFrameLayout } from "@/components/ui/dynamic-frame-layout";
import CustomCursor from "@/components/CustomCursor";

const demoFrames = [
  {
    id: 1,
    video: "https://static.cdn-luma.com/files/981e483f71aa764b/Company%20Thing%20Exported.mp4",
    defaultPos: { x: 0, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 2,
    video: "https://static.cdn-luma.com/files/58ab7363888153e3/WebGL%20Exported%20(1).mp4",
    defaultPos: { x: 4, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 3,
    video: "https://static.cdn-luma.com/files/58ab7363888153e3/Jitter%20Exported%20Poster.mp4",
    defaultPos: { x: 8, y: 0, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 4,
    video: "https://static.cdn-luma.com/files/58ab7363888153e3/Exported%20Web%20Video.mp4",
    defaultPos: { x: 0, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 5,
    video: "https://static.cdn-luma.com/files/58ab7363888153e3/Logo%20Exported.mp4",
    defaultPos: { x: 4, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 6,
    video: "https://static.cdn-luma.com/files/58ab7363888153e3/Animation%20Exported%20(4).mp4",
    defaultPos: { x: 8, y: 4, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 7,
    video: "https://static.cdn-luma.com/files/58ab7363888153e3/Illustration%20Exported%20(1).mp4",
    defaultPos: { x: 0, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 8,
    video: "https://static.cdn-luma.com/files/58ab7363888153e3/Art%20Direction%20Exported.mp4",
    defaultPos: { x: 4, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
  {
    id: 9,
    video: "https://static.cdn-luma.com/files/58ab7363888153e3/Product%20Video.mp4",
    defaultPos: { x: 8, y: 8, w: 4, h: 4 },
    mediaSize: 1,
    isHovered: false,
  },
];

export default function ArchivePage() {
  return (
    <div className="min-h-screen w-screen bg-background text-primary flex flex-col p-6 md:p-12 overflow-x-hidden selection:bg-white selection:text-black">
      {/* Custom Mouse Cursor */}
      <CustomCursor />
      
      {/* Header Area */}
      <header className="max-w-container-max w-full mx-auto flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <Link 
            href="/"
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 hover:text-white transition-colors duration-300 mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            BACK TO PORTFOLIO
          </Link>
          <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight uppercase">
            Collection Archive
          </h1>
          <p className="text-white/60 text-sm mt-2 font-sans max-w-md">
            A comprehensive look at motion designs, 3D WebGL interactions, and captured stories.
          </p>
        </div>
        <div className="hidden md:block text-right">
          <span className="font-sans text-xs text-white/40 block">TOTAL ARCHIVES</span>
          <span className="font-display text-4xl font-light">{demoFrames.length}</span>
        </div>
      </header>

      {/* Main Grid Layout Container */}
      <main className="flex-1 w-full max-w-container-max mx-auto aspect-square md:aspect-[16/10] min-h-[60vh] max-h-[85vh] relative">
        <DynamicFrameLayout 
          frames={demoFrames} 
          className="w-full h-full" 
          hoverSize={6.2}
          gapSize={12}
        />
      </main>
    </div>
  );
}

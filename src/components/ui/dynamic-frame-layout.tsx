"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface FramePosition {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface Frame {
  id: number;
  video: string;
  defaultPos: FramePosition;
  mediaSize?: number;
  isHovered?: boolean;
}

interface DynamicFrameLayoutProps {
  frames: Frame[];
  className?: string;
  hoverSize?: number;
  gapSize?: number;
}

export function DynamicFrameLayout({
  frames,
  className = "",
  hoverSize = 6,
  gapSize = 4
}: DynamicFrameLayoutProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  // Find the hovered frame
  const hoveredFrame = frames.find(f => f.id === hoveredId);

  // Column and row size calculations
  let colWidths = [4, 4, 4];
  let rowHeights = [4, 4, 4];

  if (hoveredFrame) {
    const hoveredCol = Math.round(hoveredFrame.defaultPos.x / 4);
    const hoveredRow = Math.round(hoveredFrame.defaultPos.y / 4);

    // Calculate scale factor for remaining space
    // Total default grid width/height is 12. Hovered cell default width/height is 4.
    // Sum of default sizes of other cells is 8.
    const scaleFactor = (12 - hoverSize) / 8;

    colWidths = colWidths.map((w, idx) => (idx === hoveredCol ? hoverSize : w * scaleFactor));
    rowHeights = rowHeights.map((h, idx) => (idx === hoveredRow ? hoverSize : h * scaleFactor));
  }

  // Calculate coordinates based on widths/heights
  const colPositions = [
    0,
    colWidths[0],
    colWidths[0] + colWidths[1]
  ];

  const rowPositions = [
    0,
    rowHeights[0],
    rowHeights[0] + rowHeights[1]
  ];

  return (
    <div className={`relative ${className}`}>
      <div className="relative w-full h-full">
        {frames.map((frame) => {
          const col = Math.round(frame.defaultPos.x / 4);
          const row = Math.round(frame.defaultPos.y / 4);

          const x = colPositions[col];
          const y = rowPositions[row];
          const w = colWidths[col];
          const h = rowHeights[row];

          return (
            <motion.div
              key={frame.id}
              layout
              onMouseEnter={() => setHoveredId(frame.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                position: 'absolute',
                left: `calc(${(x / 12) * 100}% + ${gapSize / 2}px)`,
                top: `calc(${(y / 12) * 100}% + ${gapSize / 2}px)`,
                width: `calc(${(w / 12) * 100}% - ${gapSize}px)`,
                height: `calc(${(h / 12) * 100}% - ${gapSize}px)`,
              }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 24
              }}
              className="overflow-hidden rounded-xl bg-zinc-950 border border-white/5 cursor-pointer shadow-2xl group"
            >
              {/* Media Container */}
              <div className="relative w-full h-full overflow-hidden">
                <video
                  src={frame.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                
                {/* Light overlay for UI styling */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300 pointer-events-none" />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

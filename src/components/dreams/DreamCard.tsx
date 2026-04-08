'use client';

import { motion } from 'framer-motion';
import type { DreamEntry } from '@/lib/types';
import { TRANSITIONS } from '@/lib/motion';

interface DreamCardProps {
  dream: DreamEntry;
  onDragEnd: (id: string, x: number, y: number) => void;
  onClick: (dream: DreamEntry) => void;
}

export function DreamCard({ dream, onDragEnd, onClick }: DreamCardProps) {
  return (
    <motion.div
      className="absolute cursor-grab active:cursor-grabbing"
      style={{
        left: dream.xPosition,
        top: dream.yPosition,
        zIndex: dream.zIndex,
      }}
      drag
      dragMomentum
      dragElastic={0.1}
      onDragEnd={(_, info) => {
        onDragEnd(
          dream.id,
          dream.xPosition + info.offset.x,
          dream.yPosition + info.offset.y,
        );
      }}
      initial={{ opacity: 0, scale: 0.8, filter: 'blur(8px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      transition={TRANSITIONS.panel}
      whileHover={{
        scale: 1.05,
        boxShadow: `0 0 30px ${dream.colorTag}20`,
      }}
    >
      <div
        className="w-48 p-4 rounded-[16px] bg-obsidian border border-midnight backdrop-blur-sm"
        style={{
          borderColor: `${dream.colorTag}30`,
          boxShadow: `0 0 20px ${dream.colorTag}08`,
        }}
        onClick={() => onClick(dream)}
        onKeyDown={(e) => { if (e.key === 'Enter') onClick(dream); }}
        role="button"
        tabIndex={0}
      >
        <div
          className="w-2 h-2 rounded-full mb-3"
          style={{ backgroundColor: dream.colorTag }}
        />
        <p className="text-sm text-silver-mist font-body leading-relaxed mb-1">
          {dream.title}
        </p>
        <p className="text-xs text-champagne/40 line-clamp-2">
          {dream.body}
        </p>
      </div>
    </motion.div>
  );
}

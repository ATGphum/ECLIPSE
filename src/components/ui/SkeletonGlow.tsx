'use client';

interface SkeletonGlowProps {
  className?: string;
  width?: string;
  height?: string;
}

export function SkeletonGlow({ className = '', width, height }: SkeletonGlowProps) {
  return (
    <div
      className={`
        bg-midnight rounded-[12px] animate-glow-pulse
        ${className}
      `}
      style={{ width, height }}
      role="status"
      aria-label="Loading"
    />
  );
}

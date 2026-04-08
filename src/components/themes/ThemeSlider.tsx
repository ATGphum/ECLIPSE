'use client';

interface ThemeSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function ThemeSlider({ label, value, onChange, min = 0, max = 100 }: ThemeSliderProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-champagne/60 tracking-wide uppercase">{label}</span>
        <span className="text-xs text-champagne/40 font-mono">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1 bg-midnight rounded-full appearance-none cursor-pointer accent-aurora
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-4
          [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-aurora
          [&::-webkit-slider-thumb]:shadow-[0_0_12px_rgba(125,211,192,0.3)]
          [&::-webkit-slider-thumb]:cursor-pointer
        "
      />
    </div>
  );
}

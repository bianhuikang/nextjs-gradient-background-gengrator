'use client';

import React from 'react';
import { HSL, hslToHex, hexToHsl } from '@/lib/colorUtils';
import { cn } from '@/lib/utils';

interface LightnessSliderProps {
  color: string;
  onChange: (color: string) => void;
  className?: string;
}

export function LightnessSlider({ color, onChange, className }: LightnessSliderProps) {
  const hsl = hexToHsl(color);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLightness = parseInt(e.target.value);
    const newHsl: HSL = { ...hsl, l: newLightness };
    onChange(hslToHex(newHsl));
  };

  // 生成亮度渐变背景
  const gradientStyle = {
    background: `linear-gradient(to right, 
      hsl(${hsl.h}, ${hsl.s}%, 0%), 
      hsl(${hsl.h}, ${hsl.s}%, 50%), 
      hsl(${hsl.h}, ${hsl.s}%, 100%))`
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>暗</span>
        <span>亮度: {hsl.l}%</span>
        <span>亮</span>
      </div>
      <div className="relative h-6 rounded-full overflow-hidden" style={gradientStyle}>
        <input
          type="range"
          min="0"
          max="100"
          value={hsl.l}
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        {/* 滑块指示器 */}
        <div
          className="absolute top-1/2 w-4 h-4 bg-white border-2 border-gray-300 rounded-full shadow-md pointer-events-none transform -translate-y-1/2 -translate-x-1/2"
          style={{ left: `${hsl.l}%` }}
        />
      </div>
    </div>
  );
}

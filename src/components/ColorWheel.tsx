'use client';

import { useState, useRef, useEffect } from 'react';
import { hexToHsl, hslToHex, HarmonyType } from '@/lib/utils';

interface ColorWheelProps {
  color1: string;
  color2: string;
  onChange: (color1: string, color2: string) => void;
  mode: 'free' | 'recommended';
  harmonyType?: HarmonyType;
}

export function ColorWheel({ 
  color1, 
  color2, 
  onChange, 
  mode, 
  harmonyType = 'complementary' 
}: ColorWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dragging, setDragging] = useState<'color1' | 'color2' | null>(null);
  const [cursorPos1, setCursorPos1] = useState({ x: 0, y: 0 });
  const [cursorPos2, setCursorPos2] = useState({ x: 0, y: 0 });

  const size = 280;
  const center = size / 2;
  const radius = size / 2 - 20;

  const hslToCoords = (h: number, s: number, l: number) => {
    const angle = (h - 90) * Math.PI / 180;
    const r = (s / 100) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle)
    };
  };

  const coordsToHsl = (x: number, y: number) => {
    const dx = x - center;
    const dy = y - center;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const s = Math.min(100, (distance / radius) * 100);
    
    let h = Math.atan2(dy, dx) * 180 / Math.PI + 90;
    if (h < 0) h += 360;
    
    return { h, s, l: 50 };
  };

  const drawWheel = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, size, size);

    for (let angle = 0; angle < 360; angle++) {
      const startAngle = (angle - 90) * Math.PI / 180;
      const endAngle = (angle + 1 - 90) * Math.PI / 180;

      const gradient = ctx.createRadialGradient(center, center, 0, center, center, radius);
      gradient.addColorStop(0, hslToHex({ h: angle, s: 0, l: 100 }));
      gradient.addColorStop(1, hslToHex({ h: angle, s: 100, l: 50 }));

      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(center, center, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  const drawCursor = (x: number, y: number, color: string, isActive: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.arc(x, y, isActive ? 14 : 12, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.strokeStyle = isActive ? '#3b82f6' : '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.stroke();
  };

  const updatePosition = () => {
    const hsl1 = hexToHsl(color1);
    const hsl2 = hexToHsl(color2);
    setCursorPos1(hslToCoords(hsl1.h, hsl1.s, hsl1.l));
    setCursorPos2(hslToCoords(hsl2.h, hsl2.s, hsl2.l));
  };

  useEffect(() => {
    drawWheel();
    updatePosition();
  }, []);

  useEffect(() => {
    drawWheel();
    drawCursor(cursorPos1.x, cursorPos1.y, color1, dragging === 'color1');
    drawCursor(cursorPos2.x, cursorPos2.y, color2, dragging === 'color2');
  }, [cursorPos1, cursorPos2, color1, color2, dragging]);

  const getMousePosition = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  const getDistance = (x1: number, y1: number, x2: number, y2: number) => {
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
  };

  const handleInteraction = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const pos = getMousePosition(e);
    
    const dist1 = getDistance(pos.x, pos.y, cursorPos1.x, cursorPos1.y);
    const dist2 = getDistance(pos.x, pos.y, cursorPos2.x, cursorPos2.y);
    
    if (dist1 < 20) {
      return 'color1';
    } else if (dist2 < 20) {
      return 'color2';
    }
    
    return null;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const target = handleInteraction(e);
    if (target) {
      setDragging(target);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const target = handleInteraction(e);
    if (target) {
      setDragging(target);
    }
  };

  const handleMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!dragging) return;

    const pos = getMousePosition(e);
    
    const dx = pos.x - center;
    const dy = pos.y - center;
    const distance = Math.sqrt(dx * dx + dy * dy);
    let newX = pos.x;
    let newY = pos.y;
    
    if (distance > radius) {
      const angle = Math.atan2(dy, dx);
      newX = center + radius * Math.cos(angle);
      newY = center + radius * Math.sin(angle);
    }

    const hsl = coordsToHsl(newX, newY);
    const newColor = hslToHex(hsl);

    if (dragging === 'color1') {
      setCursorPos1({ x: newX, y: newY });
      if (mode === 'recommended') {
        const { getColorRecommendations } = require('@/lib/utils');
        const recommended = getColorRecommendations(newColor, harmonyType);
        onChange(newColor, recommended[0]);
      } else {
        onChange(newColor, color2);
      }
    } else if (dragging === 'color2') {
      setCursorPos2({ x: newX, y: newY });
      onChange(color1, newColor);
    }
  };

  const handleMouseUp = () => {
    setDragging(null);
  };

  const handleTouchEnd = () => {
    setDragging(null);
  };

  useEffect(() => {
    if (mode === 'recommended') {
      const { getColorRecommendations } = require('@/lib/utils');
      const recommended = getColorRecommendations(color1, harmonyType);
      if (recommended[0] !== color2) {
        onChange(color1, recommended[0]);
      }
    }
    updatePosition();
  }, [mode, harmonyType, color1]);

  return (
    <div className="flex flex-col items-center gap-4">
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleMove}
        onTouchEnd={handleTouchEnd}
        className="cursor-pointer touch-none"
      />
      <div className="flex gap-6">
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-xl border-2 border-white shadow-md" 
            style={{ backgroundColor: color1 }}
          />
          <span className="text-base font-mono text-muted-foreground">{color1.toUpperCase()}</span>
        </div>
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-xl border-2 border-white shadow-md" 
            style={{ backgroundColor: color2 }}
          />
          <span className="text-base font-mono text-muted-foreground">{color2.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}

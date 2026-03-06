'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { HSL, hexToHsl, hslToHex, getColorFromWheelPosition } from '@/lib/colorUtils';
import { cn } from '@/lib/utils';

interface ColorWheelProps {
  size?: number;
  color: string;
  onChange: (color: string) => void;
  className?: string;
}

export function ColorWheel({ size = 200, color, onChange, className }: ColorWheelProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [hsl, setHsl] = useState<HSL>({ h: 0, s: 100, l: 50 });

  // 初始化颜色
  useEffect(() => {
    setHsl(hexToHsl(color));
  }, [color]);

  // 绘制色轮
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size / 2 - 8;

    // 清空画布
    ctx.clearRect(0, 0, size, size);

    // 绘制色轮
    for (let angle = 0; angle < 360; angle++) {
      const startAngle = (angle - 90) * (Math.PI / 180);
      const endAngle = (angle - 89) * (Math.PI / 180);

      for (let r = 0; r <= radius; r++) {
        const saturation = (r / radius) * 100;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, r, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = `hsl(${angle}, ${saturation}%, ${hsl.l}%)`;
        ctx.fill();
      }
    }

    // 绘制中心白色圆（低饱和度区域）
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
    gradient.addColorStop(0, `hsl(${hsl.h}, 0%, ${hsl.l}%)`);
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();

  }, [size, hsl.l, hsl.h]);

  // 计算选择器位置
  const getSelectorPosition = useCallback(() => {
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size / 2 - 8;
    const distance = (hsl.s / 100) * radius;
    const angle = (hsl.h - 90) * (Math.PI / 180);
    
    return {
      x: centerX + distance * Math.cos(angle),
      y: centerY + distance * Math.sin(angle)
    };
  }, [hsl.h, hsl.s, size]);

  // 处理鼠标/触摸事件
  const handleInteraction = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size / 2 - 8;

    const newHsl = getColorFromWheelPosition(x, y, centerX, centerY, radius, hsl.l);
    setHsl(newHsl);
    onChange(hslToHex(newHsl));
  }, [size, hsl.l, onChange]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    handleInteraction(e.clientX, e.clientY);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      handleInteraction(e.clientX, e.clientY);
    }
  }, [isDragging, handleInteraction]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    const touch = e.touches[0];
    handleInteraction(touch.clientX, touch.clientY);
  };

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (isDragging) {
      e.preventDefault();
      const touch = e.touches[0];
      handleInteraction(touch.clientX, touch.clientY);
    }
  }, [isDragging, handleInteraction]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', handleTouchEnd);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
        window.removeEventListener('touchmove', handleTouchMove);
        window.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  const selectorPos = getSelectorPosition();

  return (
    <div className={cn("relative inline-block", className)}>
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        className="rounded-full cursor-crosshair touch-none"
        style={{ 
          boxShadow: '0 4px 20px rgba(0,0,0,0.15), inset 0 2px 4px rgba(255,255,255,0.3)'
        }}
      />
      {/* 选择器指示器 */}
      <div
        className="absolute w-4 h-4 border-2 border-white rounded-full shadow-md pointer-events-none transform -translate-x-1/2 -translate-y-1/2 transition-transform"
        style={{
          left: selectorPos.x,
          top: selectorPos.y,
          backgroundColor: color,
          boxShadow: '0 0 0 2px rgba(0,0,0,0.2), 0 2px 8px rgba(0,0,0,0.3)'
        }}
      />
    </div>
  );
}

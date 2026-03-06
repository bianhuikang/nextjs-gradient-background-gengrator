import { useState, useCallback, useRef, useEffect } from 'react';
import { generateRandomSVG } from '@/lib/services/gradientGenerator';
import { colorToParam } from '@/lib/utils';

export function useGradientGenerator() {
  const [colors, setColors] = useState<string[]>(['#5135FF', '#FF5828', '#F69CFF', '#FFA50F']);
  const [width, setWidth] = useState(600);
  const [height, setHeight] = useState(400);
  const [svgContent, setSvgContent] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const lastColorsRef = useRef<string[]>(colors);
  const lastWidthRef = useRef<number>(width);
  const lastHeightRef = useRef<number>(height);

  const generateGradient = useCallback(async () => {
    setIsGenerating(true);
    try {
      const params = new URLSearchParams();
      colors.forEach(color => params.append('colors', colorToParam(color)));
      params.append('width', width.toString());
      params.append('height', height.toString());
      const response = await fetch(`/api?${params.toString()}`);
      const svg = await response.text();
      setSvgContent(svg);
      lastColorsRef.current = colors;
      lastWidthRef.current = width;
      lastHeightRef.current = height;
    } catch (error) {
      console.error('Error generating gradient:', error);
    } finally {
      setIsGenerating(false);
    }
  }, [colors, width, height]);

  const debouncedGenerateGradient = useCallback(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    
    const hasChanged = 
      JSON.stringify(colors) !== JSON.stringify(lastColorsRef.current) ||
      width !== lastWidthRef.current ||
      height !== lastHeightRef.current;
    
    if (hasChanged) {
      debounceTimerRef.current = setTimeout(() => {
        generateGradient();
      }, 150);
    }
  }, [colors, width, height, generateGradient]);

  useEffect(() => {
    debouncedGenerateGradient();
    
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [debouncedGenerateGradient]);

  const downloadGradient = useCallback(() => {
    if (!svgContent) return;
    
    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gradient-${Date.now()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [svgContent]);

  return {
    colors,
    setColors,
    width,
    setWidth,
    height,
    setHeight,
    svgContent,
    isGenerating,
    generateGradient,
    downloadGradient
  };
}
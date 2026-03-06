'use client';

import { useState, useMemo } from 'react';
import { ColorWheel } from './ColorWheel';
import { HarmonyType, getColorRecommendations } from '@/lib/utils';
import { Palette, Sparkles, Layers } from 'lucide-react';

interface ColorSelectorProps {
  colors: string[];
  onChange: (colors: string[]) => void;
}

export function ColorSelector({ colors, onChange }: ColorSelectorProps) {
  const [mode, setMode] = useState<'free' | 'recommended'>('free');
  const [harmonyType, setHarmonyType] = useState<HarmonyType>('complementary');
  const [primaryColor, setPrimaryColor] = useState(colors[0] || '#5135FF');
  const [secondaryColor, setSecondaryColor] = useState(colors[1] || '#FF5828');

  const harmonyOptions: { value: HarmonyType; label: string; description: string }[] = [
    { value: 'complementary', label: '互补色', description: '色轮上相对的颜色' },
    { value: 'analogous', label: '类似色', description: '色轮上相邻的颜色' },
    { value: 'triadic', label: '三元色', description: '色轮上均匀分布的三种颜色' },
    { value: 'tetradic', label: '四元色', description: '色轮上均匀分布的四种颜色' },
    { value: 'monochromatic', label: '单色', description: '相同色调的不同明暗' }
  ];

  const getPreviewColors = (harmony: HarmonyType) => {
    const recs = getColorRecommendations(primaryColor, harmony);
    return [primaryColor, ...recs].slice(0, 4);
  };

  const handleColorChange = (color1: string, color2: string) => {
    setPrimaryColor(color1);
    setSecondaryColor(color2);
    onChange([color1, color2, ...colors.slice(2)]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-2 border-b border-border">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-primary" />
          <h2 className="font-display font-semibold text-lg">色彩选择</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => setMode('free')}
          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
            mode === 'free' 
              ? 'border-primary bg-primary/5' 
              : 'border-border hover:border-primary/50'
          }`}
        >
          <Layers className={`w-5 h-5 ${mode === 'free' ? 'text-primary' : 'text-muted-foreground'}`} />
          <span className={`text-sm font-medium ${mode === 'free' ? 'text-primary' : 'text-muted-foreground'}`}>
            自由模式
          </span>
        </button>
        <button
          onClick={() => setMode('recommended')}
          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
            mode === 'recommended' 
              ? 'border-primary bg-primary/5' 
              : 'border-border hover:border-primary/50'
          }`}
        >
          <Sparkles className={`w-5 h-5 ${mode === 'recommended' ? 'text-primary' : 'text-muted-foreground'}`} />
          <span className={`text-sm font-medium ${mode === 'recommended' ? 'text-primary' : 'text-muted-foreground'}`}>
            推荐模式
          </span>
        </button>
      </div>

      {mode === 'recommended' && (
        <div className="space-y-3">
          <label className="text-sm font-medium text-muted-foreground">色彩调和算法</label>
          <div className="grid grid-cols-1 gap-2">
            {harmonyOptions.map((option) => {
              const previewColors = getPreviewColors(option.value);
              return (
                <button
                  key={option.value}
                  onClick={() => setHarmonyType(option.value)}
                  className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all text-left ${
                    harmonyType === option.value
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      {previewColors.map((color, index) => (
                        <div
                          key={index}
                          className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <div>
                      <span className={`text-sm font-medium ${
                        harmonyType === option.value ? 'text-primary' : 'text-foreground'
                      }`}>
                        {option.label}
                      </span>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {option.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex justify-center py-4">
        <ColorWheel
          color1={primaryColor}
          color2={secondaryColor}
          onChange={handleColorChange}
          mode={mode}
          harmonyType={harmonyType}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">主色</label>
          <div className="flex gap-2">
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => handleColorChange(e.target.value, secondaryColor)}
              className="w-12 h-10 p-1 rounded-lg cursor-pointer border-2 border-border"
            />
            <input
              type="text"
              value={primaryColor.toUpperCase()}
              onChange={(e) => handleColorChange(e.target.value, secondaryColor)}
              className="flex-1 px-3 py-2 rounded-lg border border-border font-mono text-sm"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">
            {mode === 'recommended' ? '推荐色' : '副色'}
          </label>
          <div className="flex gap-2">
            <input
              type="color"
              value={secondaryColor}
              onChange={(e) => handleColorChange(primaryColor, e.target.value)}
              className={`w-12 h-10 p-1 rounded-lg cursor-pointer border-2 ${
                mode === 'recommended' ? 'border-muted-foreground/30 cursor-not-allowed' : 'border-border'
              }`}
              disabled={mode === 'recommended'}
            />
            <input
              type="text"
              value={secondaryColor.toUpperCase()}
              onChange={(e) => handleColorChange(primaryColor, e.target.value)}
              className={`flex-1 px-3 py-2 rounded-lg border font-mono text-sm ${
                mode === 'recommended' ? 'border-muted-foreground/30 bg-muted/30 cursor-not-allowed' : 'border-border'
              }`}
              disabled={mode === 'recommended'}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

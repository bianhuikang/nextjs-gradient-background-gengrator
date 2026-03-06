'use client';

import React, { useState, useCallback } from 'react';
import { ColorWheel } from './ColorWheel';
import { LightnessSlider } from './LightnessSlider';
import { Button } from '@/components/ui/button';
import { 
  generateHarmonyColors, 
  smartRecommendColors, 
  harmonyTypeDescriptions,
  HarmonyType,
  hslToHex
} from '@/lib/colorUtils';
import { 
  Sparkles, 
  Palette, 
  Shuffle, 
  Check,
  Trash2,
  Plus
} from 'lucide-react';
import { cn } from '@/lib/utils';

type SelectionMode = 'free' | 'recommend';

interface ColorPickerProps {
  colors: string[];
  onColorsChange: (colors: string[]) => void;
  maxColors?: number;
  className?: string;
}

export function ColorPicker({ 
  colors, 
  onColorsChange, 
  maxColors = 8,
  className 
}: ColorPickerProps) {
  const [mode, setMode] = useState<SelectionMode>('free');
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [recommendType, setRecommendType] = useState<HarmonyType>('complementary');

  const currentColor = colors[selectedColorIndex] || '#FF5828';

  // 处理颜色变化
  const handleColorChange = useCallback((newColor: string) => {
    const newColors = [...colors];
    newColors[selectedColorIndex] = newColor;
    onColorsChange(newColors);
  }, [colors, selectedColorIndex, onColorsChange]);

  // 添加新颜色
  const addColor = useCallback(() => {
    if (colors.length < maxColors) {
      onColorsChange([...colors, '#5135FF']);
      setSelectedColorIndex(colors.length);
    }
  }, [colors, maxColors, onColorsChange]);

  // 删除颜色
  const removeColor = useCallback((index: number) => {
    if (colors.length > 1) {
      const newColors = colors.filter((_, i) => i !== index);
      onColorsChange(newColors);
      if (selectedColorIndex >= index && selectedColorIndex > 0) {
        setSelectedColorIndex(selectedColorIndex - 1);
      }
    }
  }, [colors, selectedColorIndex, onColorsChange]);

  // 应用推荐配色
  const applyRecommendation = useCallback((type: HarmonyType) => {
    const baseColor = colors[0] || '#FF5828';
    const recommendedColors = generateHarmonyColors(baseColor, type);
    onColorsChange(recommendedColors.slice(0, maxColors));
    setRecommendType(type);
  }, [colors, maxColors, onColorsChange]);

  // 智能推荐
  const applySmartRecommendation = useCallback(() => {
    const baseColor = colors[0] || '#FF5828';
    const result = smartRecommendColors(baseColor);
    onColorsChange(result.colors.slice(0, maxColors));
    setRecommendType(result.type);
  }, [colors, maxColors, onColorsChange]);

  // 随机颜色
  const randomizeColor = useCallback(() => {
    const randomHue = Math.floor(Math.random() * 360);
    const randomSat = Math.floor(Math.random() * 50) + 50;
    const randomLight = Math.floor(Math.random() * 40) + 30;
    const newColor = hslToHex({ h: randomHue, s: randomSat, l: randomLight });
    handleColorChange(newColor);
  }, [handleColorChange]);

  // 所有和谐类型
  const harmonyTypes: HarmonyType[] = [
    'complementary',
    'analogous', 
    'triadic',
    'splitComplementary',
    'square',
    'monochromatic'
  ];

  return (
    <div className={cn("space-y-6", className)}>
      {/* 模式切换 */}
      <div className="flex gap-2 p-1 bg-muted rounded-lg">
        <button
          onClick={() => setMode('free')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-all",
            mode === 'free' 
              ? "bg-card text-foreground shadow-sm" 
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Palette className="w-4 h-4" />
          自由选择
        </button>
        <button
          onClick={() => setMode('recommend')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-all",
            mode === 'recommend' 
              ? "bg-card text-foreground shadow-sm" 
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Sparkles className="w-4 h-4" />
          推荐选择
        </button>
      </div>

      {/* 颜色列表 */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">
            已选颜色 ({colors.length}/{maxColors})
          </span>
          {mode === 'free' && colors.length < maxColors && (
            <Button
              variant="ghost"
              size="sm"
              onClick={addColor}
              className="h-8 text-xs"
            >
              <Plus className="w-3 h-3 mr-1" />
              添加
            </Button>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2">
          {colors.map((color, index) => (
            <div
              key={index}
              className={cn(
                "group relative w-10 h-10 rounded-xl cursor-pointer transition-all",
                "border-2 hover:scale-110 shadow-sm",
                selectedColorIndex === index 
                  ? "border-primary shadow-md scale-110 ring-2 ring-primary/20" 
                  : "border-border/50 hover:border-primary/50 hover:shadow-md"
              )}
              style={{ backgroundColor: color }}
              onClick={() => setSelectedColorIndex(index)}
            >
              {mode === 'free' && colors.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeColor(index);
                  }}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center shadow-sm hover:scale-110"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              )}
              {selectedColorIndex === index && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Check className="w-4 h-4 text-white drop-shadow-lg" strokeWidth={3} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 自由选择模式 */}
      {mode === 'free' && (
        <div className="space-y-4">
          <div className="flex items-center justify-center py-4">
            <ColorWheel
              size={220}
              color={currentColor}
              onChange={handleColorChange}
            />
          </div>
          
          <LightnessSlider
            color={currentColor}
            onChange={handleColorChange}
          />

          <div className="flex items-center gap-3 pt-2">
            <div 
              className="w-12 h-12 rounded-xl border-2 border-border shadow-sm"
              style={{ backgroundColor: currentColor }}
            />
            <input
              type="text"
              value={currentColor.toUpperCase()}
              onChange={(e) => {
                const value = e.target.value;
                if (/^#[0-9A-Fa-f]{0,6}$/.test(value)) {
                  handleColorChange(value);
                }
              }}
              className="flex-1 px-3 py-2 bg-muted rounded-lg font-mono text-sm uppercase"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={randomizeColor}
              className="shrink-0"
            >
              <Shuffle className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* 推荐选择模式 */}
      {mode === 'recommend' && (
        <div className="space-y-4">
          {/* 基础颜色选择 */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              选择基础颜色
            </label>
            <div className="flex items-center gap-3">
              <ColorWheel
                size={120}
                color={colors[0] || '#FF5828'}
                onChange={(newColor) => {
                  const newColors = [...colors];
                  newColors[0] = newColor;
                  onColorsChange(newColors);
                }}
              />
              <div className="flex-1 space-y-2">
                <div 
                  className="w-full h-10 rounded-lg border-2 border-border"
                  style={{ backgroundColor: colors[0] || '#FF5828' }}
                />
                <Button
                  onClick={applySmartRecommendation}
                  className="w-full"
                  size="sm"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  智能推荐
                </Button>
              </div>
            </div>
          </div>

          {/* 配色方案选择 */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">
              配色方案
            </label>
            <div className="grid grid-cols-2 gap-2">
              {harmonyTypes.map((type) => {
                const desc = harmonyTypeDescriptions[type];
                const previewColors = generateHarmonyColors(colors[0] || '#FF5828', type);
                
                return (
                  <button
                    key={type}
                    onClick={() => applyRecommendation(type)}
                    className={cn(
                      "p-3 rounded-xl border-2 text-left transition-all hover:shadow-md group overflow-hidden",
                      recommendType === type
                        ? "border-primary bg-gradient-to-br from-primary/10 to-primary/5 shadow-sm"
                        : "border-border hover:border-primary/50 bg-card hover:shadow-lg"
                    )}
                  >
                    {/* 渐变预览条 */}
                    <div 
                      className="h-8 rounded-lg mb-3 shadow-inner ring-1 ring-black/5"
                      style={{ 
                        background: `linear-gradient(135deg, ${previewColors.join(', ')})`
                      }}
                    />
                    <div className={cn(
                      "font-semibold text-sm mb-0.5",
                      recommendType === type ? "text-primary" : "text-foreground group-hover:text-primary"
                    )}>
                      {desc.name}
                    </div>
                    <div className="text-xs text-muted-foreground/80 line-clamp-1 leading-relaxed">
                      {desc.description}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 当前推荐详情 */}
          {colors.length > 0 && (
            <div className="p-4 bg-muted/50 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                  {harmonyTypeDescriptions[recommendType].name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {colors.length} 种颜色
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {harmonyTypeDescriptions[recommendType].description}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

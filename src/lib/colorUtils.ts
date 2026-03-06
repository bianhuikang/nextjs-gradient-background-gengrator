/**
 * 色彩工具库 - 提供HSL/RGB转换、色轮计算和色彩和谐算法
 * 基于色彩理论：互补色、三色组、相似色、分裂互补色、方形色彩、单色系
 */

export interface HSL {
  h: number; // 色相: 0-360
  s: number; // 饱和度: 0-100
  l: number; // 亮度: 0-100
}

export interface RGB {
  r: number; // 0-255
  g: number; // 0-255
  b: number; // 0-255
}

export type HarmonyType = 
  | 'complementary'   // 互补色
  | 'analogous'       // 相似色
  | 'triadic'         // 三色组
  | 'splitComplementary' // 分裂互补色
  | 'square'          // 方形色彩
  | 'monochromatic';  // 单色系

/**
 * HEX颜色转换为RGB
 */
export function hexToRgb(hex: string): RGB {
  const cleanHex = hex.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return { r, g, b };
}

/**
 * RGB转换为HEX颜色
 */
export function rgbToHex(rgb: RGB): string {
  const toHex = (n: number) => {
    const hex = Math.max(0, Math.min(255, n)).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`.toUpperCase();
}

/**
 * RGB转换为HSL
 */
export function rgbToHsl(rgb: RGB): HSL {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const diff = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (diff !== 0) {
    s = l > 0.5 ? diff / (2 - max - min) : diff / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / diff + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / diff + 2) / 6;
        break;
      case b:
        h = ((r - g) / diff + 4) / 6;
        break;
    }
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

/**
 * HSL转换为RGB
 */
export function hslToRgb(hsl: HSL): RGB {
  const h = hsl.h / 360;
  const s = hsl.s / 100;
  const l = hsl.l / 100;

  let r, g, b;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
}

/**
 * HEX转换为HSL
 */
export function hexToHsl(hex: string): HSL {
  return rgbToHsl(hexToRgb(hex));
}

/**
 * HSL转换为HEX
 */
export function hslToHex(hsl: HSL): string {
  return rgbToHex(hslToRgb(hsl));
}

/**
 * 标准化色相到0-360范围
 */
function normalizeHue(h: number): number {
  return ((h % 360) + 360) % 360;
}

/**
 * 生成色彩和谐配色方案
 * @param baseColor 基础HEX颜色
 * @param type 和谐类型
 * @returns 推荐的颜色数组
 */
export function generateHarmonyColors(baseColor: string, type: HarmonyType): string[] {
  const hsl = hexToHsl(baseColor);
  const colors: string[] = [baseColor];

  switch (type) {
    case 'complementary':
      // 互补色: 色相相差180度
      colors.push(hslToHex({ ...hsl, h: normalizeHue(hsl.h + 180) }));
      break;

    case 'analogous':
      // 相似色: 色相左右各30度
      colors.push(hslToHex({ ...hsl, h: normalizeHue(hsl.h - 30) }));
      colors.push(hslToHex({ ...hsl, h: normalizeHue(hsl.h + 30) }));
      break;

    case 'triadic':
      // 三色组: 色相相差120度
      colors.push(hslToHex({ ...hsl, h: normalizeHue(hsl.h + 120) }));
      colors.push(hslToHex({ ...hsl, h: normalizeHue(hsl.h + 240) }));
      break;

    case 'splitComplementary':
      // 分裂互补色: 互补色两侧各30度
      colors.push(hslToHex({ ...hsl, h: normalizeHue(hsl.h + 150) }));
      colors.push(hslToHex({ ...hsl, h: normalizeHue(hsl.h + 210) }));
      break;

    case 'square':
      // 方形色彩: 色相相差90度
      colors.push(hslToHex({ ...hsl, h: normalizeHue(hsl.h + 90) }));
      colors.push(hslToHex({ ...hsl, h: normalizeHue(hsl.h + 180) }));
      colors.push(hslToHex({ ...hsl, h: normalizeHue(hsl.h + 270) }));
      break;

    case 'monochromatic':
      // 单色系: 相同色相，不同饱和度和亮度
      colors.push(hslToHex({ ...hsl, l: Math.max(20, hsl.l - 30) }));
      colors.push(hslToHex({ ...hsl, l: Math.min(80, hsl.l + 30) }));
      colors.push(hslToHex({ ...hsl, s: Math.max(20, hsl.s - 30), l: Math.min(70, hsl.l + 15) }));
      break;
  }

  return colors;
}

/**
 * 计算色轮上的位置
 * @param hue 色相 (0-360)
 * @param saturation 饱和度 (0-100)
 * @param radius 色轮半径
 * @returns x, y坐标
 */
export function getColorWheelPosition(
  hue: number, 
  saturation: number, 
  radius: number
): { x: number; y: number } {
  const angle = (hue - 90) * (Math.PI / 180); // 从12点钟方向开始
  const distance = (saturation / 100) * radius;
  return {
    x: radius + distance * Math.cos(angle),
    y: radius + distance * Math.sin(angle)
  };
}

/**
 * 从色轮位置计算颜色
 * @param x 鼠标X坐标
 * @param y 鼠标Y坐标
 * @param centerX 色轮中心X
 * @param centerY 色轮中心Y
 * @param radius 色轮半径
 * @param lightness 亮度 (0-100)
 * @returns HSL颜色
 */
export function getColorFromWheelPosition(
  x: number,
  y: number,
  centerX: number,
  centerY: number,
  radius: number,
  lightness: number = 50
): HSL {
  const dx = x - centerX;
  const dy = y - centerY;
  const distance = Math.min(Math.sqrt(dx * dx + dy * dy), radius);
  
  let angle = Math.atan2(dy, dx) * (180 / Math.PI);
  angle = (angle + 90 + 360) % 360; // 转换为色相角度
  
  const saturation = (distance / radius) * 100;
  
  return {
    h: Math.round(angle),
    s: Math.round(saturation),
    l: lightness
  };
}

/**
 * 生成色轮渐变背景
 * @returns CSS conic-gradient
 */
export function generateColorWheelGradient(): string {
  const stops: string[] = [];
  for (let i = 0; i <= 360; i += 10) {
    stops.push(`hsl(${i}, 100%, 50%) ${i}deg`);
  }
  return `conic-gradient(${stops.join(', ')})`;
}

/**
 * 智能推荐最佳配色方案
 * 根据基础颜色自动选择最适合的和谐类型
 * @param baseColor 基础HEX颜色
 * @returns 推荐的颜色数组和使用的和谐类型
 */
export function smartRecommendColors(baseColor: string): { 
  colors: string[]; 
  type: HarmonyType;
  description: string;
} {
  const hsl = hexToHsl(baseColor);
  
  // 根据色相和饱和度智能选择和谐类型
  let type: HarmonyType;
  let description: string;
  
  if (hsl.s < 20) {
    // 低饱和度使用单色系
    type = 'monochromatic';
    description = '单色系 - 基于低饱和度颜色的优雅变化';
  } else if (hsl.s > 80 && hsl.l > 60) {
    // 高饱和度、高亮度使用互补色，创造对比
    type = 'complementary';
    description = '互补色 - 强烈的视觉对比效果';
  } else if (hsl.l < 30 || hsl.l > 70) {
    // 过暗或过亮使用相似色
    type = 'analogous';
    description = '相似色 - 和谐统一的色彩过渡';
  } else {
    // 中等饱和度使用三色组
    type = 'triadic';
    description = '三色组 - 平衡且丰富的色彩组合';
  }
  
  return {
    colors: generateHarmonyColors(baseColor, type),
    type,
    description
  };
}

/**
 * 获取所有和谐类型的描述
 */
export const harmonyTypeDescriptions: Record<HarmonyType, { name: string; description: string }> = {
  complementary: {
    name: '互补色',
    description: '色轮上相对的两种颜色，创造强烈对比'
  },
  analogous: {
    name: '相似色',
    description: '色轮上相邻的颜色，营造和谐氛围'
  },
  triadic: {
    name: '三色组',
    description: '色轮上等距的三种颜色，平衡而丰富'
  },
  splitComplementary: {
    name: '分裂互补色',
    description: '互补色两侧的颜色，对比柔和'
  },
  square: {
    name: '方形色彩',
    description: '色轮上等距的四种颜色，多样而平衡'
  },
  monochromatic: {
    name: '单色系',
    description: '相同色相的不同明度和饱和度'
  }
};

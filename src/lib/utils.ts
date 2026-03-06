import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function colorToParam(color: string): string {
  if (color.startsWith('#')) {
    return 'hex_' + color.slice(1);
  }
  return color;
}

export function paramToColor(param: string): string {
  if (param.startsWith('hex_')) {
    return '#' + param.slice(4);
  }
  return param;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export function hexToRgb(hex: string): RGB {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}

export function rgbToHex(rgb: RGB): string {
  return '#' + [rgb.r, rgb.g, rgb.b]
    .map(x => {
      const hex = Math.max(0, Math.min(255, Math.round(x))).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    })
    .join('');
}

export function rgbToHsl(rgb: RGB): HSL {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h *= 60;
  }

  return { h, s: s * 100, l: l * 100 };
}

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

export function hexToHsl(hex: string): HSL {
  return rgbToHsl(hexToRgb(hex));
}

export function hslToHex(hsl: HSL): string {
  return rgbToHex(hslToRgb(hsl));
}

export function getComplementary(hex: string): string {
  const hsl = hexToHsl(hex);
  const complementaryH = (hsl.h + 180) % 360;
  return hslToHex({ ...hsl, h: complementaryH });
}

export function getAnalogous(hex: string, count: number = 2): string[] {
  const hsl = hexToHsl(hex);
  const colors: string[] = [];
  const step = 30;
  
  for (let i = 1; i <= count; i++) {
    const h1 = (hsl.h + step * i) % 360;
    colors.push(hslToHex({ ...hsl, h: h1 }));
  }
  
  return colors;
}

export function getTriadic(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [
    hslToHex({ ...hsl, h: (hsl.h + 120) % 360 }),
    hslToHex({ ...hsl, h: (hsl.h + 240) % 360 })
  ];
}

export function getTetradic(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [
    hslToHex({ ...hsl, h: (hsl.h + 90) % 360 }),
    hslToHex({ ...hsl, h: (hsl.h + 180) % 360 }),
    hslToHex({ ...hsl, h: (hsl.h + 270) % 360 })
  ];
}

export function getMonochromatic(hex: string, count: number = 3): string[] {
  const hsl = hexToHsl(hex);
  const colors: string[] = [];
  const lightnessStep = 15;
  
  for (let i = 1; i <= count; i++) {
    const newLightness = Math.max(10, Math.min(90, hsl.l + (i % 2 === 0 ? lightnessStep * (i / 2) : -lightnessStep * ((i + 1) / 2))));
    colors.push(hslToHex({ ...hsl, l: newLightness }));
  }
  
  return colors;
}

export type HarmonyType = 'complementary' | 'analogous' | 'triadic' | 'tetradic' | 'monochromatic';

export function getColorRecommendations(hex: string, harmony: HarmonyType = 'complementary'): string[] {
  switch (harmony) {
    case 'complementary':
      return [getComplementary(hex)];
    case 'analogous':
      return getAnalogous(hex);
    case 'triadic':
      return getTriadic(hex);
    case 'tetradic':
      return getTetradic(hex);
    case 'monochromatic':
      return getMonochromatic(hex);
    default:
      return [getComplementary(hex)];
  }
}
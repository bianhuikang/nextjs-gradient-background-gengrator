/**
 * 色彩工具库测试
 * 测试HSL/RGB转换、色彩和谐算法等核心功能
 */

import {
  hexToRgb,
  rgbToHex,
  rgbToHsl,
  hslToRgb,
  hexToHsl,
  hslToHex,
  generateHarmonyColors,
  smartRecommendColors,
  harmonyTypeDescriptions,
  getColorFromWheelPosition,
  type HarmonyType
} from '../colorUtils';

// 测试辅助函数：比较两个颜色是否近似相等
function colorsAreEqual(color1: string, color2: string, tolerance: number = 2): boolean {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  return (
    Math.abs(rgb1.r - rgb2.r) <= tolerance &&
    Math.abs(rgb1.g - rgb2.g) <= tolerance &&
    Math.abs(rgb1.b - rgb2.b) <= tolerance
  );
}

// 运行所有测试
export function runColorUtilsTests(): { passed: number; failed: number; results: string[] } {
  const results: string[] = [];
  let passed = 0;
  let failed = 0;

  function test(name: string, fn: () => void) {
    try {
      fn();
      results.push(`✅ ${name}`);
      passed++;
    } catch (error) {
      results.push(`❌ ${name}: ${error}`);
      failed++;
    }
  }

  function assertEqual(actual: unknown, expected: unknown, message?: string) {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      throw new Error(message || `Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
    }
  }

  function assertTrue(condition: boolean, message?: string) {
    if (!condition) {
      throw new Error(message || 'Assertion failed');
    }
  }

  // ==================== HEX/RGB 转换测试 ====================
  test('hexToRgb - 转换红色', () => {
    assertEqual(hexToRgb('#FF0000'), { r: 255, g: 0, b: 0 });
  });

  test('hexToRgb - 转换绿色', () => {
    assertEqual(hexToRgb('#00FF00'), { r: 0, g: 255, b: 0 });
  });

  test('hexToRgb - 转换蓝色', () => {
    assertEqual(hexToRgb('#0000FF'), { r: 0, g: 0, b: 255 });
  });

  test('hexToRgb - 转换白色', () => {
    assertEqual(hexToRgb('#FFFFFF'), { r: 255, g: 255, b: 255 });
  });

  test('hexToRgb - 转换黑色', () => {
    assertEqual(hexToRgb('#000000'), { r: 0, g: 0, b: 0 });
  });

  test('rgbToHex - 转换红色', () => {
    assertEqual(rgbToHex({ r: 255, g: 0, b: 0 }), '#FF0000');
  });

  test('rgbToHex - 转换绿色', () => {
    assertEqual(rgbToHex({ r: 0, g: 255, b: 0 }), '#00FF00');
  });

  test('rgbToHex - 转换蓝色', () => {
    assertEqual(rgbToHex({ r: 0, g: 0, b: 255 }), '#0000FF');
  });

  // ==================== RGB/HSL 转换测试 ====================
  test('rgbToHsl - 红色', () => {
    const hsl = rgbToHsl({ r: 255, g: 0, b: 0 });
    assertEqual(hsl.h, 0);
    assertEqual(hsl.s, 100);
    // 亮度可能略有不同，允许小范围
    assertTrue(hsl.l >= 45 && hsl.l <= 55, `Red lightness should be around 50, got ${hsl.l}`);
  });

  test('rgbToHsl - 绿色', () => {
    const hsl = rgbToHsl({ r: 0, g: 255, b: 0 });
    assertEqual(hsl.h, 120);
    assertEqual(hsl.s, 100);
    assertTrue(hsl.l >= 45 && hsl.l <= 55, `Green lightness should be around 50, got ${hsl.l}`);
  });

  test('rgbToHsl - 蓝色', () => {
    const hsl = rgbToHsl({ r: 0, g: 0, b: 255 });
    assertEqual(hsl.h, 240);
    assertEqual(hsl.s, 100);
    assertTrue(hsl.l >= 45 && hsl.l <= 55, `Blue lightness should be around 50, got ${hsl.l}`);
  });

  test('rgbToHsl - 白色', () => {
    const hsl = rgbToHsl({ r: 255, g: 255, b: 255 });
    assertEqual(hsl.s, 0);
    assertEqual(hsl.l, 100);
  });

  test('rgbToHsl - 黑色', () => {
    const hsl = rgbToHsl({ r: 0, g: 0, b: 0 });
    assertEqual(hsl.s, 0);
    assertEqual(hsl.l, 0);
  });

  test('hslToRgb - 红色', () => {
    const rgb = hslToRgb({ h: 0, s: 100, l: 50 });
    assertTrue(colorsAreEqual(rgbToHex(rgb), '#FF0000'), `Expected #FF0000, got ${rgbToHex(rgb)}`);
  });

  test('hslToRgb - 绿色', () => {
    const rgb = hslToRgb({ h: 120, s: 100, l: 50 });
    assertTrue(colorsAreEqual(rgbToHex(rgb), '#00FF00'), `Expected #00FF00, got ${rgbToHex(rgb)}`);
  });

  test('hslToRgb - 蓝色', () => {
    const rgb = hslToRgb({ h: 240, s: 100, l: 50 });
    assertTrue(colorsAreEqual(rgbToHex(rgb), '#0000FF'), `Expected #0000FF, got ${rgbToHex(rgb)}`);
  });

  // ==================== 往返转换测试 ====================
  test('hexToHsl -> hslToHex 往返转换', () => {
    const testColors = ['#FF5733', '#33FF57', '#3357FF', '#FF33F5', '#F5FF33'];
    testColors.forEach(color => {
      const hsl = hexToHsl(color);
      const backToHex = hslToHex(hsl);
      assertTrue(
        colorsAreEqual(color, backToHex, 3),
        `Color ${color} converted to ${backToHex}`
      );
    });
  });

  // ==================== 色彩和谐算法测试 ====================
  test('generateHarmonyColors - 互补色', () => {
    const colors = generateHarmonyColors('#FF0000', 'complementary');
    assertEqual(colors.length, 2);
    assertTrue(colorsAreEqual(colors[0], '#FF0000'), 'Base color should be red');
    // 红色的互补色应该是青色
    const hsl = hexToHsl(colors[1]);
    assertTrue(
      hsl.h >= 170 && hsl.h <= 190,
      `Complementary hue should be around 180 (cyan), got ${hsl.h}`
    );
  });

  test('generateHarmonyColors - 相似色', () => {
    const colors = generateHarmonyColors('#FF0000', 'analogous');
    assertEqual(colors.length, 3);
    // 相似色应该包含基础色和左右各30度的颜色
    colors.forEach(color => {
      const hsl = hexToHsl(color);
      // 红色(0度)的相似色应该在330-30度之间
      const normalizedH = hsl.h > 300 ? hsl.h - 360 : hsl.h;
      assertTrue(
        normalizedH >= -30 && normalizedH <= 30,
        `Analogous hue ${hsl.h} should be within 30 degrees of red`
      );
    });
  });

  test('generateHarmonyColors - 三色组', () => {
    const colors = generateHarmonyColors('#FF0000', 'triadic');
    assertEqual(colors.length, 3);
    // 三色组应该相隔120度
    const hues = colors.map(c => hexToHsl(c).h);
    const diff1 = (hues[1] - hues[0] + 360) % 360;
    const diff2 = (hues[2] - hues[1] + 360) % 360;
    assertTrue(
      diff1 >= 115 && diff1 <= 125,
      `First triadic difference should be ~120, got ${diff1}`
    );
    assertTrue(
      diff2 >= 115 && diff2 <= 125,
      `Second triadic difference should be ~120, got ${diff2}`
    );
  });

  test('generateHarmonyColors - 方形色彩', () => {
    const colors = generateHarmonyColors('#FF0000', 'square');
    assertEqual(colors.length, 4);
    // 方形色彩应该相隔90度
    const hues = colors.map(c => hexToHsl(c).h);
    for (let i = 1; i < hues.length; i++) {
      const diff = (hues[i] - hues[i - 1] + 360) % 360;
      assertTrue(
        diff >= 85 && diff <= 95,
        `Square difference should be ~90, got ${diff}`
      );
    }
  });

  test('generateHarmonyColors - 单色系', () => {
    const colors = generateHarmonyColors('#FF0000', 'monochromatic');
    assertTrue(colors.length >= 3, 'Monochromatic should have at least 3 colors');
    // 单色系应该有相同的色相
    const baseHue = hexToHsl(colors[0]).h;
    colors.forEach(color => {
      const hsl = hexToHsl(color);
      assertEqual(hsl.h, baseHue, 'Monochromatic colors should have same hue');
    });
  });

  // ==================== 智能推荐测试 ====================
  test('smartRecommendColors - 返回有效结果', () => {
    const result = smartRecommendColors('#5135FF');
    assertTrue(result.colors.length >= 2, 'Should return at least 2 colors');
    assertTrue(
      ['complementary', 'analogous', 'triadic', 'splitComplementary', 'square', 'monochromatic'].includes(result.type),
      'Should return a valid harmony type'
    );
    assertTrue(result.description.length > 0, 'Should have a description');
  });

  test('smartRecommendColors - 低饱和度使用单色系', () => {
    const result = smartRecommendColors('#808080'); // 灰色，低饱和度
    assertEqual(result.type, 'monochromatic', 'Low saturation should use monochromatic');
  });

  // ==================== 色轮位置计算测试 ====================
  test('getColorFromWheelPosition - 中心应该是灰色', () => {
    const color = getColorFromWheelPosition(100, 100, 100, 100, 100, 50);
    assertEqual(color.s, 0, 'Center should have 0 saturation');
  });

  test('getColorFromWheelPosition - 边缘应该有高饱和度', () => {
    const color = getColorFromWheelPosition(200, 100, 100, 100, 100, 50);
    assertTrue(color.s >= 95, 'Edge should have high saturation');
  });

  // ==================== 配置数据测试 ====================
  test('harmonyTypeDescriptions - 包含所有类型', () => {
    const types: HarmonyType[] = ['complementary', 'analogous', 'triadic', 'splitComplementary', 'square', 'monochromatic'];
    types.forEach(type => {
      assertTrue(harmonyTypeDescriptions[type] !== undefined, `Should have description for ${type}`);
      assertTrue(harmonyTypeDescriptions[type].name.length > 0, `${type} should have a name`);
      assertTrue(harmonyTypeDescriptions[type].description.length > 0, `${type} should have a description`);
    });
  });

  return { passed, failed, results };
}

// 如果直接运行此文件，执行测试
if (typeof window !== 'undefined') {
  console.log('Running Color Utils Tests...');
  const results = runColorUtilsTests();
  console.log('\n=== Test Results ===');
  results.results.forEach(r => console.log(r));
  console.log(`\nTotal: ${results.passed} passed, ${results.failed} failed`);
}

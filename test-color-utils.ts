import { 
  hexToRgb, 
  rgbToHex, 
  hexToHsl, 
  hslToHex, 
  getComplementary, 
  getAnalogous, 
  getTriadic, 
  getTetradic, 
  getMonochromatic,
  getColorRecommendations,
  HarmonyType
} from './src/lib/utils';

console.log('🧪 色彩工具函数测试\n');

// 测试1: HEX 和 RGB 转换
console.log('1️⃣ 测试 HEX 和 RGB 转换');
const testHex = '#FF5733';
const rgb = hexToRgb(testHex);
console.log(`   HEX: ${testHex} → RGB: ${JSON.stringify(rgb)}`);
const hexFromRgb = rgbToHex(rgb);
console.log(`   RGB: ${JSON.stringify(rgb)} → HEX: ${hexFromRgb}`);
console.log(`   转换一致性: ${testHex.toUpperCase() === hexFromRgb.toUpperCase() ? '✅ 通过' : '❌ 失败'}\n`);

// 测试2: HEX 和 HSL 转换
console.log('2️⃣ 测试 HEX 和 HSL 转换');
const hsl = hexToHsl(testHex);
console.log(`   HEX: ${testHex} → HSL: ${JSON.stringify(hsl)}`);
const hexFromHsl = hslToHex(hsl);
console.log(`   HSL: ${JSON.stringify(hsl)} → HEX: ${hexFromHsl}`);
console.log(`   转换一致性: ${testHex.toUpperCase() === hexFromHsl.toUpperCase() ? '✅ 通过' : '❌ 失败'}\n`);

// 测试3: 互补色
console.log('3️⃣ 测试互补色');
const complementary = getComplementary(testHex);
console.log(`   主色: ${testHex}`);
console.log(`   互补色: ${complementary}\n`);

// 测试4: 类似色
console.log('4️⃣ 测试类似色');
const analogous = getAnalogous(testHex);
console.log(`   主色: ${testHex}`);
console.log(`   类似色: ${analogous.join(', ')}\n`);

// 测试5: 三元色
console.log('5️⃣ 测试三元色');
const triadic = getTriadic(testHex);
console.log(`   主色: ${testHex}`);
console.log(`   三元色: ${triadic.join(', ')}\n`);

// 测试6: 四元色
console.log('6️⃣ 测试四元色');
const tetradic = getTetradic(testHex);
console.log(`   主色: ${testHex}`);
console.log(`   四元色: ${tetradic.join(', ')}\n`);

// 测试7: 单色
console.log('7️⃣ 测试单色');
const monochromatic = getMonochromatic(testHex);
console.log(`   主色: ${testHex}`);
console.log(`   单色: ${monochromatic.join(', ')}\n`);

// 测试8: 所有色彩调和算法
console.log('8️⃣ 测试所有色彩调和算法');
const harmonyTypes: HarmonyType[] = ['complementary', 'analogous', 'triadic', 'tetradic', 'monochromatic'];
harmonyTypes.forEach(type => {
  const recommendations = getColorRecommendations(testHex, type);
  console.log(`   ${type}: ${recommendations.join(', ')}`);
});

console.log('\n🎉 所有测试完成!');

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { runColorUtilsTests } from '@/lib/__tests__/colorUtils.test';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CheckCircle, XCircle, Play, RotateCcw } from 'lucide-react';

export default function TestPage() {
  const [results, setResults] = useState<{ passed: number; failed: number; results: string[] } | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const runTests = () => {
    setIsRunning(true);
    // 使用setTimeout让UI有时间更新
    setTimeout(() => {
      const testResults = runColorUtilsTests();
      setResults(testResults);
      setIsRunning(false);
    }, 100);
  };

  useEffect(() => {
    // 页面加载时自动运行测试
    runTests();
  }, []);

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">
            色彩工具库测试
          </h1>
          <p className="text-lg text-muted-foreground">
            测试HSL/RGB转换、色彩和谐算法等核心功能
          </p>
        </div>

        {/* Control Panel */}
        <div className="flex justify-center gap-4">
          <Button
            onClick={runTests}
            disabled={isRunning}
            className="gap-2"
          >
            {isRunning ? (
              <>
                <RotateCcw className="w-4 h-4 animate-spin" />
                运行中...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                重新运行测试
              </>
            )}
          </Button>
        </div>

        {/* Results Summary */}
        {results && (
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">测试结果</h2>
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">通过: {results.passed}</span>
                </div>
                <div className="flex items-center gap-2 text-red-600">
                  <XCircle className="w-5 h-5" />
                  <span className="font-medium">失败: {results.failed}</span>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-muted rounded-full overflow-hidden mb-6">
              <div 
                className="h-full bg-green-500 transition-all duration-500"
                style={{ 
                  width: `${(results.passed / (results.passed + results.failed)) * 100}%` 
                }}
              />
            </div>

            {/* Test Details */}
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {results.results.map((result, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-lg text-sm ${
                    result.startsWith('✅') 
                      ? 'bg-green-50 text-green-800 border border-green-200' 
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                >
                  {result}
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Test Coverage Info */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">测试覆盖范围</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="font-medium text-muted-foreground">颜色空间转换</h3>
              <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                <li>HEX ↔ RGB 转换</li>
                <li>RGB ↔ HSL 转换</li>
                <li>HEX ↔ HSL 转换</li>
                <li>往返转换精度测试</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-muted-foreground">色彩和谐算法</h3>
              <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                <li>互补色 (Complementary)</li>
                <li>相似色 (Analogous)</li>
                <li>三色组 (Triadic)</li>
                <li>分裂互补色 (Split Complementary)</li>
                <li>方形色彩 (Square)</li>
                <li>单色系 (Monochromatic)</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-muted-foreground">智能推荐</h3>
              <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                <li>基于饱和度的智能选择</li>
                <li>基于亮度的智能选择</li>
                <li>返回结果完整性验证</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-muted-foreground">色轮交互</h3>
              <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                <li>位置到颜色转换</li>
                <li>饱和度计算</li>
                <li>色相角度计算</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Back to Home */}
        <div className="text-center">
          <Button variant="outline" asChild>
            <Link href="/">返回主页</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

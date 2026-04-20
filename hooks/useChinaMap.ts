'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

// 本地缓存的地图数据（简化版中国地图轮廓）
const CHINA_MAP_FALLBACK = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": { "name": "中国" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[73, 18], [135, 18], [135, 54], [73, 54], [73, 18]]]
      }
    }
  ]
};

interface UseChinaMapReturn {
  isLoaded: boolean;
  error: Error | null;
  retry: () => void;
  isUsingFallback: boolean;
}

// 快速检测网络是否可用
async function checkNetwork(): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 800); // 800ms 快速检测
    
    // 使用轻量级的请求检测网络
    await fetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json', {
      method: 'HEAD',
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return true;
  } catch {
    return false;
  }
}

export function useChinaMap(): UseChinaMapReturn {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [isUsingFallback, setIsUsingFallback] = useState(false);
  const retryCount = useRef(0);
  const maxRetries = 1; // 减少重试次数

  const loadMap = useCallback(async () => {
    try {
      setError(null);
      setIsUsingFallback(false);
      
      const echarts = await import('echarts');
      
      // 检查是否已经注册过
      if (echarts.getMap('china')) {
        setIsLoaded(true);
        return;
      }
      
      // 首先快速检测网络，如果不可用直接使用备用数据
      const hasNetwork = await checkNetwork();
      
      if (!hasNetwork || retryCount.current >= maxRetries) {
        // 直接使用备用地图数据，不等待网络超时
        echarts.registerMap('china', CHINA_MAP_FALLBACK as any);
        setIsUsingFallback(true);
        setIsLoaded(true);
        return;
      }
      
      // 尝试从网络加载
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000); // 减少到2秒超时
      
      try {
        const response = await fetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json', {
          signal: controller.signal,
        });
        clearTimeout(timeoutId);
        
        if (!response.ok) {
          throw new Error(`Failed to load map: ${response.status}`);
        }
        
        const chinaJson = await response.json();
        echarts.registerMap('china', chinaJson);
        setIsLoaded(true);
        retryCount.current = 0;
      } catch (networkError) {
        clearTimeout(timeoutId);
        retryCount.current++;
        
        // 使用备用地图数据
        echarts.registerMap('china', CHINA_MAP_FALLBACK as any);
        setIsUsingFallback(true);
        setIsLoaded(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load map'));
      setIsLoaded(false);
    }
  }, []);

  useEffect(() => {
    loadMap();
  }, [loadMap]);

  const retry = useCallback(() => {
    retryCount.current = 0;
    loadMap();
  }, [loadMap]);

  return {
    isLoaded,
    error,
    retry,
    isUsingFallback,
  };
}

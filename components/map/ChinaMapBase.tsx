'use client';

import ReactECharts from 'echarts-for-react';
import { useChinaMap } from '@/hooks/useChinaMap';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { AlertTriangle } from 'lucide-react';

interface ChinaMapBaseProps {
  option: any;
  height?: string;
  onClick?: (params: any) => void;
}

export function ChinaMapBase({ option, height = '600px', onClick }: ChinaMapBaseProps) {
  const { isLoaded, error, retry, isUsingFallback } = useChinaMap();

  if (error && !isUsingFallback) {
    return (
      <div 
        className="relative w-full rounded-xl overflow-hidden shadow-lg bg-ancient-light flex items-center justify-center"
        style={{ height }}
      >
        <ErrorMessage 
          message="地图加载失败，请检查网络连接" 
          onRetry={retry}
        />
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div 
        className="relative w-full rounded-xl overflow-hidden shadow-lg flex items-center justify-center bg-ancient-light"
        style={{ height }}
      >
        <LoadingSpinner message="正在加载地图数据..." />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      {isUsingFallback && (
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 z-10 bg-yellow-100 border border-yellow-400 text-yellow-800 px-3 py-1 rounded-full text-xs flex items-center gap-1">
          <AlertTriangle className="w-3 h-3" />
          使用简化地图（网络不可用）
        </div>
      )}
      <ReactECharts
        option={option}
        style={{ width: '100%', height }}
        opts={{ renderer: 'canvas' }}
        onEvents={onClick ? { click: onClick } : undefined}
      />
    </div>
  );
}

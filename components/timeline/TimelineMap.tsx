'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactECharts from 'echarts-for-react';
import { useChinaMap } from '@/hooks/useChinaMap';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { ErrorMessage } from '@/components/common/ErrorMessage';
import { Building2, Home, Play, Pause, RotateCcw, AlertTriangle } from 'lucide-react';

// 时间轴时期
const periods = [
  { id: 'prehistoric', name: '新石器', year: -5000, label: '史前' },
  { id: 'shang', name: '商', year: -1600, label: '商朝' },
  { id: 'zhou', name: '周', year: -1046, label: '周朝' },
  { id: 'han', name: '汉', year: -202, label: '汉朝' },
  { id: 'sui', name: '隋', year: 581, label: '隋朝' },
  { id: 'tang', name: '唐', year: 618, label: '唐朝' },
  { id: 'song', name: '宋', year: 960, label: '宋朝' },
  { id: 'ming', name: '明', year: 1368, label: '明朝' },
  { id: 'qing', name: '清', year: 1644, label: '清朝' },
];

// 建筑点位数据
const buildingsData = [
  // 商
  {
    id: 'jubridge',
    name: '钜桥',
    type: 'bridge',
    period: 'shang',
    location: [114.295, 35.748],
    city: '河南鹤壁',
  },
  // 西周
  {
    id: 'weishui',
    name: '渭水浮桥',
    type: 'bridge',
    period: 'zhou',
    location: [108.939, 34.341],
    city: '陕西西安',
  },
  // 汉
  {
    id: 'han_minsu',
    name: '原始民居',
    type: 'dwelling',
    period: 'han',
    location: [108.939, 34.341],
    city: '陕西',
  },
  {
    id: 'wubao',
    name: '坞堡',
    type: 'dwelling',
    period: 'han',
    location: [113.625, 34.746],
    city: '河南',
  },
  // 隋
  {
    id: 'zhaozhou',
    name: '赵州桥',
    type: 'bridge',
    period: 'sui',
    location: [114.775, 37.756],
    city: '河北赵县',
  },
  {
    id: 'sui_sheyuan',
    name: '四合院雏形',
    type: 'dwelling',
    period: 'sui',
    location: [116.407, 39.904],
    city: '北方各地',
  },
  // 唐
  {
    id: 'lugou',
    name: '卢沟桥',
    type: 'bridge',
    period: 'tang',
    location: [116.216, 39.849],
    city: '北京',
  },
  {
    id: 'yaodong',
    name: '窑洞',
    type: 'dwelling',
    period: 'tang',
    location: [108.939, 34.341],
    city: '陕西',
  },
  {
    id: 'tang_sheyuan',
    name: '四合院',
    type: 'dwelling',
    period: 'tang',
    location: [112.548, 37.857],
    city: '山西',
  },
  // 宋
  {
    id: 'luoyang',
    name: '洛阳桥',
    type: 'bridge',
    period: 'song',
    location: [118.675, 24.874],
    city: '福建泉州',
  },
  {
    id: 'anping',
    name: '安平桥',
    type: 'bridge',
    period: 'song',
    location: [118.44, 24.68],
    city: '福建晋江',
  },
  {
    id: 'bianshui',
    name: '汴水虹桥',
    type: 'bridge',
    period: 'song',
    location: [114.307, 34.797],
    city: '河南开封',
  },
  {
    id: 'shuixiang',
    name: '水乡民居',
    type: 'dwelling',
    period: 'song',
    location: [120.585, 31.298],
    city: '江南',
  },
  {
    id: 'tulou_chuxing',
    name: '土楼雏形',
    type: 'dwelling',
    period: 'song',
    location: [117.018, 25.074],
    city: '福建',
  },
  // 明
  {
    id: 'baodai',
    name: '宝带桥',
    type: 'bridge',
    period: 'ming',
    location: [120.62, 31.25],
    city: '江苏苏州',
  },
  {
    id: 'guangji',
    name: '广济桥',
    type: 'bridge',
    period: 'ming',
    location: [116.632, 23.656],
    city: '广东潮州',
  },
  {
    id: 'huipai',
    name: '徽派民居',
    type: 'dwelling',
    period: 'ming',
    location: [118.317, 29.714],
    city: '安徽黄山',
  },
  {
    id: 'ming_sheyuan',
    name: '四合院成熟',
    type: 'dwelling',
    period: 'ming',
    location: [116.407, 39.904],
    city: '北京',
  },
  // 清
  {
    id: 'fengyu',
    name: '风雨桥',
    type: 'bridge',
    period: 'qing',
    location: [102.712, 25.038],
    city: '云南',
  },
  {
    id: 'fengyu2',
    name: '风雨桥',
    type: 'bridge',
    period: 'qing',
    location: [108.327, 22.815],
    city: '广西',
  },
  {
    id: 'tulou',
    name: '土楼',
    type: 'dwelling',
    period: 'qing',
    location: [117.018, 25.074],
    city: '福建',
  },
  {
    id: 'jinshang',
    name: '晋商大院',
    type: 'dwelling',
    period: 'qing',
    location: [112.548, 37.857],
    city: '山西',
  },
  {
    id: 'diaojiaolou',
    name: '吊脚楼',
    type: 'dwelling',
    period: 'qing',
    location: [104.066, 30.572],
    city: '四川',
  },
];

interface TimelineMapProps {
  height?: string;
}

export function TimelineMap({ height = '600px' }: TimelineMapProps) {
  const [currentPeriodIndex, setCurrentPeriodIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const { isLoaded, error, retry, isUsingFallback } = useChinaMap();

  const currentPeriod = periods[currentPeriodIndex];

  // 获取当前时期及之前的所有建筑
  const visibleBuildings = useMemo(() => {
    const currentYear = currentPeriod.year;
    return buildingsData.filter((building) => {
      const buildingPeriod = periods.find((p) => p.id === building.period);
      return buildingPeriod && buildingPeriod.year <= currentYear;
    });
  }, [currentPeriod]);

  // 自动播放
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentPeriodIndex((prev) => {
        if (prev >= periods.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // 滑块变化处理
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentPeriodIndex(parseInt(e.target.value));
    setIsPlaying(false);
  };

  // 重置
  const handleReset = () => {
    setCurrentPeriodIndex(0);
    setIsPlaying(false);
  };

  // ECharts 配置
  const chartOption = useMemo(() => {
    const bridgeData = visibleBuildings
      .filter((b) => b.type === 'bridge')
      .map((b) => ({
        name: b.name,
        value: [...b.location, 1],
        itemStyle: {
          color: '#8B4513',
        },
        label: {
          show: true,
          formatter: b.name,
          position: 'top',
          fontSize: 10,
          fontWeight: 'bold',
          color: '#5D4037',
        },
      }));

    const dwellingData = visibleBuildings
      .filter((b) => b.type === 'dwelling')
      .map((b) => ({
        name: b.name,
        value: [...b.location, 1],
        itemStyle: {
          color: '#DAA520',
        },
        label: {
          show: true,
          formatter: b.name,
          position: 'bottom',
          fontSize: 10,
          fontWeight: 'bold',
          color: '#B8860B',
        },
      }));

    return {
      backgroundColor: 'transparent',
      graphic: {
        type: 'text',
        left: 10,
        bottom: 10,
        style: {
          text: '审图号：GS(2024)0650号',
          fontSize: 10,
          fill: '#666',
        },
      },
      geo: {
        map: 'china',
        roam: true,
        zoom: 1.2,
        center: [105, 35],
        itemStyle: {
          areaColor: '#F5F5DC',
          borderColor: '#8B7355',
          borderWidth: 1,
        },
        emphasis: {
          itemStyle: {
            areaColor: '#E8E4D9',
          },
        },
      },
      series: [
        {
          name: '古桥梁',
          type: 'scatter',
          coordinateSystem: 'geo',
          data: bridgeData,
          symbolSize: 20,
          symbol: 'path://M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z',
          animationDelay: (idx: number) => idx * 100,
        },
        {
          name: '古民居',
          type: 'scatter',
          coordinateSystem: 'geo',
          data: dwellingData,
          symbolSize: 20,
          symbol: 'path://M12 3L4 9v12h16V9l-8-6zm0 2.2L18 9.5v9.7H6V9.5l6-4.3z',
          animationDelay: (idx: number) => idx * 100 + 50,
        },
      ],
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => {
          const building = visibleBuildings.find((b) => b.name === params.name);
          if (!building) return params.name;
          return `
            <div style="padding: 8px;">
              <div style="font-weight: bold; margin-bottom: 4px;">${building.name}</div>
              <div style="color: #666; font-size: 12px;">${building.city}</div>
              <div style="color: #999; font-size: 11px; margin-top: 4px;">
                ${building.type === 'bridge' ? '古桥梁' : '古民居'}
              </div>
            </div>
          `;
        },
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderColor: '#8B7355',
        borderWidth: 1,
        textStyle: {
          color: '#5D4037',
        },
      },
    };
  }, [visibleBuildings]);

  if (error && !isUsingFallback) {
    return (
      <div
        className="relative w-full rounded-xl overflow-hidden shadow-lg bg-ancient-light flex items-center justify-center"
        style={{ height }}
      >
        <ErrorMessage message="地图加载失败，请检查网络连接" onRetry={retry} />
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
    <div className="w-full rounded-2xl overflow-hidden shadow-2xl border border-ancient-brown/10 bg-white">
      {/* 地图区域 */}
      <div className="relative" style={{ height }}>
        {isUsingFallback && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10 bg-yellow-100 border border-yellow-400 text-yellow-800 px-3 py-1 rounded-full text-xs flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" />
            使用简化地图（网络不可用）
          </div>
        )}

        <ReactECharts
          option={chartOption}
          style={{ width: '100%', height: '100%' }}
          opts={{ renderer: 'canvas' }}
        />

        {/* 图例 */}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-xl p-3 shadow-lg">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-ancient-brown flex items-center justify-center">
                <Building2 className="w-3 h-3 text-white" />
              </div>
              <span className="text-xs text-ancient-brown">古桥梁</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-ancient-gold flex items-center justify-center">
                <Home className="w-3 h-3 text-white" />
              </div>
              <span className="text-xs text-ancient-brown">古民居</span>
            </div>
          </div>
        </div>

        {/* 当前时期显示 */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-xl px-4 py-3 shadow-lg">
          <p className="text-xs text-ancient-brown/70 mb-1">当前时期</p>
          <p className="text-xl font-bold text-ancient-dark font-serif">
            {currentPeriod.name}
          </p>
          <p className="text-sm text-ancient-gold">{currentPeriod.label}</p>
        </div>

        {/* 建筑数量 */}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur rounded-xl px-3 py-2 shadow-lg">
          <p className="text-xs text-ancient-brown/70">
            已显示建筑: <span className="font-bold text-ancient-dark">{visibleBuildings.length}</span> 处
          </p>
        </div>
      </div>

      {/* 时间轴控制区 */}
      <div className="bg-white p-6 border-t border-ancient-brown/10">
        {/* 控制按钮 */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-ancient-brown text-white hover:bg-ancient-brown/90 transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  暂停
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  播放
                </>
              )}
            </button>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-ancient-brown/20 text-ancient-brown hover:bg-ancient-cream transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              重置
            </button>
          </div>
        </div>

        {/* 滑块 */}
        <div className="relative">
          {/* 时期标签 */}
          <div className="flex justify-between mb-2">
            {periods.map((period, index) => (
              <button
                key={period.id}
                onClick={() => {
                  setCurrentPeriodIndex(index);
                  setIsPlaying(false);
                }}
                className={`text-xs transition-colors ${
                  index === currentPeriodIndex
                    ? 'text-ancient-gold font-bold'
                    : index < currentPeriodIndex
                    ? 'text-ancient-brown'
                    : 'text-ancient-brown/40'
                }`}
              >
                {period.name}
              </button>
            ))}
          </div>

          {/* 滑块输入 */}
          <input
            type="range"
            min={0}
            max={periods.length - 1}
            value={currentPeriodIndex}
            onChange={handleSliderChange}
            className="w-full h-2 bg-ancient-brown/20 rounded-lg appearance-none cursor-pointer accent-ancient-gold"
          />

          {/* 进度点 */}
          <div className="flex justify-between mt-1">
            {periods.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index <= currentPeriodIndex
                    ? 'bg-ancient-gold'
                    : 'bg-ancient-brown/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 时期说明 */}
        <div className="mt-4 p-4 bg-ancient-cream/50 rounded-xl">
          <p className="text-sm text-ancient-brown/80">
            {currentPeriodIndex === 0 && '新石器时代，建筑处于萌芽阶段，以穴居、半穴居为主'}
            {currentPeriodIndex === 1 && '商朝时期，出现了早期的桥梁建筑，如钜桥'}
            {currentPeriodIndex === 2 && '周朝时期，渭水浮桥等大型桥梁出现，建筑技术进步'}
            {currentPeriodIndex === 3 && '汉朝时期，坞堡等防御性建筑兴起，民居多样化'}
            {currentPeriodIndex === 4 && '隋朝是关键转折点，赵州桥开创敞肩拱技术'}
            {currentPeriodIndex === 5 && '唐朝建筑成熟大气，卢沟桥始建，四合院发展'}
            {currentPeriodIndex === 6 && '宋朝是建筑高峰，桥梁类型丰富，民居精细化'}
            {currentPeriodIndex === 7 && '明朝建筑体系成熟，各地民居风格定型'}
            {currentPeriodIndex === 8 && '清朝建筑工艺登峰造极，装饰华丽精美'}
          </p>
        </div>
      </div>
    </div>
  );
}

'use client';

import ReactECharts from 'echarts-for-react';
import { citiesData } from '@/lib/data/cities';

export function StackedChart() {
  // 选择有代表性的城市
  const selectedCities = citiesData
    .filter(c => c.bridgeCount > 0 || c.dwellingCount > 0)
    .sort((a, b) => (b.bridgeCount + b.dwellingCount) - (a.bridgeCount + a.dwellingCount))
    .slice(0, 12);

  const option = {
    title: {
      text: '城市古建筑资源与旅游发展对比',
      subtext: '堆积图展示桥梁与民居数量，散点表示旅游收入',
      left: 'center',
      top: 10,
      textStyle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2C1810',
      },
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
      },
      backgroundColor: 'rgba(245, 245, 220, 0.95)',
      borderColor: '#8B4513',
      textStyle: {
        color: '#2C1810',
      },
    },
    legend: {
      data: ['古桥梁', '古民居', '旅游收入'],
      bottom: 10,
      textStyle: {
        color: '#2C1810',
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '15%',
      top: '20%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: selectedCities.map(c => c.name),
      axisLabel: {
        rotate: 45,
        color: '#2C1810',
        fontSize: 11,
      },
      axisLine: {
        lineStyle: {
          color: '#8B4513',
        },
      },
    },
    yAxis: [
      {
        type: 'value',
        name: '建筑数量（座）',
        position: 'left',
        nameTextStyle: {
          color: '#2C1810',
        },
        axisLabel: {
          color: '#2C1810',
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
            color: '#8B4513',
            opacity: 0.2,
          },
        },
      },
      {
        type: 'value',
        name: '旅游收入（亿元）',
        position: 'right',
        nameTextStyle: {
          color: '#2C1810',
        },
        axisLabel: {
          color: '#2C1810',
        },
        splitLine: {
          show: false,
        },
      },
    ],
    series: [
      {
        name: '古桥梁',
        type: 'bar',
        stack: 'total',
        data: selectedCities.map(c => c.bridgeCount),
        itemStyle: {
          color: '#8B4513',
          borderRadius: [0, 0, 0, 0],
        },
        emphasis: {
          focus: 'series',
        },
      },
      {
        name: '古民居',
        type: 'bar',
        stack: 'total',
        data: selectedCities.map(c => c.dwellingCount),
        itemStyle: {
          color: '#DAA520',
          borderRadius: [4, 4, 0, 0],
        },
        emphasis: {
          focus: 'series',
        },
      },
      {
        name: '旅游收入',
        type: 'scatter',
        yAxisIndex: 1,
        symbolSize: function(val: number) {
          return Math.sqrt(val) * 3;
        },
        data: selectedCities.map(c => c.tourismIncome),
        itemStyle: {
          color: 'rgba(220, 20, 60, 0.5)',
          opacity: 0.5,
          shadowBlur: 10,
          shadowColor: 'rgba(220, 20, 60, 0.3)',
        },
        emphasis: {
          itemStyle: {
            opacity: 0.8,
            shadowBlur: 20,
          },
        },
      },
    ],
    animationDuration: 1500,
    animationEasing: 'cubicOut',
  };

  return (
    <div className="w-full h-[500px] bg-ancient-light rounded-xl p-4 shadow-lg">
      <ReactECharts
        option={option}
        style={{ width: '100%', height: '100%' }}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  );
}

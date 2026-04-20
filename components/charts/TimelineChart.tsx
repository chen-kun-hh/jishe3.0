'use client';

import ReactECharts from 'echarts-for-react';
import { bridgesData } from '@/lib/data/bridges';
import { getDynastyColor } from '@/lib/utils';

export function TimelineChart() {
  // 按朝代统计桥梁数量
  const dynastyCount: Record<string, number> = {};
  bridgesData.forEach(bridge => {
    dynastyCount[bridge.dynasty] = (dynastyCount[bridge.dynasty] || 0) + 1;
  });

  // 按时间顺序排列朝代
  const dynastyOrder = ['秦朝', '汉朝', '隋朝', '唐朝', '北宋', '南宋', '金朝', '元朝', '明朝', '清朝', '现代'];
  const sortedData = dynastyOrder
    .filter(dynasty => dynastyCount[dynasty])
    .map(dynasty => ({
      name: dynasty,
      value: dynastyCount[dynasty],
      itemStyle: {
        color: getDynastyColor(dynasty),
      },
    }));

  const option = {
    title: {
      text: '古桥梁建造年代分布',
      subtext: '按朝代统计',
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
        type: 'shadow',
      },
      formatter: '{b}: {c}座',
      backgroundColor: 'rgba(245, 245, 220, 0.95)',
      borderColor: '#8B4513',
      textStyle: {
        color: '#2C1810',
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '20%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: sortedData.map(d => d.name),
      axisLabel: {
        rotate: 45,
        color: '#2C1810',
        fontSize: 12,
      },
      axisLine: {
        lineStyle: {
          color: '#8B4513',
        },
      },
    },
    yAxis: {
      type: 'value',
      name: '桥梁数量（座）',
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
    series: [
      {
        type: 'bar',
        data: sortedData,
        barWidth: '60%',
        label: {
          show: true,
          position: 'top',
          color: '#2C1810',
          fontSize: 12,
        },
        itemStyle: {
          borderRadius: [4, 4, 0, 0],
          shadowBlur: 5,
          shadowColor: 'rgba(0, 0, 0, 0.3)',
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 15,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
    animationDuration: 1500,
    animationEasing: 'elasticOut',
  };

  return (
    <div className="w-full h-[400px] bg-ancient-light rounded-xl p-4 shadow-lg">
      <ReactECharts
        option={option}
        style={{ width: '100%', height: '100%' }}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  );
}

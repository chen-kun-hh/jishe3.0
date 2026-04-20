'use client';

import ReactECharts from 'echarts-for-react';
import { getBridgeStats } from '@/lib/data/bridges';
import { STATUS_MAP, STATUS_COLOR_MAP } from '@/types/bridge';

export function StatusPieChart() {
  const stats = getBridgeStats();
  
  const data = Object.entries(stats.statusCount).map(([status, count]) => ({
    name: STATUS_MAP[status as keyof typeof STATUS_MAP],
    value: count,
    itemStyle: {
      color: STATUS_COLOR_MAP[status as keyof typeof STATUS_COLOR_MAP],
    },
  }));

  const option = {
    title: {
      text: '古桥梁现存状态分布',
      left: 'center',
      top: 10,
      textStyle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2C1810',
      },
    },
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}座 ({d}%)',
      backgroundColor: 'rgba(245, 245, 220, 0.95)',
      borderColor: '#8B4513',
      textStyle: {
        color: '#2C1810',
      },
    },
    legend: {
      orient: 'vertical',
      left: 'left',
      top: 'middle',
      textStyle: {
        color: '#2C1810',
      },
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['60%', '55%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#F5F5DC',
          borderWidth: 2,
        },
        label: {
          show: true,
          formatter: '{b}\n{c}座',
          color: '#2C1810',
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold',
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
        data,
      },
    ],
  };

  return (
    <div className="w-full h-[350px] bg-ancient-light rounded-xl p-4 shadow-lg">
      <ReactECharts
        option={option}
        style={{ width: '100%', height: '100%' }}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  );
}

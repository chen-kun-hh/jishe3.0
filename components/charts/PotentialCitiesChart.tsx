'use client';

import ReactECharts from 'echarts-for-react';
import { citiesData } from '@/lib/data/cities';

export function PotentialCitiesChart() {
  // 获取潜力城市数据（按潜力分排序）
  const sortedCities = [...citiesData]
    .sort((a, b) => b.potentialScore - a.potentialScore)
    .slice(0, 15); // 取前15个城市

  const option = {
    title: {
      text: '文化潜力城市排名',
      subtext: '基于古建筑密度与旅游收入比值计算',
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
      formatter: function(params: any) {
        const city = sortedCities[params[0].dataIndex];
        return `
          <div style="padding: 8px;">
            <strong>${params[0].name}</strong><br/>
            潜力评分: ${city.potentialScore}<br/>
            旅游收入: ${city.tourismIncome}亿元<br/>
            古建筑数: ${city.bridgeCount + city.dwellingCount}座<br/>
            ${city.isHistoricCity ? '⭐ 历史文化名城' : ''}
          </div>
        `;
      },
      backgroundColor: 'rgba(245, 245, 220, 0.95)',
      borderColor: '#8B4513',
      textStyle: {
        color: '#2C1810',
      },
    },
    grid: {
      left: '3%',
      right: '8%',
      bottom: '3%',
      top: '20%',
      containLabel: true,
    },
    xAxis: {
      type: 'value',
      name: '潜力评分',
      max: 10,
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
    yAxis: {
      type: 'category',
      data: sortedCities.map(c => c.name).reverse(),
      axisLabel: {
        color: '#2C1810',
        fontSize: 11,
      },
      axisLine: {
        lineStyle: {
          color: '#8B4513',
        },
      },
    },
    series: [
      {
        type: 'bar',
        data: sortedCities.map(c => ({
          value: c.potentialScore,
          itemStyle: {
            color: c.isHistoricCity 
              ? {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    { offset: 0, color: '#DAA520' },
                    { offset: 1, color: '#FFD700' },
                  ],
                }
              : {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    { offset: 0, color: '#8B4513' },
                    { offset: 1, color: '#A0522D' },
                  ],
                },
          },
        })).reverse(),
        barWidth: '60%',
        label: {
          show: true,
          position: 'right',
          formatter: '{c}',
          color: '#2C1810',
          fontSize: 12,
          fontWeight: 'bold',
        },
        itemStyle: {
          borderRadius: [0, 4, 4, 0],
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
    legend: {
      data: ['历史文化名城', '普通城市'],
      bottom: 10,
      textStyle: {
        color: '#2C1810',
      },
    },
    animationDuration: 1500,
    animationEasing: 'cubicOut',
  };

  return (
    <div className="w-full h-[600px] bg-ancient-light rounded-xl p-4 shadow-lg">
      <ReactECharts
        option={option}
        style={{ width: '100%', height: '100%' }}
        opts={{ renderer: 'canvas' }}
      />
    </div>
  );
}

'use client';

import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { citiesData } from '@/lib/data/cities';

export function CityDevelopmentPotentialChart() {
  const data = useMemo(() => {
    // 筛选出旅游收入较低但有潜力的城市
    return citiesData
      .filter(city => city.tourismIncome < 1000)
      .map(city => ({
        name: city.name,
        value: [
          city.tourismIncome, // x轴：旅游收入
          city.potentialScore, // y轴：潜力评分
          city.bridgeCount + city.dwellingCount, // 气泡大小：古建筑数量
          city.name,
          city.province
        ],
        itemStyle: {
          color: city.isHistoricCity ? '#C9A961' : '#8B7355'
        }
      }))
      .sort((a, b) => b.value[2] - a.value[2])
      .slice(0, 15);
  }, []);

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        const [income, score, buildings, name, province] = params.value;
        return `
          <div style="padding: 8px;">
            <div style="font-weight: bold; margin-bottom: 8px;">${name}</div>
            <div>省份: ${province}</div>
            <div>旅游收入: ${income} 亿元</div>
            <div>潜力评分: ${score} 分</div>
            <div>古建筑: ${buildings} 座/处</div>
          </div>
        `;
      }
    },
    legend: {
      data: ['历史文化名城', '普通城市'],
      top: 10,
      textStyle: { color: '#8B7355' }
    },
    grid: {
      left: '10%',
      right: '15%',
      bottom: '10%',
      top: '15%'
    },
    xAxis: {
      type: 'value',
      name: '旅游收入（亿元）',
      nameLocation: 'middle',
      nameGap: 30,
      nameTextStyle: { color: '#8B7355' },
      axisLabel: { color: '#8B7355' },
      axisLine: { lineStyle: { color: '#D4C4A8' } },
      splitLine: { lineStyle: { color: '#F5F0E6' } }
    },
    yAxis: {
      type: 'value',
      name: '开发潜力评分',
      nameTextStyle: { color: '#8B7355' },
      axisLabel: { color: '#8B7355' },
      axisLine: { lineStyle: { color: '#D4C4A8' } },
      splitLine: { lineStyle: { color: '#F5F0E6' } },
      min: 5,
      max: 10
    },
    series: [
      {
        name: '城市分布',
        type: 'scatter',
        data: data,
        symbolSize: (val: number[]) => Math.sqrt(val[2]) * 8,
        itemStyle: {
          opacity: 0.8,
          borderColor: '#fff',
          borderWidth: 2
        },
        emphasis: {
          itemStyle: {
            opacity: 1,
            shadowBlur: 10,
            shadowColor: 'rgba(0,0,0,0.3)'
          }
        }
      }
    ]
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <ReactECharts option={option} style={{ height: '400px' }} />
      <div className="mt-4 flex items-center justify-center gap-6 text-sm text-ancient-brown/70">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-ancient-gold"></span>
          <span>历史文化名城</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-ancient-brown"></span>
          <span>普通城市</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full border-2 border-ancient-brown/30"></span>
          <span>气泡大小 = 古建筑数量</span>
        </div>
      </div>
    </div>
  );
}

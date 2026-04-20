'use client';

import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { bridgesData } from '@/lib/data/bridges';
import { allBuildings } from '@/lib/data/database';

export function BridgeDwellingTimelineChart() {
  const data = useMemo(() => {
    // 按朝代统计
    const dynastyStats: Record<string, { bridges: number; dwellings: number; year: number }> = {};
    
    // 处理桥梁数据
    bridgesData.forEach(bridge => {
      if (!dynastyStats[bridge.dynasty]) {
        dynastyStats[bridge.dynasty] = { bridges: 0, dwellings: 0, year: bridge.buildYear };
      }
      dynastyStats[bridge.dynasty].bridges++;
    });
    
    // 处理民居数据 - 使用 type 字段判断
    const dwellings = allBuildings.filter(b => b.type === 'dwelling');
    dwellings.forEach((dwelling: any) => {
      const dynasty = dwelling.dynasty + '朝';
      if (!dynastyStats[dynasty]) {
        dynastyStats[dynasty] = { bridges: 0, dwellings: 0, year: dwelling.buildYear };
      }
      dynastyStats[dynasty].dwellings++;
    });
    
    // 按时间顺序排列
    const dynastyOrder = [
      { name: '秦朝', year: -200 },
      { name: '汉朝', year: 0 },
      { name: '隋朝', year: 600 },
      { name: '唐朝', year: 700 },
      { name: '北宋', year: 1000 },
      { name: '南宋', year: 1150 },
      { name: '元朝', year: 1300 },
      { name: '明朝', year: 1400 },
      { name: '清朝', year: 1700 },
    ];
    
    return dynastyOrder
      .filter(d => dynastyStats[d.name])
      .map(d => ({
        dynasty: d.name,
        bridges: dynastyStats[d.name].bridges,
        dwellings: dynastyStats[d.name].dwellings,
        total: dynastyStats[d.name].bridges + dynastyStats[d.name].dwellings
      }));
  }, []);

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any[]) => {
        const dynasty = params[0].name;
        const bridges = params.find(p => p.seriesName === '古桥梁')?.value || 0;
        const dwellings = params.find(p => p.seriesName === '古民居')?.value || 0;
        return `
          <div style="padding: 8px;">
            <div style="font-weight: bold; margin-bottom: 8px;">${dynasty}</div>
            <div>古桥梁: ${bridges} 座</div>
            <div>古民居: ${dwellings} 处</div>
            <div style="margin-top: 8px; color: #999;">总计: ${bridges + dwellings}</div>
          </div>
        `;
      }
    },
    legend: {
      data: ['古桥梁', '古民居'],
      top: 10,
      textStyle: { color: '#8B7355' }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: data.map(d => d.dynasty),
      axisLabel: {
        color: '#8B7355',
        fontSize: 12
      },
      axisLine: { lineStyle: { color: '#D4C4A8' } }
    },
    yAxis: {
      type: 'value',
      name: '数量',
      nameTextStyle: { color: '#8B7355' },
      axisLabel: { color: '#8B7355' },
      axisLine: { lineStyle: { color: '#D4C4A8' } },
      splitLine: { lineStyle: { color: '#F5F0E6' } }
    },
    series: [
      {
        name: '古桥梁',
        type: 'bar',
        stack: 'total',
        data: data.map(d => d.bridges),
        itemStyle: { color: '#C9A961' },
        barWidth: '50%'
      },
      {
        name: '古民居',
        type: 'bar',
        stack: 'total',
        data: data.map(d => d.dwellings),
        itemStyle: { color: '#8B7355' },
        barWidth: '50%'
      }
    ]
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <ReactECharts option={option} style={{ height: '350px' }} />
    </div>
  );
}

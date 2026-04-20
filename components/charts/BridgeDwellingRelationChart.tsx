'use client';

import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { bridgesData } from '@/lib/data/bridges';
import { allBuildings, Bridge, Dwelling } from '@/lib/data/database';
import { citiesData } from '@/lib/data/cities';

export function BridgeDwellingRelationChart() {
  const data = useMemo(() => {
    // 从 allBuildings 中分离桥梁和民居
    const dwellingsData = allBuildings.filter(b => 'material' in b && !('length' in b)) as Dwelling[];
    
    // 按省份统计桥梁和民居数量
    const provinceStats: Record<string, { bridges: number; dwellings: number; cities: string[] }> = {};
    
    bridgesData.forEach(bridge => {
      const province = bridge.location.province;
      if (!provinceStats[province]) {
        provinceStats[province] = { bridges: 0, dwellings: 0, cities: [] };
      }
      provinceStats[province].bridges++;
      if (!provinceStats[province].cities.includes(bridge.location.city)) {
        provinceStats[province].cities.push(bridge.location.city);
      }
    });
    
    dwellingsData.forEach(dwelling => {
      const province = dwelling.location.province;
      if (!provinceStats[province]) {
        provinceStats[province] = { bridges: 0, dwellings: 0, cities: [] };
      }
      provinceStats[province].dwellings++;
      if (!provinceStats[province].cities.includes(dwelling.location.city)) {
        provinceStats[province].cities.push(dwelling.location.city);
      }
    });
    
    // 转换为数组并排序
    return Object.entries(provinceStats)
      .map(([province, stats]) => ({
        province,
        bridges: stats.bridges,
        dwellings: stats.dwellings,
        total: stats.bridges + stats.dwellings,
        cities: stats.cities.length
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 10);
  }, []);

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any[]) => {
        const province = params[0].name;
        const bridges = params.find(p => p.seriesName === '古桥梁')?.value || 0;
        const dwellings = params.find(p => p.seriesName === '古民居')?.value || 0;
        const item = data.find(d => d.province === province);
        return `
          <div style="padding: 8px;">
            <div style="font-weight: bold; margin-bottom: 8px;">${province}</div>
            <div>古桥梁: ${bridges} 座</div>
            <div>古民居: ${dwellings} 处</div>
            <div style="margin-top: 8px; color: #999;">涉及城市: ${item?.cities || 0} 个</div>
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
      data: data.map(d => d.province),
      axisLabel: {
        color: '#8B7355',
        rotate: 30,
        fontSize: 11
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

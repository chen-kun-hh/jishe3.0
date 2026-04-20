'use client';

import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { citiesData } from '@/lib/data/cities';

export function DevelopmentSuggestionsChart() {
  const data = useMemo(() => {
    // 按开发建议类型分类城市
    const categories = {
      '基础待建': citiesData.filter(c => c.tourismIncome < 200 && c.potentialScore > 6),
      '提升空间': citiesData.filter(c => c.tourismIncome >= 200 && c.tourismIncome < 500 && c.potentialScore > 6),
      '优化运营': citiesData.filter(c => c.tourismIncome >= 500 && c.tourismIncome < 1000 && c.potentialScore > 6),
    };

    return [
      {
        name: '基础待建',
        value: categories['基础待建'].length,
        cities: categories['基础待建'].map(c => c.name).join('、'),
        itemStyle: { color: '#E8D4C4' },
        description: '旅游收入低，需基础设施投入'
      },
      {
        name: '提升空间',
        value: categories['提升空间'].length,
        cities: categories['提升空间'].map(c => c.name).join('、'),
        itemStyle: { color: '#C9A961' },
        description: '有一定基础，需提升品质'
      },
      {
        name: '优化运营',
        value: categories['优化运营'].length,
        cities: categories['优化运营'].map(c => c.name).join('、'),
        itemStyle: { color: '#8B7355' },
        description: '发展较好，需优化运营'
      }
    ];
  }, []);

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        return `
          <div style="padding: 8px; max-width: 300px;">
            <div style="font-weight: bold; margin-bottom: 8px;">${params.name}</div>
            <div style="margin-bottom: 4px;">${params.data.description}</div>
            <div style="color: #999; font-size: 12px; margin-top: 8px;">
              涉及城市: ${params.data.cities || '无'}
            </div>
          </div>
        `;
      }
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: true,
          formatter: '{b}\n{c}个城市',
          color: '#8B7355',
          fontSize: 13
        },
        labelLine: {
          show: true,
          lineStyle: { color: '#D4C4A8' }
        },
        data: data
      }
    ]
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <ReactECharts option={option} style={{ height: '350px' }} />
    </div>
  );
}

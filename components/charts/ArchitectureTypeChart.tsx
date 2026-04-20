'use client';

import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { bridgesData } from '@/lib/data/bridges';
import { allBuildings } from '@/lib/data/database';

export function ArchitectureTypeChart() {
  const data = useMemo(() => {
    // 统计桥梁类型 - 使用 type 字段
    const bridgeTypes: Record<string, number> = {};
    bridgesData.forEach(bridge => {
      const typeMap: Record<string, string> = {
        'arch': '拱桥',
        'beam': '梁桥',
        'floating': '浮桥',
        'suspension': '悬索桥',
        'covered': '廊桥',
        'pavilion': '亭桥'
      };
      const typeName = typeMap[bridge.type] || '其他桥梁';
      bridgeTypes[typeName] = (bridgeTypes[typeName] || 0) + 1;
    });

    // 统计民居类型 - 使用 icon 字段
    const dwellingTypes: Record<string, number> = {};
    const dwellings = allBuildings.filter(b => b.type === 'dwelling');
    dwellings.forEach((dwelling: any) => {
      const typeMap: Record<string, string> = {
        'courtyard': '四合院',
        'tulou': '土楼',
        'stilt': '吊脚楼',
        'cave': '窑洞',
        'yurt': '蒙古包',
        'hui': '徽派民居',
        'waterside': '水乡民居',
        'enclosed': '围屋',
        'tower': '碉楼'
      };
      const typeName = typeMap[dwelling.icon] || '其他民居';
      dwellingTypes[typeName] = (dwellingTypes[typeName] || 0) + 1;
    });

    return {
      bridgeData: Object.entries(bridgeTypes).map(([name, value]) => ({ name, value })),
      dwellingData: Object.entries(dwellingTypes).map(([name, value]) => ({ name, value }))
    };
  }, []);

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)'
    },
    legend: {
      show: false
    },
    series: [
      {
        name: '古桥梁',
        type: 'pie',
        radius: ['30%', '50%'],
        center: ['25%', '45%'],
        data: data.bridgeData,
        label: {
          show: true,
          formatter: '{b}\n{c}',
          fontSize: 11,
          color: '#8B7355'
        },
        itemStyle: {
          borderRadius: 5,
          borderColor: '#fff',
          borderWidth: 2
        }
      },
      {
        name: '古民居',
        type: 'pie',
        radius: ['30%', '50%'],
        center: ['75%', '45%'],
        data: data.dwellingData,
        label: {
          show: true,
          formatter: '{b}\n{c}',
          fontSize: 11,
          color: '#8B7355'
        },
        itemStyle: {
          borderRadius: 5,
          borderColor: '#fff',
          borderWidth: 2
        }
      }
    ],
    color: ['#C9A961', '#8B7355', '#D4C4A8', '#A0926D', '#B8A88A', '#E8D4C4', '#D4B896', '#9B8B6B']
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <div className="flex justify-center gap-16 mb-4">
        <span className="text-sm font-medium text-ancient-brown">古桥梁类型</span>
        <span className="text-sm font-medium text-ancient-brown">古民居类型</span>
      </div>
      <ReactECharts option={option} style={{ height: '280px' }} />
    </div>
  );
}

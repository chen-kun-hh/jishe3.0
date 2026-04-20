'use client';

import React, { useMemo } from 'react';
import ReactECharts from 'echarts-for-react';
import { bridgesData } from '@/lib/data/bridges';
import { allBuildings } from '@/lib/data/database';

export function RegionalDistributionChart() {
  const data = useMemo(() => {
    // 按地区统计
    const regionStats: Record<string, { bridges: number; dwellings: number }> = {};
    
    // 地区映射
    const getRegion = (province: string) => {
      const north = ['北京市', '天津市', '河北省', '山西省', '内蒙古自治区'];
      const northeast = ['辽宁省', '吉林省', '黑龙江省'];
      const east = ['上海市', '江苏省', '浙江省', '安徽省', '福建省', '江西省', '山东省'];
      const central = ['河南省', '湖北省', '湖南省'];
      const south = ['广东省', '广西壮族自治区', '海南省'];
      const southwest = ['重庆市', '四川省', '贵州省', '云南省', '西藏自治区'];
      const northwest = ['陕西省', '甘肃省', '青海省', '宁夏回族自治区', '新疆维吾尔自治区'];
      
      if (north.includes(province)) return '华北地区';
      if (northeast.includes(province)) return '东北地区';
      if (east.includes(province)) return '华东地区';
      if (central.includes(province)) return '华中地区';
      if (south.includes(province)) return '华南地区';
      if (southwest.includes(province)) return '西南地区';
      if (northwest.includes(province)) return '西北地区';
      return '其他地区';
    };
    
    // 处理桥梁数据
    bridgesData.forEach(bridge => {
      const region = getRegion(bridge.location.province);
      if (!regionStats[region]) {
        regionStats[region] = { bridges: 0, dwellings: 0 };
      }
      regionStats[region].bridges++;
    });
    
    // 处理民居数据 - 使用 type 字段判断
    const dwellings = allBuildings.filter(b => b.type === 'dwelling');
    dwellings.forEach((dwelling: any) => {
      const region = getRegion(dwelling.location.province);
      if (!regionStats[region]) {
        regionStats[region] = { bridges: 0, dwellings: 0 };
      }
      regionStats[region].dwellings++;
    });
    
    return Object.entries(regionStats)
      .map(([region, stats]) => ({
        name: region,
        value: stats.bridges + stats.dwellings,
        bridges: stats.bridges,
        dwellings: stats.dwellings
      }))
      .sort((a, b) => b.value - a.value);
  }, []);

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        return `
          <div style="padding: 8px;">
            <div style="font-weight: bold; margin-bottom: 8px;">${params.name}</div>
            <div>古桥梁: ${params.data.bridges} 座</div>
            <div>古民居: ${params.data.dwellings} 处</div>
            <div style="margin-top: 8px; color: #999;">总计: ${params.value}</div>
          </div>
        `;
      }
    },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center',
      textStyle: { color: '#8B7355' }
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['40%', '50%'],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: true,
          formatter: '{b}\n{c}处',
          color: '#8B7355',
          fontSize: 12
        },
        labelLine: {
          show: true,
          lineStyle: { color: '#D4C4A8' }
        },
        data: data,
        color: ['#C9A961', '#8B7355', '#D4C4A8', '#A0926D', '#B8A88A', '#E8D4C4', '#F5F0E6']
      }
    ]
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <ReactECharts option={option} style={{ height: '350px' }} />
    </div>
  );
}

'use client';

import ReactECharts from 'echarts-for-react';
import { bridgesData } from '@/lib/data/bridges';
import { BRIDGE_TYPE_MAP, BridgeType } from '@/types/bridge';

interface BubbleChartProps {
  data?: Array<{
    name: string;
    province: string;
    count: number;
    type: string;
    coordinates: [number, number];
  }>;
}

export function BubbleChart({ data }: BubbleChartProps) {
  // 按省份和类型统计桥梁数量
  const processData = () => {
    if (data) return data;

    const provinceTypeCount: Record<string, Record<string, number>> = {};
    const provinceCoordinates: Record<string, [number, number]> = {};

    bridgesData.forEach(bridge => {
      const province = bridge.location.province;
      const type = bridge.type;

      if (!provinceTypeCount[province]) {
        provinceTypeCount[province] = {};
        provinceCoordinates[province] = bridge.location.coordinates;
      }
      if (!provinceTypeCount[province][type]) {
        provinceTypeCount[province][type] = 0;
      }
      provinceTypeCount[province][type]++;
    });

    const result = [];
    for (const [province, types] of Object.entries(provinceTypeCount)) {
      for (const [type, count] of Object.entries(types)) {
        result.push({
          name: province,
          province,
          count,
          type: BRIDGE_TYPE_MAP[type as BridgeType],
          coordinates: provinceCoordinates[province],
        });
      }
    }

    return result;
  };

  const chartData = processData();

  // 获取唯一的类型列表
  const types = Array.from(new Set(chartData.map(d => d.type)));
  const typeColors: Record<string, string> = {
    '拱桥': '#8B4513',
    '梁桥': '#2F4F4F',
    '索桥': '#4682B4',
    '浮桥': '#20B2AA',
  };

  const option = {
    title: {
      text: '各省份桥梁类型分布',
      subtext: '气泡大小表示桥梁数量',
      left: 'center',
      top: 10,
      textStyle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2C1810',
      },
    },
    tooltip: {
      trigger: 'item',
      formatter: function(params: any) {
        return `
          <div style="padding: 8px;">
            <strong>${params.data.name}</strong><br/>
            类型: ${params.data.type}<br/>
            数量: ${params.data.count}座
          </div>
        `;
      },
      backgroundColor: 'rgba(245, 245, 220, 0.95)',
      borderColor: '#8B4513',
      textStyle: {
        color: '#2C1810',
      },
    },
    legend: {
      data: types,
      bottom: 10,
      textStyle: {
        color: '#2C1810',
      },
    },
    grid: {
      left: '10%',
      right: '10%',
      top: '20%',
      bottom: '15%',
    },
    xAxis: {
      type: 'value',
      name: '经度',
      nameLocation: 'middle',
      nameGap: 30,
      splitLine: {
        lineStyle: {
          type: 'dashed',
          color: '#8B4513',
          opacity: 0.2,
        },
      },
      axisLabel: {
        color: '#2C1810',
      },
    },
    yAxis: {
      type: 'value',
      name: '纬度',
      nameLocation: 'middle',
      nameGap: 40,
      splitLine: {
        lineStyle: {
          type: 'dashed',
          color: '#8B4513',
          opacity: 0.2,
        },
      },
      axisLabel: {
        color: '#2C1810',
      },
    },
    series: types.map(type => {
      const typeData = chartData.filter(d => d.type === type);
      return {
        name: type,
        type: 'scatter',
        symbolSize: function(val: any) {
          // val 是 value 数组 [lng, lat, count]
          const count = val && val[2] ? val[2] : 5;
          return Math.sqrt(count) * 15;
        },
        data: typeData.map(d => ({
          name: d.name,
          value: [d.coordinates[0], d.coordinates[1], d.count],
          type: d.type,
          count: d.count,
        })),
        itemStyle: {
          color: typeColors[type] || '#666',
          opacity: 0.8,
          shadowBlur: 10,
          shadowColor: 'rgba(0, 0, 0, 0.3)',
        },
        emphasis: {
          focus: 'series',
          itemStyle: {
            opacity: 1,
            shadowBlur: 20,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      };
    }),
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

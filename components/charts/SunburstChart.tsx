'use client';

import ReactECharts from 'echarts-for-react';
import { bridgesData } from '@/lib/data/bridges';
import { BRIDGE_TYPE_MAP } from '@/types/bridge';

// 项目主题色 - 加深版本
const THEME_COLORS = [
  '#6B5A45',  // 深棕色
  '#B8954A',  // 深金色
  '#8B7355',  // 主棕色
  '#A08060',  // 赭石色
  '#7A6A4A',  // 深棕褐色
  '#5C4D3A',  // 暗棕色
  '#9B8B6B',  // 深棕黄
  '#8A6B4A',  // 深赭色
];

export function SunburstChart() {
  // 构建旭日图数据并添加颜色
  const buildHierarchyData = () => {
    const typeGroups: Record<string, Record<string, number>> = {};
    
    bridgesData.forEach(bridge => {
      const type = BRIDGE_TYPE_MAP[bridge.type];
      const subType = bridge.subType;
      
      if (!typeGroups[type]) {
        typeGroups[type] = {};
      }
      if (!typeGroups[type][subType]) {
        typeGroups[type][subType] = 0;
      }
      typeGroups[type][subType]++;
    });

    return Object.entries(typeGroups).map(([typeName, subTypes], typeIndex) => {
      const baseColor = THEME_COLORS[typeIndex % THEME_COLORS.length];
      return {
        name: typeName,
        itemStyle: {
          color: baseColor,
        },
        children: Object.entries(subTypes).map(([subTypeName, count], subIndex) => {
          // 子节点使用同一色系但不同深浅
          return {
            name: subTypeName,
            value: count,
            itemStyle: {
              color: baseColor,
            },
          };
        }),
      };
    });
  };

  const option = {
    title: {
      text: '古桥梁类型分布',
      subtext: '按结构和形式分类',
      left: 'center',
      top: 10,
      textStyle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2C1810',
      },
      subtextStyle: {
        fontSize: 12,
        color: '#8B4513',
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
    series: [
      {
        type: 'sunburst',
        data: buildHierarchyData(),
        radius: [0, '90%'],
        center: ['50%', '55%'],
        sort: undefined,
        emphasis: {
          focus: 'ancestor',
        },
        levels: [
          {},
          {
            r0: '0%',
            r: '35%',
            itemStyle: {
              borderWidth: 2,
              borderColor: '#F5F5DC',
            },
            label: {
              rotate: 'tangential',
              fontSize: 14,
              fontWeight: 'bold',
              color: '#F5F5DC',
            },
          },
          {
            r0: '35%',
            r: '70%',
            itemStyle: {
              borderWidth: 2,
              borderColor: '#F5F5DC',
            },
            label: {
              align: 'right',
              fontSize: 12,
              color: '#F5F5DC',
            },
          },
          {
            r0: '70%',
            r: '90%',
            label: {
              position: 'outside',
              padding: 3,
              silent: false,
              fontSize: 11,
              color: '#2C1810',
            },
            itemStyle: {
              borderWidth: 3,
              borderColor: '#F5F5DC',
            },
          },
        ],
      },
    ],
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

'use client';

import { useState, useMemo, useEffect } from 'react';
import ReactECharts from 'echarts-for-react';
import { DWELLING_TYPE_MAP, DwellingType } from '@/types/dwelling';
import { MapPin, X, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

// 本地备用地图数据
const CHINA_MAP_FALLBACK = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": { "name": "中国" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [[[73, 18], [135, 18], [135, 54], [73, 54], [73, 18]]]
      }
    }
  ]
};

// 古民居数据
const dwellingsData = [
  {
    id: 'dwelling_001',
    name: '北京四合院',
    type: 'courtyard' as DwellingType,
    location: { province: '北京市', city: '北京市', coordinates: [116.4074, 39.9042] },
    culturalValue: 9,
    description: '北京四合院是中国传统民居的典型代表',
  },
  {
    id: 'dwelling_002',
    name: '平遥古城民居',
    type: 'courtyard' as DwellingType,
    location: { province: '山西省', city: '晋中市', coordinates: [112.176, 37.201] },
    culturalValue: 9,
    description: '平遥古城内的明清民居建筑群',
  },
  {
    id: 'dwelling_003',
    name: '乔家大院',
    type: 'courtyard' as DwellingType,
    location: { province: '山西省', city: '晋中市', coordinates: [112.435, 37.412] },
    culturalValue: 10,
    description: '清代商业金融资本家乔致庸的宅院',
  },
  {
    id: 'dwelling_004',
    name: '王家大院',
    type: 'courtyard' as DwellingType,
    location: { province: '山西省', city: '晋中市', coordinates: [111.77, 36.85] },
    culturalValue: 9,
    description: '华夏民居第一宅',
  },
  {
    id: 'dwelling_005',
    name: '福建土楼（永定）',
    type: 'tulou' as DwellingType,
    location: { province: '福建省', city: '龙岩市', coordinates: [116.732, 24.723] },
    culturalValue: 10,
    description: '世界文化遗产，客家建筑瑰宝',
  },
  {
    id: 'dwelling_006',
    name: '福建土楼（南靖）',
    type: 'tulou' as DwellingType,
    location: { province: '福建省', city: '漳州市', coordinates: [117.357, 24.513] },
    culturalValue: 10,
    description: '田螺坑土楼群，四菜一汤',
  },
  {
    id: 'dwelling_007',
    name: '西江千户苗寨',
    type: 'stilt' as DwellingType,
    location: { province: '贵州省', city: '黔东南州', coordinates: [108.172, 26.496] },
    culturalValue: 9,
    description: '世界最大的苗族聚居村寨',
  },
  {
    id: 'dwelling_008',
    name: '凤凰古城吊脚楼',
    type: 'stilt' as DwellingType,
    location: { province: '湖南省', city: '湘西州', coordinates: [109.6, 27.95] },
    culturalValue: 8,
    description: '沱江边的苗族吊脚楼群',
  },
  {
    id: 'dwelling_009',
    name: '程阳八寨',
    type: 'stilt' as DwellingType,
    location: { province: '广西壮族自治区', city: '柳州市', coordinates: [109.6, 25.9] },
    culturalValue: 9,
    description: '侗族吊脚楼与风雨桥',
  },
  {
    id: 'dwelling_010',
    name: '延安窑洞',
    type: 'cave' as DwellingType,
    location: { province: '陕西省', city: '延安市', coordinates: [109.489, 36.585] },
    culturalValue: 8,
    description: '黄土高原特有的民居形式',
  },
  {
    id: 'dwelling_011',
    name: '榆林窑洞',
    type: 'cave' as DwellingType,
    location: { province: '陕西省', city: '榆林市', coordinates: [109.741, 38.29] },
    culturalValue: 7,
    description: '陕北窑洞建筑群',
  },
  {
    id: 'dwelling_012',
    name: '呼伦贝尔蒙古包',
    type: 'yurt' as DwellingType,
    location: { province: '内蒙古自治区', city: '呼伦贝尔市', coordinates: [119.765, 49.215] },
    culturalValue: 8,
    description: '草原游牧民族的传统居所',
  },
  {
    id: 'dwelling_013',
    name: '锡林郭勒蒙古包',
    type: 'yurt' as DwellingType,
    location: { province: '内蒙古自治区', city: '锡林郭勒盟', coordinates: [116.048, 43.933] },
    culturalValue: 8,
    description: '典型草原蒙古包聚落',
  },
  {
    id: 'dwelling_014',
    name: '徽州古村落',
    type: 'courtyard' as DwellingType,
    location: { province: '安徽省', city: '黄山市', coordinates: [118.315, 29.865] },
    culturalValue: 10,
    description: '宏村、西递等徽派建筑',
  },
  {
    id: 'dwelling_015',
    name: '丽江古城',
    type: 'courtyard' as DwellingType,
    location: { province: '云南省', city: '丽江市', coordinates: [100.233, 26.872] },
    culturalValue: 9,
    description: '纳西族传统民居',
  },
];

interface DwellingMapProps {
  height?: string;
}

export function DwellingMap({ height = '600px' }: DwellingMapProps) {
  const [selectedDwelling, setSelectedDwelling] = useState<typeof dwellingsData[0] | null>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const [mapLoaded, setMapLoaded] = useState(false);

  // 筛选民居
  const filteredDwellings = useMemo(() => {
    return dwellingsData.filter(dwelling => {
      return filterType === 'all' || dwelling.type === filterType;
    });
  }, [filterType]);

  // 加载中国地图数据
  useEffect(() => {
    const loadChinaMap = async () => {
      try {
        const echarts = await import('echarts');
        
        // 检查是否已经注册过
        if (echarts.getMap('china')) {
          setMapLoaded(true);
          return;
        }
        
        // 快速检测网络（800ms超时）
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 800);
        
        try {
          await fetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json', {
            method: 'HEAD',
            signal: controller.signal,
          });
          clearTimeout(timeoutId);
          
          // 网络可用，尝试加载完整地图（2秒超时）
          const fetchController = new AbortController();
          const fetchTimeoutId = setTimeout(() => fetchController.abort(), 2000);
          
          const response = await fetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json', {
            signal: fetchController.signal,
          });
          clearTimeout(fetchTimeoutId);
          
          if (response.ok) {
            const chinaJson = await response.json();
            echarts.registerMap('china', chinaJson);
          } else {
            // 使用备用数据
            echarts.registerMap('china', CHINA_MAP_FALLBACK as any);
          }
        } catch {
          clearTimeout(timeoutId);
          // 网络不可用，直接使用备用数据
          echarts.registerMap('china', CHINA_MAP_FALLBACK as any);
        }
        
        setMapLoaded(true);
      } catch (error) {
        console.error('加载地图数据失败:', error);
        setMapLoaded(true); // 即使失败也显示地图
      }
    };
    loadChinaMap();
  }, []);

  // 准备地图数据
  const mapData = useMemo(() => {
    return filteredDwellings.map(dwelling => ({
      name: dwelling.location.province,
      value: [
        dwelling.location.coordinates[0],
        dwelling.location.coordinates[1],
        dwelling.culturalValue,
      ],
      dwelling: dwelling,
    }));
  }, [filteredDwellings]);

  const dwellingTypes = ['all', 'courtyard', 'tulou', 'stilt', 'cave', 'yurt'];

  const typeColors: Record<string, string> = {
    'courtyard': '#8B4513',
    'tulou': '#DAA520',
    'stilt': '#4682B4',
    'cave': '#8B7355',
    'yurt': '#20B2AA',
  };

  const option = {
    backgroundColor: '#f5f5dc',
    title: {
      text: '中国古民居分布图',
      subtext: `共 ${filteredDwellings.length} 处古民居`,
      left: 'center',
      top: 10,
      textStyle: {
        color: '#2C1810',
        fontSize: 18,
        fontWeight: 'bold',
      },
      subtextStyle: {
        color: '#8B4513',
      },
    },
    graphic: {
      type: 'text',
      left: 10,
      bottom: 10,
      style: {
        text: '审图号：GS(2024)0650号',
        fontSize: 10,
        fill: '#666',
      },
    },
    tooltip: {
      trigger: 'item',
      formatter: function(params: any) {
        if (params.data && params.data.dwelling) {
          const dwelling = params.data.dwelling;
          return `
            <div style="padding: 8px; max-width: 250px;">
              <strong style="font-size: 14px; color: #8B4513;">${dwelling.name}</strong><br/>
              <div style="margin-top: 4px; color: #666;">
                位置: ${dwelling.location.province} ${dwelling.location.city}<br/>
                类型: ${DWELLING_TYPE_MAP[dwelling.type as DwellingType]}
              </div>
            </div>
          `;
        }
        return params.name;
      },
      backgroundColor: 'rgba(245, 245, 220, 0.95)',
      borderColor: '#8B4513',
      textStyle: {
        color: '#2C1810',
      },
    },
    legend: {
      data: Object.values(DWELLING_TYPE_MAP),
      left: 'center',
      bottom: 10,
      textStyle: {
        color: '#2C1810',
      },
    },
    geo: {
      map: 'china',
      roam: true,
      zoom: 1.2,
      center: [105, 36],
      label: {
        show: true,
        color: '#2C1810',
        fontSize: 10,
      },
      itemStyle: {
        areaColor: '#e8dcc8',
        borderColor: '#8B4513',
        borderWidth: 1,
      },
      emphasis: {
        label: {
          show: true,
          color: '#2C1810',
        },
        itemStyle: {
          areaColor: '#d4c4a8',
        },
      },
    },
    series: Object.entries(DWELLING_TYPE_MAP).map(([type, name]) => ({
      name: name,
      type: 'scatter',
      coordinateSystem: 'geo',
      data: mapData.filter((d: any) => d.dwelling.type === type),
      symbolSize: function(val: any) {
        return val[2] * 3;
      },
      label: { show: false },
      itemStyle: {
        color: typeColors[type] || '#666',
        shadowBlur: 10,
        shadowColor: 'rgba(0, 0, 0, 0.3)',
      },
      emphasis: {
        scale: true,
        label: {
          show: true,
          formatter: function(params: any) {
            return params.data.dwelling.name;
          },
          position: 'top',
          backgroundColor: 'rgba(245, 245, 220, 0.9)',
          padding: [4, 8],
          borderRadius: 4,
          color: '#2C1810',
        },
      },
    })),
  };

  const onChartClick = (params: any) => {
    if (params.data && params.data.dwelling) {
      setSelectedDwelling(params.data.dwelling);
    }
  };

  if (!mapLoaded) {
    return (
      <div 
        className="relative w-full rounded-xl overflow-hidden shadow-lg flex items-center justify-center bg-ancient-light"
        style={{ height }}
      >
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-ancient-brown/30 border-t-ancient-brown rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-ancient-brown">正在加载地图数据...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full rounded-xl overflow-hidden shadow-lg" style={{ height }}>
      {/* 地图 */}
      <ReactECharts
        option={option}
        style={{ width: '100%', height: '100%' }}
        opts={{ renderer: 'canvas' }}
        onEvents={{
          click: onChartClick,
        }}
      />

      {/* 筛选器 */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-xs">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-ancient-brown" />
          <span className="font-semibold text-ancient-dark">筛选条件</span>
        </div>
        
        <div className="space-y-3">
          <div>
            <label className="text-xs text-ancient-brown/70 mb-1 block">民居类型</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-3 py-1.5 text-sm rounded-md border border-ancient-brown/20 bg-white focus:outline-none focus:ring-2 focus:ring-ancient-brown/30"
            >
              <option value="all">全部类型</option>
              {dwellingTypes.filter(t => t !== 'all').map(type => (
                <option key={type} value={type}>
                  {DWELLING_TYPE_MAP[type as DwellingType]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-ancient-brown/10">
          <p className="text-xs text-ancient-brown/60">
            显示 {filteredDwellings.length} / {dwellingsData.length} 处民居
          </p>
        </div>
      </div>

      {/* 详情卡片 */}
      {selectedDwelling && (
        <div className="absolute top-4 right-4 w-80 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl overflow-hidden max-h-[calc(100%-2rem)] overflow-y-auto">
          <div className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-lg text-ancient-dark">{selectedDwelling.name}</h3>
                <p className="text-sm text-ancient-brown">{selectedDwelling.location.province} · {selectedDwelling.location.city}</p>
              </div>
              <button
                onClick={() => setSelectedDwelling(null)}
                className="p-1 hover:bg-ancient-brown/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-ancient-brown" />
              </button>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-ancient-brown/70">类型</span>
                <span className="font-medium text-ancient-dark">
                  {DWELLING_TYPE_MAP[selectedDwelling.type]}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ancient-brown/70">位置</span>
                <span className="font-medium text-ancient-dark">
                  {selectedDwelling.location.province} {selectedDwelling.location.city}
                </span>
              </div>
            </div>

            <p className="mt-3 text-sm text-ancient-dark/80 leading-relaxed">
              {selectedDwelling.description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

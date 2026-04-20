'use client';

import { useState, useMemo } from 'react';
import { ChinaMapBase } from './ChinaMapBase';
import { bridgesData } from '@/lib/data/bridges';
import { BRIDGE_TYPE_MAP, STATUS_MAP, Bridge, Status } from '@/types/bridge';
import { X, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BridgeMapProps {
  height?: string;
}

const STATUS_COLORS: Record<Status, string> = {
  intact: '#22c55e',
  restoring: '#eab308',
  ruins: '#6b7280',
  destroyed: '#dc2626',
};

const STATUS_NAMES: Record<Status, string> = {
  intact: '保存完好',
  restoring: '修缮中',
  ruins: '遗址',
  destroyed: '已损毁',
};

export function BridgeMap({ height = '600px' }: BridgeMapProps) {
  const [selectedBridge, setSelectedBridge] = useState<Bridge | null>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredBridges = useMemo(() => {
    return bridgesData.filter(bridge => {
      const typeMatch = filterType === 'all' || bridge.type === filterType;
      const statusMatch = filterStatus === 'all' || bridge.status === filterStatus;
      return typeMatch && statusMatch;
    });
  }, [filterType, filterStatus]);

  const mapData = useMemo(() => {
    return filteredBridges.map(bridge => ({
      name: bridge.location.province,
      value: [
        bridge.location.coordinates[0],
        bridge.location.coordinates[1],
        bridge.culturalValue,
      ],
      bridge,
    }));
  }, [filteredBridges]);

  const option = useMemo(() => ({
    backgroundColor: '#f5f5dc',
    title: {
      text: '中国古桥梁分布图',
      subtext: `共 ${filteredBridges.length} 座古桥梁`,
      left: 'center',
      top: 10,
      textStyle: { color: '#2C1810', fontSize: 18, fontWeight: 'bold' },
      subtextStyle: { color: '#8B4513' },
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
      formatter: (params: any) => {
        if (params.data?.bridge) {
          const bridge = params.data.bridge as Bridge;
          return `
            <div style="padding: 8px; max-width: 250px;">
              <strong style="font-size: 14px; color: #8B4513;">${bridge.name}</strong><br/>
              <div style="margin-top: 4px; color: #666;">
                位置: ${bridge.location.province} ${bridge.location.city}<br/>
                类型: ${BRIDGE_TYPE_MAP[bridge.type]}<br/>
                年代: ${bridge.dynasty}
              </div>
            </div>
          `;
        }
        return params.name;
      },
      backgroundColor: 'rgba(245, 245, 220, 0.95)',
      borderColor: '#8B4513',
      textStyle: { color: '#2C1810' },
    },
    legend: {
      data: Object.values(STATUS_NAMES),
      left: 'center',
      bottom: 10,
      textStyle: { color: '#2C1810' },
    },
    geo: {
      map: 'china',
      roam: true,
      zoom: 1.2,
      center: [105, 36],
      label: { show: true, color: '#2C1810', fontSize: 10 },
      itemStyle: { areaColor: '#e8dcc8', borderColor: '#8B4513', borderWidth: 1 },
      emphasis: {
        label: { show: true, color: '#2C1810' },
        itemStyle: { areaColor: '#d4c4a8' },
      },
    },
    series: (['intact', 'restoring', 'ruins', 'destroyed'] as Status[]).map(status => ({
      name: STATUS_NAMES[status],
      type: 'scatter',
      coordinateSystem: 'geo',
      data: mapData.filter((d: any) => d.bridge.status === status),
      symbolSize: (val: any) => val[2] * 3,
      label: { show: false },
      itemStyle: {
        color: STATUS_COLORS[status],
        shadowBlur: 10,
        shadowColor: 'rgba(0, 0, 0, 0.3)',
      },
      emphasis: {
        scale: true,
        label: {
          show: true,
          formatter: (params: any) => params.data.bridge.name,
          position: 'top',
          backgroundColor: 'rgba(245, 245, 220, 0.9)',
          padding: [4, 8],
          borderRadius: 4,
          color: '#2C1810',
        },
      },
    })),
  }), [filteredBridges.length, mapData]);

  const handleChartClick = (params: any) => {
    if (params.data?.bridge) {
      setSelectedBridge(params.data.bridge);
    }
  };

  return (
    <div className="relative w-full rounded-xl overflow-hidden shadow-lg" style={{ height }}>
      <ChinaMapBase option={option} height="100%" onClick={handleChartClick} />

      {/* Filter Panel */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg max-w-xs">
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-4 h-4 text-ancient-brown" />
          <span className="font-semibold text-ancient-dark">筛选条件</span>
        </div>
        
        <div className="space-y-3">
          <div>
            <label className="text-xs text-ancient-brown/70 mb-1 block">桥梁类型</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-3 py-1.5 text-sm rounded-md border border-ancient-brown/20 bg-white focus:outline-none focus:ring-2 focus:ring-ancient-brown/30"
            >
              <option value="all">全部类型</option>
              {Object.entries(BRIDGE_TYPE_MAP).map(([type, name]) => (
                <option key={type} value={type}>{name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="text-xs text-ancient-brown/70 mb-1 block">现存状态</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-1.5 text-sm rounded-md border border-ancient-brown/20 bg-white focus:outline-none focus:ring-2 focus:ring-ancient-brown/30"
            >
              <option value="all">全部状态</option>
              {Object.entries(STATUS_MAP).map(([status, name]) => (
                <option key={status} value={status}>{name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-ancient-brown/10">
          <p className="text-xs text-ancient-brown/60">
            显示 {filteredBridges.length} / {bridgesData.length} 座桥梁
          </p>
        </div>
      </div>

      {/* Detail Card */}
      {selectedBridge && (
        <div className="absolute top-4 right-4 w-80 bg-white/95 backdrop-blur-sm rounded-lg shadow-xl overflow-hidden max-h-[calc(100%-2rem)] overflow-y-auto">
          <div className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-lg text-ancient-dark">{selectedBridge.name}</h3>
                <p className="text-sm text-ancient-brown">{selectedBridge.location.province} · {selectedBridge.location.city}</p>
              </div>
              <button
                onClick={() => setSelectedBridge(null)}
                className="p-1 hover:bg-ancient-brown/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-ancient-brown" />
              </button>
            </div>
            
            <div className="space-y-2 text-sm">
              <InfoRow label="类型" value={`${BRIDGE_TYPE_MAP[selectedBridge.type]} · ${selectedBridge.subType}`} />
              <InfoRow 
                label="建造年代" 
                value={`${selectedBridge.dynasty}（${selectedBridge.buildYear > 0 ? selectedBridge.buildYear : `前${Math.abs(selectedBridge.buildYear)}`}年）`} 
              />
              <InfoRow label="长度" value={`${selectedBridge.length}米`} />
              <InfoRow label="材料" value={selectedBridge.material} />
              <div className="flex justify-between">
                <span className="text-ancient-brown/70">状态</span>
                <StatusBadge status={selectedBridge.status} />
              </div>
            </div>

            <p className="mt-3 text-sm text-ancient-dark/80 leading-relaxed">
              {selectedBridge.description}
            </p>

            <div className="mt-4 pt-3 border-t border-ancient-brown/10 flex gap-4">
              <ValueBadge label="旅游价值" value={selectedBridge.tourismValue} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Sub-components
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-ancient-brown/70">{label}</span>
      <span className="font-medium text-ancient-dark">{value}</span>
    </div>
  );
}

function StatusBadge({ status }: { status: Status }) {
  const colors = {
    intact: 'text-green-600',
    restoring: 'text-yellow-600',
    ruins: 'text-gray-600',
    destroyed: 'text-red-600',
  };
  return <span className={cn("font-medium", colors[status])}>{STATUS_MAP[status]}</span>;
}

function ValueBadge({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex-1 text-center">
      <p className="text-xs text-ancient-brown/70">{label}</p>
      <p className="text-lg font-bold text-ancient-gold">{value}/10</p>
    </div>
  );
}

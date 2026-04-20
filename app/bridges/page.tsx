'use client';

import { Suspense, lazy, useState } from 'react';
import { bridgesData, getBridgeStats } from '@/lib/data/bridges';
import { BRIDGE_TYPE_MAP, STATUS_MAP } from '@/types/bridge';
import { LoadingSpinner } from '@/components/common';
import { Building2, MapPin, Calendar, Shield, ChevronDown, ChevronUp } from 'lucide-react';

// 懒加载重量级组件
const BridgeMap = lazy(() => import('@/components/map/BridgeMap').then(m => ({ default: m.BridgeMap })));
const SunburstChart = lazy(() => import('@/components/charts/SunburstChart').then(m => ({ default: m.SunburstChart })));
const TimelineChart = lazy(() => import('@/components/charts/TimelineChart').then(m => ({ default: m.TimelineChart })));
const StatusPieChart = lazy(() => import('@/components/charts/StatusPieChart').then(m => ({ default: m.StatusPieChart })));

// 桥梁列表项组件（可展开）
function BridgeListItem({ bridge }: { bridge: typeof bridgesData[0] }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <tr className="hover:bg-ancient-brown/5 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <td className="px-4 py-3">
          <p className="font-medium text-ancient-dark">{bridge.name}</p>
          <p className="text-xs text-ancient-brown/60">{bridge.subType}</p>
        </td>
        <td className="px-4 py-3 text-sm text-ancient-brown/80">
          {bridge.location.province}<br />
          <span className="text-xs">{bridge.location.city}</span>
        </td>
        <td className="px-4 py-3 text-sm text-ancient-brown/80">
          {BRIDGE_TYPE_MAP[bridge.type]}
        </td>
        <td className="px-4 py-3 text-sm text-ancient-brown/80">
          {bridge.dynasty}<br />
          <span className="text-xs">
            {bridge.buildYear > 0 ? `${bridge.buildYear}年` : `前${Math.abs(bridge.buildYear)}年`}
          </span>
        </td>
        <td className="px-4 py-3">
          <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
            bridge.status === 'intact' ? 'bg-green-100 text-green-700' :
            bridge.status === 'restoring' ? 'bg-yellow-100 text-yellow-700' :
            bridge.status === 'ruins' ? 'bg-gray-100 text-gray-700' :
            'bg-red-100 text-red-700'
          }`}>
            {STATUS_MAP[bridge.status]}
          </span>
        </td>
        <td className="px-4 py-3">
          <button
            className="p-1 hover:bg-ancient-brown/10 rounded transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
          >
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-ancient-brown" />
            ) : (
              <ChevronDown className="w-5 h-5 text-ancient-brown" />
            )}
          </button>
        </td>
      </tr>
      {isExpanded && (
        <tr>
          <td colSpan={6} className="px-4 py-4 bg-ancient-cream/30">
            <BridgeDetailContent bridge={bridge} />
          </td>
        </tr>
      )}
    </>
  );
}

// 桥梁详情内容组件
function BridgeDetailContent({ bridge }: { bridge: typeof bridgesData[0] }) {
  const [isImageOpen, setIsImageOpen] = useState(false);

  return (
    <div className="text-sm text-ancient-brown/80">
      {/* 图片展示 */}
      {bridge.images && bridge.images.length > 0 && (
        <div className="mb-4">
          <div
            className="relative w-full h-64 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity"
            onClick={() => setIsImageOpen(true)}
          >
            <img
              src={bridge.images[0]}
              alt={bridge.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity">
              <span className="text-white text-sm font-medium">点击查看大图</span>
            </div>
          </div>
        </div>
      )}

      {/* 图片预览弹窗 */}
      {isImageOpen && bridge.images && bridge.images.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setIsImageOpen(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            <img
              src={bridge.images[0]}
              alt={bridge.name}
              className="w-full h-full object-contain rounded-lg"
            />
            <button
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors"
              onClick={() => setIsImageOpen(false)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* 基础信息 */}
      <div className="mb-4 p-4 bg-white rounded-lg">
        <h4 className="font-bold text-ancient-dark mb-2">基本信息</h4>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div><span className="text-ancient-brown/60">长度：</span>{bridge.length}米</div>
          <div><span className="text-ancient-brown/60">材料：</span>{bridge.material}</div>
          <div><span className="text-ancient-brown/60">旅游价值：</span>{bridge.tourismValue}/10</div>
        </div>
      </div>

      {/* 简介 */}
      <div className="mb-4">
        <p className="leading-relaxed">{bridge.description}</p>
      </div>

      {/* 详细章节（如果有） */}
      {bridge.detailInfo && bridge.detailInfo.sections && (
        <div className="space-y-4">
          {bridge.detailInfo.sections.map((section, index) => (
            <div key={index} className="p-4 bg-white rounded-lg">
              <h4 className="font-bold text-ancient-dark mb-2 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-ancient-brown"></span>
                {section.title}
              </h4>
              <div className="text-ancient-brown/80 leading-relaxed whitespace-pre-line">
                {section.content}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function BridgesPage() {
  const stats = getBridgeStats();

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title">中国古代桥梁</h1>
          <p className="section-subtitle">
            探索中国古代桥梁的建筑之美，了解不同类型桥梁的分布、年代和保存状况
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-ancient-brown/10 flex items-center justify-center">
                <Building2 className="w-5 h-5 text-ancient-brown" />
              </div>
              <div>
                <p className="stat-value text-2xl">{stats.total}</p>
                <p className="stat-label">古桥梁总数</p>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-ancient-gold/20 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-ancient-gold" />
              </div>
              <div>
                <p className="stat-value text-2xl">{Object.keys(stats.provinceCount).length}</p>
                <p className="stat-label">覆盖省份</p>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="stat-value text-2xl">{Object.keys(stats.dynastyCount).length}</p>
                <p className="stat-label">历史朝代</p>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="stat-value text-2xl">{stats.statusCount.intact || 0}</p>
                <p className="stat-label">保存完好</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">分布地图</h2>
          <Suspense fallback={<LoadingSpinner text="加载地图中..." height="600px" />}>
            <BridgeMap height="600px" />
          </Suspense>
        </div>

        {/* Charts Grid - 三列布局减少留白 */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div>
            <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">类型分布</h2>
            <Suspense fallback={<LoadingSpinner text="加载图表中..." height="350px" />}>
              <SunburstChart />
            </Suspense>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">年代分布</h2>
            <Suspense fallback={<LoadingSpinner text="加载图表中..." height="350px" />}>
              <TimelineChart />
            </Suspense>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">现存状态</h2>
            <Suspense fallback={<LoadingSpinner text="加载图表中..." height="350px" />}>
              <StatusPieChart />
            </Suspense>
          </div>
        </div>

        {/* Bridge Types Info */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">桥梁类型介绍</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {Object.entries(BRIDGE_TYPE_MAP).map(([type, name]) => {
              const count = stats.typeCount[type] || 0;
              return (
                <div key={type} className="card p-4">
                  <h3 className="font-bold text-ancient-dark mb-2">{name}</h3>
                  <p className="text-2xl font-bold text-ancient-brown">{count}座</p>
                  <p className="text-xs text-ancient-brown/60 mt-1">
                    占比 {((count / stats.total) * 100).toFixed(1)}%
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bridge List */}
        <div>
          <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">古桥梁列表</h2>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-ancient-brown/10">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-ancient-dark">名称</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-ancient-dark">位置</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-ancient-dark">类型</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-ancient-dark">年代</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-ancient-dark">状态</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-ancient-dark">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ancient-brown/10">
                  {bridgesData.map((bridge) => (
                    <BridgeListItem key={bridge.id} bridge={bridge} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

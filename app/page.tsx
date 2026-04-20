'use client';

import { Suspense, lazy, useState } from 'react';
import { bridgesData, getBridgeStats } from '@/lib/data/bridges';
import { citiesData, getHiddenGemCities } from '@/lib/data/cities';
import { LoadingSpinner } from '@/components/common';
import { BRIDGE_TYPE_MAP } from '@/types/bridge';
import { DynastyTimeline } from '@/components/timeline/DynastyTimeline';
import { TimelineMap } from '@/components/timeline/TimelineMap';
import { 
  Building2, 
  MapPin, 
  TrendingUp, 
  Star, 
  ArrowRight,
  Landmark,
  Compass
} from 'lucide-react';
import Link from 'next/link';

// 懒加载重量级组件
const BridgeMap = lazy(() => import('@/components/map/BridgeMap').then(m => ({ default: m.BridgeMap })));
const SunburstChart = lazy(() => import('@/components/charts/SunburstChart').then(m => ({ default: m.SunburstChart })));
const PotentialCitiesChart = lazy(() => import('@/components/charts/PotentialCitiesChart').then(m => ({ default: m.PotentialCitiesChart })));

export default function HomePage() {
  const bridgeStats = getBridgeStats();
  const hiddenGems = getHiddenGemCities();
  const totalCities = citiesData.length;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-b from-ancient-cream via-transparent to-ancient-cream" />
        
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ancient-brown/10 text-ancient-brown text-sm font-medium mb-6">
              <Landmark className="w-4 h-4" />
              <span>户牖镂空窥往昔,桥亭伫立话沧桑</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-ancient-dark font-serif mb-6 leading-tight">
              探索中华古建筑之美
              <span className="block text-gradient mt-2">发现文化潜力城市</span>
            </h1>
            
            <p className="text-lg md:text-xl text-ancient-brown/80 mb-8 leading-relaxed max-w-2xl mx-auto">
              通过数据可视化技术，展示中国古代桥梁、民居等建筑瑰宝的分布与价值，
              挖掘那些冷门但高价值的文化潜力城市。
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/bridges" className="btn-primary w-full sm:w-auto">
                <Building2 className="w-5 h-5 mr-2" />
                探索古桥梁
              </Link>
              <Link href="/analysis" className="btn-secondary w-full sm:w-auto">
                <TrendingUp className="w-5 h-5 mr-2" />
                数据分析
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-ancient-brown/10 bg-white/50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* 古桥梁数量 - 带悬浮提示 */}
            <div className="stat-card text-center group relative">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-ancient-brown/10 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-ancient-brown" />
              </div>
              <p className="stat-value">{bridgeStats.total}</p>
              <p className="stat-label">古桥梁数量</p>
              
              {/* 悬浮提示 */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 bg-white rounded-lg shadow-xl border border-ancient-brown/10 p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <p className="text-xs text-ancient-brown/70 mb-2 font-medium">代表性建筑</p>
                <div className="space-y-1.5">
                  {bridgesData.slice(0, 5).map((bridge) => (
                    <div key={bridge.id} className="flex justify-between items-center text-sm">
                      <span className="text-ancient-dark truncate flex-1">{bridge.name}</span>
                      <span className="text-ancient-brown/60 text-xs ml-2">{BRIDGE_TYPE_MAP[bridge.type]}</span>
                    </div>
                  ))}
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
              </div>
            </div>
            
            {/* 覆盖城市 - 带悬浮提示 */}
            <div className="stat-card text-center group relative">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-ancient-gold/20 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-ancient-gold" />
              </div>
              <p className="stat-value">{totalCities}</p>
              <p className="stat-label">覆盖城市</p>
              
              {/* 悬浮提示 */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-48 bg-white rounded-lg shadow-xl border border-ancient-brown/10 p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <p className="text-xs text-ancient-brown/70 mb-2 font-medium">主要城市</p>
                <div className="flex flex-wrap gap-1.5">
                  {citiesData.slice(0, 8).map((city) => (
                    <span key={city.name} className="px-2 py-0.5 text-xs bg-ancient-brown/10 text-ancient-brown rounded">
                      {city.name}
                    </span>
                  ))}
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
              </div>
            </div>
            
            {/* 潜力城市 - 带悬浮提示 */}
            <div className="stat-card text-center group relative">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-100 flex items-center justify-center">
                <Star className="w-6 h-6 text-green-600" />
              </div>
              <p className="stat-value">{hiddenGems.length}</p>
              <p className="stat-label">潜力城市</p>
              
              {/* 悬浮提示 */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-56 bg-white rounded-lg shadow-xl border border-ancient-brown/10 p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <p className="text-xs text-ancient-brown/70 mb-2 font-medium">高潜力城市</p>
                <div className="space-y-1.5">
                  {hiddenGems.slice(0, 5).map((city) => (
                    <div key={city.name} className="flex justify-between items-center text-sm">
                      <span className="text-ancient-dark">{city.name}</span>
                      <span className="text-green-600 text-xs">{city.potentialScore}分</span>
                    </div>
                  ))}
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
              </div>
            </div>
            
            {/* 桥梁类型 - 带悬浮提示 */}
            <div className="stat-card text-center group relative">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-blue-100 flex items-center justify-center">
                <Compass className="w-6 h-6 text-blue-600" />
              </div>
              <p className="stat-value">{Object.keys(bridgeStats.typeCount).length}</p>
              <p className="stat-label">桥梁类型</p>
              
              {/* 悬浮提示 */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-52 bg-white rounded-lg shadow-xl border border-ancient-brown/10 p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <p className="text-xs text-ancient-brown/70 mb-2 font-medium">桥梁类型分布</p>
                <div className="space-y-1.5">
                  {Object.entries(bridgeStats.typeCount).map(([type, count]) => (
                    <div key={type} className="flex justify-between items-center text-sm">
                      <span className="text-ancient-dark">{BRIDGE_TYPE_MAP[type as keyof typeof BRIDGE_TYPE_MAP]}</span>
                      <span className="text-blue-600 text-xs font-medium">{count}座</span>
                    </div>
                  ))}
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Map Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">建筑演变时间轴</h2>
            <p className="section-subtitle">
              拖动滑块或播放动画，观看中国古代建筑从萌芽到鼎盛的演变历程
            </p>
          </div>
          
          <Suspense fallback={<LoadingSpinner text="加载地图中..." height="700px" />}>
            <TimelineMap height="700px" />
          </Suspense>
        </div>
      </section>

      {/* Charts Section */}
      <section className="py-16 bg-white/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">数据可视化分析</h2>
            <p className="section-subtitle mx-auto">
              通过多种图表形式，深入了解古建筑的类型分布和年代特征
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Suspense fallback={<LoadingSpinner text="加载图表中..." height="400px" />}>
              <SunburstChart />
            </Suspense>
            <Suspense fallback={<LoadingSpinner text="加载图表中..." height="400px" />}>
              <PotentialCitiesChart />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Hidden Gems Section */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">冷门但高价值的文化潜力城市</h2>
            <p className="section-subtitle mx-auto">
              这些城市拥有丰富的古建筑资源，但旅游收入相对较低，具有巨大的开发潜力
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {hiddenGems.slice(0, 6).map((city) => (
              <div key={city.name} className="card card-hover p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-ancient-dark font-serif">{city.name}</h3>
                    <p className="text-sm text-ancient-brown/70">{city.province}</p>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-ancient-gold/20 text-ancient-gold text-sm font-semibold">
                    {city.potentialScore}分
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-ancient-brown/70">古建筑数量</span>
                    <span className="font-medium">{city.bridgeCount + city.dwellingCount}座</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ancient-brown/70">旅游收入</span>
                    <span className="font-medium">{city.tourismIncome}亿元</span>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-ancient-brown/10">
                  <p className="text-xs text-ancient-brown/60 mb-2">著名景点</p>
                  <div className="flex flex-wrap gap-2">
                    {city.famousSites.slice(0, 3).map((site) => (
                      <span 
                        key={site}
                        className="px-2 py-1 text-xs rounded-md bg-ancient-brown/10 text-ancient-brown"
                      >
                        {site}
                      </span>
                    ))}
                  </div>
                </div>
                
                {city.isHistoricCity && (
                  <div className="mt-3 flex items-center gap-1 text-ancient-gold">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-xs font-medium">历史文化名城</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Link href="/analysis" className="btn-primary">
              查看更多潜力城市
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Dynasty Timeline Section */}
      <section className="py-16 bg-white/30">
        <div className="container">
          <DynastyTimeline />
        </div>
      </section>
    </div>
  );
}

'use client';

import { Suspense, lazy } from 'react';
import { LoadingSpinner } from '@/components/common';
import { Clock, MapPin, Building2, TrendingUp } from 'lucide-react';

// 懒加载图表组件
const BridgeDwellingTimelineChart = lazy(() => import('@/components/charts/BridgeDwellingTimelineChart').then(m => ({ default: m.BridgeDwellingTimelineChart })));
const RegionalDistributionChart = lazy(() => import('@/components/charts/RegionalDistributionChart').then(m => ({ default: m.RegionalDistributionChart })));
const DwellingConstructionChart = lazy(() => import('@/components/charts/DwellingConstructionChart').then(m => ({ default: m.DwellingConstructionChart })));

export default function BridgesDwellingsPage() {
  return (
    <div className="min-h-screen py-8">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title">桥连古居</h1>
          <p className="section-subtitle">
            通过可视化图表探索古桥梁与古民居的时空关系，揭示中国古代建筑的发展脉络与地域特征
          </p>
        </div>

        {/* 第一行：时间演变 + 区域分布 */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* 时间演变图 */}
          <div>
            <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4 flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              历代建筑数量演变
            </h2>
            <Suspense fallback={<LoadingSpinner text="加载图表中..." height="350px" />}>
              <BridgeDwellingTimelineChart />
            </Suspense>
            <div className="mt-4 p-4 bg-ancient-cream rounded-lg">
              <p className="text-sm text-ancient-brown/80">
                <span className="font-medium">关键洞察：</span>
                宋代是古建筑的繁荣期，桥梁与民居建设同步发展；明清时期民居数量显著增长，反映了社会经济的稳定发展。
              </p>
            </div>
          </div>

          {/* 区域分布图 */}
          <div>
            <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4 flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              七大区域分布对比
            </h2>
            <Suspense fallback={<LoadingSpinner text="加载图表中..." height="350px" />}>
              <RegionalDistributionChart />
            </Suspense>
            <div className="mt-4 p-4 bg-ancient-cream rounded-lg">
              <p className="text-sm text-ancient-brown/80">
                <span className="font-medium">关键洞察：</span>
                华东地区古建筑资源最为丰富，这与历史上经济重心南移密切相关；华北地区以桥梁为主，反映了政治中心的交通需求。
              </p>
            </div>
          </div>
        </div>

        {/* 第二行：古民居建筑构造分析 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4 flex items-center">
            <Building2 className="w-5 h-5 mr-2" />
            古民居建筑构造与材料分析
          </h2>
          <p className="text-ancient-brown/70 mb-6">
            中国古民居因地制宜，根据不同地域的气候特点和资源条件，发展出各具特色的建筑构造和材料体系。
          </p>
          <Suspense fallback={<LoadingSpinner text="加载图表中..." height="400px" />}>
            <DwellingConstructionChart />
          </Suspense>
        </div>

        {/* 第三行：关联分析 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            桥居关联分析
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-ancient-dark mb-3">时间维度</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-ancient-gold"></div>
                  <span className="text-sm text-ancient-brown">隋唐：技术成熟期</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-ancient-brown"></div>
                  <span className="text-sm text-ancient-brown">宋元：发展繁荣期</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-ancient-cream border border-ancient-brown"></div>
                  <span className="text-sm text-ancient-brown">明清：风格定型期</span>
                </div>
              </div>
              <p className="text-xs text-ancient-brown/70 mt-4">
                桥梁与民居在同一时期呈现相似的技术特征和风格演变
              </p>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-ancient-dark mb-3">空间维度</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                  <span className="text-sm text-ancient-brown">水乡：桥多居少</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <span className="text-sm text-ancient-brown">山区：居多桥少</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-400"></div>
                  <span className="text-sm text-ancient-brown">平原：桥居均衡</span>
                </div>
              </div>
              <p className="text-xs text-ancient-brown/70 mt-4">
                地理环境决定了桥梁与民居的分布比例和功能需求
              </p>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-ancient-dark mb-3">功能维度</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🚶</span>
                  <span className="text-sm text-ancient-brown">交通连接</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">🏘️</span>
                  <span className="text-sm text-ancient-brown">聚落形成</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">💰</span>
                  <span className="text-sm text-ancient-brown">商贸发展</span>
                </div>
              </div>
              <p className="text-xs text-ancient-brown/70 mt-4">
                桥梁促进聚落形成，民居支撑商贸活动，两者相辅相成
              </p>
            </div>
          </div>
        </div>

        {/* 简要结论 */}
        <div className="card p-6">
          <h2 className="text-lg font-bold text-ancient-dark font-serif mb-4">核心发现</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-ancient-brown mb-2">技术共生</h4>
              <p className="text-sm text-ancient-brown/80 leading-relaxed">
                古桥梁与古民居在建造技术上相互借鉴，木构、石作、砖雕等工艺在两者中广泛应用，
                形成了统一的中国古代建筑技术体系。
              </p>
            </div>
            <div>
              <h4 className="font-medium text-ancient-brown mb-2">文化共融</h4>
              <p className="text-sm text-ancient-brown/80 leading-relaxed">
                桥梁不仅是交通设施，也是文化交流的纽带；民居不仅是居住场所，也是地方文化的载体。
                两者共同构成了中国传统建筑文化的完整图景。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

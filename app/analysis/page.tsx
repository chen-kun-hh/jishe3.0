'use client';

import { Suspense, lazy } from 'react';
import { citiesData, getHiddenGemCities, getPotentialCities } from '@/lib/data/cities';
import { bridgesData } from '@/lib/data/bridges';
import { allBuildings } from '@/lib/data/database';
import { BuildingSearch } from '@/components/search/BuildingSearch';
import { CityStrategyAnalysis } from '@/components/analysis/CityStrategyAnalysis';
import { LoadingSpinner } from '@/components/common';
import { Star, TrendingUp, MapPin, Building2, ArrowUpRight, Search, Lightbulb } from 'lucide-react';

// 懒加载图表组件
const PotentialCitiesChart = lazy(() => import('@/components/charts/PotentialCitiesChart').then(m => ({ default: m.PotentialCitiesChart })));
const StackedChart = lazy(() => import('@/components/charts/StackedChart').then(m => ({ default: m.StackedChart })));
const BridgeDwellingRelationChart = lazy(() => import('@/components/charts/BridgeDwellingRelationChart').then(m => ({ default: m.BridgeDwellingRelationChart })));
const CityDevelopmentPotentialChart = lazy(() => import('@/components/charts/CityDevelopmentPotentialChart').then(m => ({ default: m.CityDevelopmentPotentialChart })));
const DevelopmentSuggestionsChart = lazy(() => import('@/components/charts/DevelopmentSuggestionsChart').then(m => ({ default: m.DevelopmentSuggestionsChart })));

export default function AnalysisPage() {
  const potentialCities = getPotentialCities();
  const hiddenGems = getHiddenGemCities();
  
  // 统计数据
  const totalBridges = bridgesData.length;
  const totalCities = citiesData.length;
  const historicCities = citiesData.filter(c => c.isHistoricCity).length;
  const avgTourismIncome = citiesData.reduce((sum, c) => sum + c.tourismIncome, 0) / totalCities;

  return (
    <div className="min-h-screen py-8">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="section-title">数据分析</h1>
          <p className="section-subtitle">
            深入挖掘古建筑分布规律，发现文化潜力城市，为文化旅游开发提供数据支持
          </p>
        </div>

        {/* 建筑搜索区域 */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <Search className="w-6 h-6 text-ancient-gold" />
            <h2 className="text-2xl font-bold text-ancient-dark font-serif">
              古建筑数据库搜索
            </h2>
          </div>
          <p className="text-ancient-brown/70 mb-6">
            搜索中国古代桥梁和民居建筑，查看详细信息、地理位置和文化价值
          </p>
          <BuildingSearch />
        </div>

        {/* Key Insights */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="stat-card border-l-4 border-l-ancient-brown">
            <p className="stat-value">{hiddenGems.length}</p>
            <p className="stat-label">潜力城市数量</p>
            <p className="text-xs text-ancient-brown/60 mt-2">旅游收入&lt;1000亿且潜力分&gt;6</p>
          </div>
          
          <div className="stat-card border-l-4 border-l-ancient-gold">
            <p className="stat-value">{historicCities}</p>
            <p className="stat-label">历史文化名城</p>
            <p className="text-xs text-ancient-brown/60 mt-2">占比 {((historicCities/totalCities)*100).toFixed(0)}%</p>
          </div>
          
          <div className="stat-card border-l-4 border-l-blue-500">
            <p className="stat-value">{avgTourismIncome.toFixed(0)}亿</p>
            <p className="stat-label">平均旅游收入</p>
            <p className="text-xs text-ancient-brown/60 mt-2">所有城市平均值</p>
          </div>
          
          <div className="stat-card border-l-4 border-l-green-500">
            <p className="stat-value">{potentialCities[0]?.name}</p>
            <p className="stat-label">最具潜力城市</p>
            <p className="text-xs text-ancient-brown/60 mt-2">潜力评分 {potentialCities[0]?.potentialScore}分</p>
          </div>
        </div>

        {/* Main Charts */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">
              <TrendingUp className="inline-block w-5 h-5 mr-2" />
              文化潜力城市排名
            </h2>
            <Suspense fallback={<LoadingSpinner text="加载图表中..." height="400px" />}>
              <PotentialCitiesChart />
            </Suspense>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">
              <Building2 className="inline-block w-5 h-5 mr-2" />
              古建筑与旅游发展对比
            </h2>
            <Suspense fallback={<LoadingSpinner text="加载图表中..." height="400px" />}>
              <StackedChart />
            </Suspense>
          </div>
        </div>

        {/* 桥与民居关系分析 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">
            <Star className="inline-block w-5 h-5 mr-2 text-ancient-gold" />
            桥与古民居的共生关系
          </h2>
          <p className="text-ancient-brown/70 mb-6">
            通过分析各省份古桥梁与古民居的分布情况，揭示两者在地理空间上的共生关系，
            为文化旅游资源整合提供数据支撑。
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-ancient-dark mb-4">各省份古建筑资源分布</h3>
              <Suspense fallback={<LoadingSpinner text="加载图表中..." height="350px" />}>
                <BridgeDwellingRelationChart />
              </Suspense>
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-lg font-semibold text-ancient-dark mb-4">关键发现</h3>
              <div className="space-y-4">
                <div className="p-4 bg-ancient-cream rounded-lg">
                  <h4 className="font-medium text-ancient-dark mb-2">🌉 桥梁主导型省份</h4>
                  <p className="text-sm text-ancient-brown/80">
                    福建、江苏、浙江等省份古桥梁资源丰富，多为水乡地区，
                    桥梁是交通和商贸的重要载体，可重点发展桥梁文化游。
                  </p>
                </div>
                <div className="p-4 bg-ancient-cream rounded-lg">
                  <h4 className="font-medium text-ancient-dark mb-2">🏠 民居主导型省份</h4>
                  <p className="text-sm text-ancient-brown/80">
                    山西、陕西、云南等省份古民居资源丰富，多为聚族而居地区，
                    民居体现了地方建筑特色，可重点发展民居体验游。
                  </p>
                </div>
                <div className="p-4 bg-ancient-cream rounded-lg">
                  <h4 className="font-medium text-ancient-dark mb-2">⚖️ 均衡发展型省份</h4>
                  <p className="text-sm text-ancient-brown/80">
                    北京、河北等省份桥梁与民居资源相对均衡，
                    可整合两类资源，打造综合性文化旅游产品。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 城市分类发展策略分析 */}
        <div className="mb-8">
          <CityStrategyAnalysis cities={citiesData} />
        </div>

        {/* 城市开发潜力分析 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">
            <TrendingUp className="inline-block w-5 h-5 mr-2" />
            冷门城市开发潜力评估
          </h2>
          <p className="text-ancient-brown/70 mb-6">
            基于旅游收入与古建筑资源的比值分析，识别具有高开发潜力的冷门城市，
            为地方政府提供精准的开发建议。
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-ancient-dark mb-4">城市潜力分布矩阵</h3>
              <Suspense fallback={<LoadingSpinner text="加载图表中..." height="400px" />}>
                <CityDevelopmentPotentialChart />
              </Suspense>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-ancient-dark mb-4">开发策略分类</h3>
              <Suspense fallback={<LoadingSpinner text="加载图表中..." height="350px" />}>
                <DevelopmentSuggestionsChart />
              </Suspense>
            </div>
          </div>
        </div>

        {/* 重点推荐城市 */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-ancient-dark font-serif mb-4">
            <MapPin className="inline-block w-5 h-5 mr-2 text-red-500" />
            重点推荐开发城市
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {hiddenGems.slice(0, 6).map((city, index) => (
              <div key={city.name} className="card p-5 relative overflow-hidden border-l-4 border-l-ancient-gold">
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-ancient-gold text-white flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                
                <h3 className="text-lg font-bold text-ancient-dark font-serif">{city.name}</h3>
                <p className="text-sm text-ancient-brown/70 mb-3">{city.province}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-ancient-brown/60">潜力评分</span>
                    <span className="font-bold text-ancient-gold">{city.potentialScore}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ancient-brown/60">古建筑</span>
                    <span>{city.bridgeCount + city.dwellingCount} 座/处</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ancient-brown/60">旅游收入</span>
                    <span>{city.tourismIncome} 亿元</span>
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t border-ancient-brown/10">
                  <p className="text-xs text-ancient-brown/60 mb-1">核心资源</p>
                  <p className="text-sm text-ancient-brown/80 line-clamp-2">
                    {city.famousSites.slice(0, 3).join('、')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Analysis Report */}
        <div className="card p-8">
          <h2 className="text-xl font-bold text-ancient-dark font-serif mb-6">数据分析报告与开发建议</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-ancient-dark mb-2">1. 桥与民居的共生关系</h3>
              <p className="text-ancient-brown/80 leading-relaxed">
                通过可视化分析发现，古桥梁与古民居在地理分布上呈现明显的共生特征。水乡地区（如福建、江苏、浙江）
                以桥梁资源为主，反映了历史上商贸发达、交通便利的特点；而黄土高原和西南地区（如山西、陕西、云南）
                以民居资源为主，体现了聚族而居、因地制宜的居住文化。建议地方政府根据资源禀赋，
                选择差异化的文化旅游发展路径。
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-ancient-dark mb-2">2. 冷门城市开发潜力评估</h3>
              <p className="text-ancient-brown/80 leading-relaxed">
                基于旅游收入与古建筑资源的比值分析，我们识别出{hiddenGems.length}个具有高开发潜力的冷门城市。
                这些城市可分为三类：基础待建型（旅游收入&lt;200亿）、提升空间型（200-500亿）、优化运营型（500-1000亿）。
                针对不同类型城市，应制定差异化的开发策略，避免同质化竞争。
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold text-ancient-dark mb-2">3. 经济发展建议</h3>
              <div className="grid md:grid-cols-3 gap-4 mt-4">
                <div className="p-4 bg-ancient-cream rounded-lg">
                  <h4 className="font-medium text-ancient-dark mb-2">💡 基础待建型城市</h4>
                  <p className="text-sm text-ancient-brown/80">
                    重点完善交通基础设施，建设游客服务中心，
                    打造核心景点，提升城市可进入性和接待能力。
                  </p>
                </div>
                <div className="p-4 bg-ancient-cream rounded-lg">
                  <h4 className="font-medium text-ancient-dark mb-2">📈 提升空间型城市</h4>
                  <p className="text-sm text-ancient-brown/80">
                    整合桥与民居资源，设计精品旅游线路，
                    开发文创产品，提升游客体验和消费深度。
                  </p>
                </div>
                <div className="p-4 bg-ancient-cream rounded-lg">
                  <h4 className="font-medium text-ancient-dark mb-2">🎯 优化运营型城市</h4>
                  <p className="text-sm text-ancient-brown/80">
                    运用数字化技术提升管理效率，
                    拓展国际旅游市场，打造世界级文化旅游品牌。
                  </p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-ancient-dark mb-2">4. 数据来源与方法论</h3>
              <p className="text-ancient-brown/80 leading-relaxed text-sm">
                本分析基于{bridgesData.length}座古桥梁和{allBuildings.filter(b => !('length' in b)).length}处古民居的数据，
                涵盖{citiesData.length}个主要城市。潜力评分计算公式为：
                （古建筑数量 / 旅游收入）× 1000 × 历史文化名城系数（1.2）。
                通过可视化图表直观展示桥与民居的关系，为地方政府制定文化旅游发展策略提供数据支撑。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

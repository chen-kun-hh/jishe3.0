'use client';

import { useMemo } from 'react';
import { City } from '@/types/city';
import { developmentStrategies, groupCitiesByType } from '@/lib/data/cityStrategies';
import { 
  Flag, 
  Anchor, 
  Landmark, 
  Users, 
  Lightbulb,
  TrendingUp,
  MapPin,
  Building2
} from 'lucide-react';

interface CityStrategyAnalysisProps {
  cities: City[];
}

const typeIcons = {
  red_culture: Flag,
  maritime: Anchor,
  world_heritage: Landmark,
  ethnic: Users,
  general: Lightbulb,
};

const typeColors = {
  red_culture: 'bg-red-50 border-red-200 text-red-800',
  maritime: 'bg-blue-50 border-blue-200 text-blue-800',
  world_heritage: 'bg-amber-50 border-amber-200 text-amber-800',
  ethnic: 'bg-green-50 border-green-200 text-green-800',
  general: 'bg-gray-50 border-gray-200 text-gray-800',
};

const typeBadgeColors = {
  red_culture: 'bg-red-100 text-red-700',
  maritime: 'bg-blue-100 text-blue-700',
  world_heritage: 'bg-amber-100 text-amber-700',
  ethnic: 'bg-green-100 text-green-700',
  general: 'bg-gray-100 text-gray-700',
};

export function CityStrategyAnalysis({ cities }: CityStrategyAnalysisProps) {
  // 只筛选高潜力城市（潜力分>6且旅游收入<1000），与数据分析页面保持一致
  const highPotentialCities = useMemo(() => {
    return cities.filter(city => city.potentialScore > 6 && city.tourismIncome < 1000);
  }, [cities]);

  const groupedCities = useMemo(() => groupCitiesByType(highPotentialCities), [highPotentialCities]);

  // 只显示有城市的类型
  const activeTypes = useMemo(() => {
    return Object.entries(groupedCities)
      .filter(([_, cities]) => cities.length > 0)
      .map(([type]) => type as keyof typeof developmentStrategies);
  }, [groupedCities]);

  return (
    <div className="space-y-8">
      {/* 标题 */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-ancient-dark font-serif mb-2">
          城市发展策略分析
        </h2>
        <p className="text-ancient-brown/70">
          基于城市资源特征，提供差异化发展建议
        </p>
      </div>

      {/* 策略类型概览 */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {activeTypes.map((type) => {
          const strategy = developmentStrategies[type];
          const Icon = typeIcons[type];
          const cityCount = groupedCities[type].length;
          const avgScore = groupedCities[type].reduce((sum, c) => sum + c.potentialScore, 0) / cityCount;

          return (
            <div 
              key={type}
              className={`p-4 rounded-xl border-2 ${typeColors[type]} hover:shadow-lg transition-shadow`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${typeBadgeColors[type]}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold">{strategy.typeName}</h3>
                  <p className="text-xs opacity-70">{cityCount}个城市</p>
                </div>
              </div>
              <p className="text-sm opacity-80 mb-3">{strategy.description}</p>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4" />
                <span>平均潜力分: {avgScore.toFixed(1)}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 各类型详细建议 */}
      <div className="space-y-6">
        {activeTypes.map((type) => {
          const strategy = developmentStrategies[type];
          const Icon = typeIcons[type];
          const typeCities = groupedCities[type];

          return (
            <div key={type} className="card overflow-hidden">
              {/* 头部 */}
              <div className={`p-4 border-b ${typeColors[type]}`}>
                <div className="flex items-center gap-3">
                  <Icon className="w-6 h-6" />
                  <h3 className="text-xl font-bold">{strategy.typeName}</h3>
                </div>
                <p className="mt-1 text-sm opacity-80">{strategy.description}</p>
              </div>

              <div className="p-4 grid md:grid-cols-2 gap-6">
                {/* 发展建议 */}
                <div>
                  <h4 className="font-semibold text-ancient-dark mb-3 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-ancient-gold" />
                    发展建议
                  </h4>
                  <ul className="space-y-2">
                    {strategy.suggestions.map((suggestion, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-ancient-brown/80">
                        <span className="w-5 h-5 rounded-full bg-ancient-gold/20 text-ancient-gold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <span>{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 代表城市 */}
                <div>
                  <h4 className="font-semibold text-ancient-dark mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-ancient-gold" />
                    代表城市
                  </h4>
                  <div className="space-y-2">
                    {typeCities.slice(0, 3).map((city) => (
                      <div 
                        key={city.name}
                        className="flex items-center justify-between p-2 bg-ancient-cream/50 rounded-lg"
                      >
                        <div className="flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-ancient-brown/60" />
                          <span className="font-medium text-ancient-dark">{city.name}</span>
                          <span className="text-xs text-ancient-brown/60">{city.province}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="text-ancient-brown/70">
                            古建{city.bridgeCount + city.dwellingCount}座
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-ancient-gold/20 text-ancient-gold text-xs font-semibold">
                            {city.potentialScore}分
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 总结 */}
      <div className="bg-ancient-brown/5 rounded-xl p-6 text-center">
        <h3 className="font-bold text-ancient-dark mb-2">差异化发展，避免同质化竞争</h3>
        <p className="text-sm text-ancient-brown/70 max-w-2xl mx-auto">
          每个城市都有其独特的文化基因，通过科学分类和精准定位，
          可以实现资源的最优配置，让每一座文化城市都找到属于自己的发展道路。
        </p>
      </div>
    </div>
  );
}

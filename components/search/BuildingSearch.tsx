'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Building2,
  Home,
  MapPin,
  Calendar,
  Star,
  Globe,
  X,
  Filter,
} from 'lucide-react';
import { Building, Bridge, Dwelling } from '@/lib/data/database';

// 建筑图标组件
const BuildingIcon = ({ type, icon }: { type: string; icon: string }) => {
  const iconClass = "w-6 h-6";
  
  if (type === 'bridge') {
    return <Building2 className={iconClass} />;
  }
  return <Home className={iconClass} />;
};

// 建筑卡片组件
const BuildingCard = ({ building }: { building: Building }) => {
  const isBridge = building.type === 'bridge';
  const bridge = building as Bridge;
  const dwelling = building as Dwelling;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white rounded-2xl shadow-lg border border-ancient-brown/10 overflow-hidden hover:shadow-xl transition-shadow"
    >
      {/* 头部 */}
      <div
        className="p-4 text-white"
        style={{ backgroundColor: building.color }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <BuildingIcon type={building.type} icon={building.icon} />
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif">{building.name}</h3>
              <p className="text-white/80 text-sm">{building.subType}</p>
            </div>
          </div>
          <div className="text-right">
            <span className="px-3 py-1 rounded-full bg-white/20 text-sm">
              {building.dynasty}
            </span>
          </div>
        </div>
      </div>

      {/* 内容 */}
      <div className="p-4">
        {/* 描述 */}
        <p className="text-sm text-ancient-brown/70 mb-4 line-clamp-2">
          {building.description}
        </p>

        {/* 信息网格 */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-ancient-gold" />
            <span className="text-ancient-brown/80">{building.location.province}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 text-ancient-gold" />
            <span className="text-ancient-brown/80">{building.buildYear}年</span>
          </div>
          {isBridge && bridge.length && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-ancient-gold font-bold">长</span>
              <span className="text-ancient-brown/80">{bridge.length}米</span>
            </div>
          )}
          {!isBridge && dwelling.area && (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-ancient-gold font-bold">面积</span>
              <span className="text-ancient-brown/80">{dwelling.area}㎡</span>
            </div>
          )}
        </div>

        {/* 世界遗产标签 */}
        {building.isWorldHeritage && (
          <div className="flex items-center gap-1 mb-4">
            <Globe className="w-4 h-4 text-blue-500" />
            <span className="text-sm text-blue-600">世界遗产</span>
          </div>
        )}

        {/* 标签 */}
        <div className="flex flex-wrap gap-2">
          {building.tags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              className="px-2 py-1 rounded-full text-xs bg-ancient-cream text-ancient-brown"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// 主搜索组件
export function BuildingSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Building[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    bridges: 0,
    dwellings: 0,
    worldHeritage: 0,
  });

  // 获取统计数据
  useEffect(() => {
    fetch('/api/buildings?stats=true')
      .then((res) => res.json())
      .then((data) => setStats(data));
  }, []);

  // 搜索功能 - 只有输入查询时才搜索
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.trim()) {
        setLoading(true);
        try {
          const res = await fetch(`/api/buildings?q=${encodeURIComponent(query)}`);
          const data = await res.json();
          setResults(data.data || []);
        } catch (error) {
          console.error('搜索失败:', error);
        }
        setLoading(false);
      } else {
        // 空查询时清空结果，不显示任何数据
        setResults([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* 搜索头部 */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        {/* 统计信息 */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-ancient-dark">{stats.total}</p>
            <p className="text-sm text-ancient-brown/60">总建筑数</p>
          </div>
          <div className="w-px h-10 bg-ancient-brown/20" />
          <div className="text-center">
            <p className="text-2xl font-bold text-ancient-brown">{stats.bridges}</p>
            <p className="text-sm text-ancient-brown/60">古桥梁</p>
          </div>
          <div className="w-px h-10 bg-ancient-brown/20" />
          <div className="text-center">
            <p className="text-2xl font-bold text-ancient-gold">{stats.dwellings}</p>
            <p className="text-sm text-ancient-brown/60">古民居</p>
          </div>
          <div className="w-px h-10 bg-ancient-brown/20" />
          <div className="text-center">
            <p className="text-2xl font-bold text-blue-600">{stats.worldHeritage}</p>
            <p className="text-sm text-ancient-brown/60">世界遗产</p>
          </div>
        </div>

        {/* 搜索框 */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ancient-brown/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索建筑名称、朝代、省份或标签..."
            className="w-full pl-12 pr-12 py-4 rounded-xl border border-ancient-brown/20 focus:border-ancient-gold focus:ring-2 focus:ring-ancient-gold/20 outline-none transition-all text-ancient-dark"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-ancient-brown/10 flex items-center justify-center hover:bg-ancient-brown/20 transition-colors"
            >
              <X className="w-4 h-4 text-ancient-brown" />
            </button>
          )}
        </div>

        {/* 搜索提示 */}
        <div className="flex flex-wrap items-center gap-2 mt-4 text-sm text-ancient-brown/60">
          <span>热门搜索:</span>
          {['赵州桥', '四合院', '土楼', '徽派', '世界遗产'].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-3 py-1 rounded-full bg-ancient-cream hover:bg-ancient-brown/10 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* 搜索结果标题 - 只在有查询时显示 */}
      {query && (
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-ancient-dark font-serif">
            搜索结果 ({results.length})
          </h2>
          {loading && (
            <div className="flex items-center gap-2 text-ancient-brown/60">
              <div className="w-4 h-4 border-2 border-ancient-gold border-t-transparent rounded-full animate-spin" />
              <span className="text-sm">搜索中...</span>
            </div>
          )}
        </div>
      )}

      {/* 结果网格 - 只在有查询时显示 */}
      <AnimatePresence mode="popLayout">
        {query && results.length > 0 && (
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {results.map((building) => (
              <BuildingCard key={building.id} building={building} />
            ))}
          </motion.div>
        )}
        
        {query && results.length === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-white rounded-2xl border border-dashed border-ancient-brown/20"
          >
            <Search className="w-12 h-12 text-ancient-brown/30 mx-auto mb-3" />
            <p className="text-ancient-brown/50">
              未找到匹配的建筑
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

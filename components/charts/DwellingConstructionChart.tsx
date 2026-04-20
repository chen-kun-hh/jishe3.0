'use client';

import React from 'react';
import { Home, Mountain, Sun, Tent, Building2, Castle, Warehouse, Waves, Hammer, BrickWall, TreePine, MountainSnow } from 'lucide-react';

const dwellingTypes = [
  {
    name: '四合院',
    icon: Home,
    structure: '中轴对称，围合院落',
    materials: '青砖、灰瓦、木材',
    features: ['中轴对称', '围合院落', '青砖灰瓦', '木质结构'],
    climate: '温带季风',
    region: '华北地区',
    materialIcons: [BrickWall, TreePine]
  },
  {
    name: '徽派民居',
    icon: Building2,
    structure: '马头墙，天井院落',
    materials: '白墙、黑瓦、青砖',
    features: ['马头墙', '白墙黑瓦', '四水归堂', '精美三雕'],
    climate: '亚热带湿润',
    region: '安徽、江西',
    materialIcons: [BrickWall, Mountain]
  },
  {
    name: '土楼',
    icon: Castle,
    structure: '圆形或方形夯土建筑',
    materials: '夯土、木材、竹片',
    features: ['夯土墙', '聚族而居', '防御功能', '冬暖夏凉'],
    climate: '亚热带季风',
    region: '福建、广东',
    materialIcons: [Mountain, TreePine]
  },
  {
    name: '吊脚楼',
    icon: Mountain,
    structure: '依山而建，底层架空',
    materials: '木材、竹材、石材',
    features: ['底层架空', '依山而建', '通风防潮', '民族特色'],
    climate: '亚热带湿润',
    region: '西南山区',
    materialIcons: [TreePine, MountainSnow]
  },
  {
    name: '窑洞',
    icon: Sun,
    structure: '依山挖建，拱形结构',
    materials: '黄土、砖石',
    features: ['依山挖建', '冬暖夏凉', '节能环保', '因地制宜'],
    climate: '温带大陆性',
    region: '黄土高原',
    materialIcons: [Mountain, BrickWall]
  },
  {
    name: '蒙古包',
    icon: Tent,
    structure: '圆形可拆卸结构',
    materials: '毛毡、木材、绳索',
    features: ['可移动', '圆形结构', '适应游牧', '抵御风寒'],
    climate: '温带草原',
    region: '内蒙古草原',
    materialIcons: [Tent, TreePine]
  },
  {
    name: '围屋',
    icon: Warehouse,
    structure: '方形围合，防御性强',
    materials: '夯土、砖石、木材',
    features: ['围合布局', '防御功能', '聚族而居', '厚实墙体'],
    climate: '亚热带季风',
    region: '广东、福建',
    materialIcons: [BrickWall, Mountain]
  },
  {
    name: '水乡民居',
    icon: Waves,
    structure: '临水而建，粉墙黛瓦',
    materials: '青砖、石材、木材',
    features: ['临水布局', '粉墙黛瓦', '小桥流水', '精致园林'],
    climate: '亚热带湿润',
    region: '江南水乡',
    materialIcons: [BrickWall, TreePine]
  }
];

export function DwellingConstructionChart() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
      {dwellingTypes.map((dwelling) => {
        const Icon = dwelling.icon;
        return (
          <div key={dwelling.name} className="bg-white rounded-xl p-5 shadow-sm hover:shadow-lg transition-shadow border border-ancient-brown/10">
            {/* 标题和图标 */}
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-ancient-brown/10">
              <div className="w-12 h-12 rounded-xl bg-ancient-brown/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-ancient-brown" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ancient-dark font-serif">{dwelling.name}</h3>
                <p className="text-xs text-ancient-brown/60">{dwelling.region}</p>
              </div>
            </div>

            {/* 建筑结构 */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Hammer className="w-4 h-4 text-ancient-gold" />
                <span className="text-xs font-medium text-ancient-brown/70">建筑结构</span>
              </div>
              <p className="text-sm text-ancient-brown/80 pl-6">{dwelling.structure}</p>
            </div>

            {/* 主要材料 - 图标形式 */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <BrickWall className="w-4 h-4 text-ancient-gold" />
                <span className="text-xs font-medium text-ancient-brown/70">主要材料</span>
              </div>
              <div className="flex items-center gap-3 pl-6">
                {dwelling.materialIcons.map((MatIcon, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-lg bg-ancient-cream flex items-center justify-center mb-1">
                      <MatIcon className="w-4 h-4 text-ancient-brown" />
                    </div>
                  </div>
                ))}
                <span className="text-sm text-ancient-brown/80">{dwelling.materials}</span>
              </div>
            </div>

            {/* 建筑特色 - 标签形式 */}
            <div className="mb-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-4 h-4 rounded-full bg-ancient-gold/20 flex items-center justify-center">
                  <span className="text-xs text-ancient-gold">★</span>
                </div>
                <span className="text-xs font-medium text-ancient-brown/70">建筑特色</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pl-6">
                {dwelling.features.map((feature, idx) => (
                  <span 
                    key={idx}
                    className="px-2 py-0.5 text-xs rounded-full bg-ancient-cream text-ancient-brown border border-ancient-brown/10"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* 气候类型 */}
            <div className="pt-3 border-t border-ancient-brown/10">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-ancient-gold"></div>
                <span className="text-xs text-ancient-brown/60">适应气候：</span>
                <span className="text-xs text-ancient-brown/80">{dwelling.climate}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

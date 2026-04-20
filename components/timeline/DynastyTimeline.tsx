'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Building2, Home, Tag } from 'lucide-react';

// 朝代数据
const dynasties = [
  {
    id: 'pre-qin',
    name: '先秦~秦汉',
    subtitle: '萌芽奠基',
    period: '公元前2070年-公元220年',
    description: '中国古代建筑的萌芽期，出现了原始的木构架建筑和早期的桥梁',
    keywords: ['原始', '简陋', '实用为主'],
    color: '#8B4513',
    dwellings: {
      features: '穴居、半穴居 → 木骨泥墙、抬梁式雏形，院落开始出现',
      description: '从原始穴居逐步发展到木构架建筑，院落布局开始形成'
    },
    bridges: {
      features: '独木桥、浮桥、简易木梁桥，以实用通行为主',
      description: '以简单实用的木结构桥梁为主，满足基本通行需求'
    }
  },
  {
    id: 'wei-jin',
    name: '魏晋南北朝',
    subtitle: '风格分化',
    period: '公元220年-589年',
    description: '佛教建筑兴起，建筑风格逐渐从粗犷转向精细，地域特色开始分化',
    keywords: ['地域分化', '防御性增强'],
    color: '#D2691E',
    dwellings: {
      features: '士族庄园、坞堡兴起，北方厚重，南方开始讲究通透',
      description: '士族庄园和坞堡大量涌现，南北方建筑风格开始分化'
    },
    bridges: {
      features: '石梁桥普及，拱桥雏形出现，西南索桥诞生',
      description: '石桥技术开始普及，拱桥和索桥技术初步发展'
    }
  },
  {
    id: 'sui-tang',
    name: '隋~唐',
    subtitle: '鼎盛大气',
    period: '公元581年-907年',
    description: '中国建筑的成熟期，气势恢宏，技术精湛，达到世界巅峰',
    keywords: ['宏大', '规整', '技术里程碑'],
    color: '#CD853F',
    dwellings: {
      features: '布局规整，斗拱成熟，建筑雄浑大气，坊市制成熟',
      description: '建筑规模宏大，斗拱技术成熟，城市布局规整有序'
    },
    bridges: {
      features: '赵州桥开创敞肩拱，桥梁技术达到世界巅峰',
      description: '赵州桥的出现标志着石拱桥技术的重大突破，影响深远'
    }
  },
  {
    id: 'song',
    name: '宋',
    subtitle: '精细化黄金时代',
    period: '公元960年-1279年',
    description: '建筑技术达到高峰，出现了《营造法式》等建筑典籍',
    keywords: ['精巧', '细腻', '种类最丰富'],
    color: '#DEB887',
    dwellings: {
      features: '《营造法式》标准化，白墙黑瓦、雕饰精细，江南民居定型',
      description: '建筑标准化程度提高，装饰精美，江南民居风格定型'
    },
    bridges: {
      features: '跨海石桥、长石桥、廊桥、开合桥全面爆发',
      description: '桥梁类型极为丰富，技术全面成熟，出现多种创新形式'
    }
  },
  {
    id: 'yuan',
    name: '元',
    subtitle: '承上启下',
    period: '公元1271年-1368年',
    description: '多民族建筑文化融合，藏传佛教建筑兴盛',
    keywords: ['融合', '实用', '过渡'],
    color: '#F4A460',
    dwellings: {
      features: '继承宋制，简化装饰，多民族风格交融',
      description: '在宋制基础上简化，多民族建筑风格开始融合'
    },
    bridges: {
      features: '以修缮扩建为主，结构趋于稳定',
      description: '桥梁建设以维护为主，技术体系趋于稳定成熟'
    }
  },
  {
    id: 'ming',
    name: '明',
    subtitle: '成熟定型',
    period: '公元1368年-1644年',
    description: '建筑规制严谨，砖石结构广泛应用，各地民居流派成熟',
    keywords: ['体系成熟', '风格固定', '装饰渐繁'],
    color: '#DAA520',
    dwellings: {
      features: '四合院、徽派、晋派、客家土楼全面成熟，规制严格',
      description: '各地民居建筑风格完全成熟，规制严谨，特色鲜明'
    },
    bridges: {
      features: '石拱桥普及，卢沟桥等名桥定型，廊桥体系完善',
      description: '石拱桥技术全面普及，众多名桥建造，廊桥体系完善'
    }
  },
  {
    id: 'qing',
    name: '清',
    subtitle: '极致精美',
    period: '公元1644年-1912年',
    description: '建筑工艺精湛，园林艺术达到巅峰，装饰华丽繁复',
    keywords: ['华丽', '精致', '体系完备'],
    color: '#B8860B',
    dwellings: {
      features: '装饰繁复华丽，园林化，各地民居流派完全成熟',
      description: '建筑装饰达到极致，园林艺术融入民居，工艺登峰造极'
    },
    bridges: {
      features: '园林桥大量出现，造型优美，工艺登峰造极',
      description: '桥梁注重造型美感，园林桥大量建造，工艺精湛'
    }
  }
];

export function DynastyTimeline() {
  const [selectedDynasty, setSelectedDynasty] = useState<string | null>(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScroll = (direction: 'left' | 'right') => {
    const container = document.getElementById('timeline-container');
    if (container) {
      const scrollAmount = 300;
      const newPosition = direction === 'left' 
        ? scrollPosition - scrollAmount 
        : scrollPosition + scrollAmount;
      container.scrollTo({ left: newPosition, behavior: 'smooth' });
      setScrollPosition(newPosition);
    }
  };

  const currentDynasty = dynasties.find(d => d.id === selectedDynasty);

  return (
    <div className="w-full">
      {/* 标题 */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-ancient-dark font-serif mb-2">
          建筑发展时间轴
        </h2>
        <p className="text-ancient-brown/70">
          点击朝代查看建筑特征与发展
        </p>
      </div>

      {/* 时间轴容器 */}
      <div className="relative">
        {/* 左右滚动按钮 */}
        <button
          onClick={() => handleScroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-ancient-brown/10 flex items-center justify-center hover:bg-ancient-cream transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-ancient-brown" />
        </button>
        <button
          onClick={() => handleScroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-ancient-brown/10 flex items-center justify-center hover:bg-ancient-cream transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-ancient-brown" />
        </button>

        {/* 时间轴线 */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-ancient-brown/20 via-ancient-brown/40 to-ancient-brown/20 -translate-y-1/2" />

        {/* 可滚动区域 */}
        <div
          id="timeline-container"
          className="overflow-x-auto scrollbar-hide py-8 px-12"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="flex items-center gap-8 min-w-max">
            {dynasties.map((dynasty, index) => (
              <motion.button
                key={dynasty.id}
                onClick={() => setSelectedDynasty(dynasty.id)}
                className={`relative flex flex-col items-center gap-3 group ${
                  selectedDynasty === dynasty.id ? 'z-10' : ''
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* 朝代节点 */}
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center border-4 transition-all duration-300 ${
                    selectedDynasty === dynasty.id
                      ? 'border-ancient-gold bg-ancient-gold shadow-lg scale-110'
                      : 'border-white bg-ancient-cream hover:border-ancient-gold/50'
                  }`}
                  style={{ backgroundColor: selectedDynasty === dynasty.id ? dynasty.color : undefined }}
                >
                  <span className={`text-lg font-bold ${
                    selectedDynasty === dynasty.id ? 'text-white' : 'text-ancient-brown'
                  }`}>
                    {dynasty.name.charAt(0)}
                  </span>
                </div>

                {/* 朝代名称 */}
                <div className="text-center">
                  <p className={`font-bold text-sm transition-colors ${
                    selectedDynasty === dynasty.id ? 'text-ancient-gold' : 'text-ancient-dark group-hover:text-ancient-gold'
                  }`}>
                    {dynasty.name}
                  </p>
                  <p className="text-xs text-ancient-brown/60 mt-1">
                    {dynasty.period}
                  </p>
                </div>

                {/* 选中指示器 */}
                {selectedDynasty === dynasty.id && (
                  <motion.div
                    layoutId="selected-indicator"
                    className="absolute -bottom-2 w-2 h-2 rounded-full bg-ancient-gold"
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* 选中朝代的详细信息 */}
      <AnimatePresence mode="wait">
        {currentDynasty && (
          <motion.div
            key={currentDynasty.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="mt-8 bg-white rounded-2xl shadow-lg border border-ancient-brown/10 overflow-hidden"
          >
            {/* 朝代标题 */}
            <div 
              className="px-6 py-4 text-white"
              style={{ backgroundColor: currentDynasty.color }}
            >
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold font-serif">{currentDynasty.name}</h3>
                <span className="px-3 py-1 rounded-full bg-white/20 text-sm">
                  {currentDynasty.subtitle}
                </span>
              </div>
              <p className="text-white/80 text-sm mt-1">{currentDynasty.period}</p>
            </div>

            {/* 朝代描述 */}
            <div className="px-6 py-4 border-b border-ancient-brown/10">
              <p className="text-ancient-brown/80">{currentDynasty.description}</p>
              {/* 关键词标签 */}
              <div className="flex flex-wrap gap-2 mt-3">
                {currentDynasty.keywords.map((keyword, idx) => (
                  <span 
                    key={idx}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium"
                    style={{ 
                      backgroundColor: `${currentDynasty.color}20`,
                      color: currentDynasty.color 
                    }}
                  >
                    <Tag className="w-3 h-3" />
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            {/* 建筑特征 */}
            <div className="p-6">
              <h4 className="text-lg font-bold text-ancient-dark mb-4 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-ancient-gold" />
                建筑特征
              </h4>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* 古桥梁 */}
                <div className="bg-ancient-cream/50 rounded-xl p-4">
                  <h5 className="font-semibold text-ancient-dark mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-ancient-brown/10 flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-ancient-brown" />
                    </span>
                    古桥梁
                  </h5>
                  <div className="space-y-2">
                    <p className="text-sm text-ancient-brown/80 font-medium">
                      {currentDynasty.bridges.features}
                    </p>
                    <p className="text-sm text-ancient-brown/60">
                      {currentDynasty.bridges.description}
                    </p>
                  </div>
                </div>

                {/* 古民居 */}
                <div className="bg-ancient-cream/50 rounded-xl p-4">
                  <h5 className="font-semibold text-ancient-dark mb-3 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-ancient-brown/10 flex items-center justify-center">
                      <Home className="w-4 h-4 text-ancient-brown" />
                    </span>
                    古民居
                  </h5>
                  <div className="space-y-2">
                    <p className="text-sm text-ancient-brown/80 font-medium">
                      {currentDynasty.dwellings.features}
                    </p>
                    <p className="text-sm text-ancient-brown/60">
                      {currentDynasty.dwellings.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 默认提示 */}
      {!selectedDynasty && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-center py-12 bg-ancient-cream/50 rounded-2xl border border-dashed border-ancient-brown/20"
        >
          <Building2 className="w-12 h-12 text-ancient-brown/30 mx-auto mb-3" />
          <p className="text-ancient-brown/50">
            点击上方朝代节点，查看该时期的建筑特征
          </p>
        </motion.div>
      )}
    </div>
  );
}

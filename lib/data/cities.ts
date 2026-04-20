import { City } from '@/types/city';

export const citiesData: City[] = [
  // 历史文化名城 - 高价值
  {
    name: '北京市',
    province: '北京市',
    coordinates: [116.4074, 39.9042],
    bridgeCount: 6,
    dwellingCount: 12,
    tourismIncome: 7500,
    isHistoricCity: true,
    potentialScore: 3.2,
    famousSites: ['故宫', '长城', '颐和园', '玉带桥'],
  },
  {
    name: '杭州市',
    province: '浙江省',
    coordinates: [120.1551, 30.2741],
    bridgeCount: 3,
    dwellingCount: 8,
    tourismIncome: 4022,
    isHistoricCity: true,
    potentialScore: 3.8,
    famousSites: ['西湖', '灵隐寺', '雷峰塔'],
  },
  {
    name: '苏州市',
    province: '江苏省',
    coordinates: [120.5853, 31.2989],
    bridgeCount: 5,
    dwellingCount: 15,
    tourismIncome: 2751,
    isHistoricCity: true,
    potentialScore: 5.2,
    famousSites: ['拙政园', '虎丘', '周庄'],
  },
  {
    name: '西安市',
    province: '陕西省',
    coordinates: [108.9398, 34.3416],
    bridgeCount: 2,
    dwellingCount: 6,
    tourismIncome: 3146,
    isHistoricCity: true,
    potentialScore: 4.1,
    famousSites: ['兵马俑', '大雁塔', '古城墙', '灞桥'],
  },
  {
    name: '南京市',
    province: '江苏省',
    coordinates: [118.7969, 32.0603],
    bridgeCount: 3,
    dwellingCount: 10,
    tourismIncome: 2345,
    isHistoricCity: true,
    potentialScore: 4.5,
    famousSites: ['中山陵', '夫子庙', '明孝陵', '赛虹桥'],
  },
  // 冷门但高价值城市
  {
    name: '泉州市',
    province: '福建省',
    coordinates: [118.6757, 24.8744],
    bridgeCount: 5,
    dwellingCount: 4,
    tourismIncome: 1200,
    isHistoricCity: true,
    potentialScore: 8.5,
    famousSites: ['开元寺', '洛阳桥（海内第一桥）', '安平桥'],
  },
  {
    name: '潮州市',
    province: '广东省',
    coordinates: [116.6323, 23.6568],
    bridgeCount: 2,
    dwellingCount: 5,
    tourismIncome: 456,
    isHistoricCity: true,
    potentialScore: 7.8,
    famousSites: ['广济桥（湘子桥）', '牌坊街', '开元寺'],
  },
  {
    name: '绍兴市',
    province: '浙江省',
    coordinates: [120.5802, 30.0302],
    bridgeCount: 4,
    dwellingCount: 8,
    tourismIncome: 678,
    isHistoricCity: true,
    potentialScore: 7.2,
    famousSites: ['鲁迅故里', '八字桥', '东湖'],
  },
  {
    name: '扬州市',
    province: '江苏省',
    coordinates: [119.4210, 32.3932],
    bridgeCount: 3,
    dwellingCount: 6,
    tourismIncome: 723,
    isHistoricCity: true,
    potentialScore: 6.8,
    famousSites: ['瘦西湖', '个园', '五亭桥'],
  },
  {
    name: '漳州市',
    province: '福建省',
    coordinates: [117.6474, 24.5130],
    bridgeCount: 2,
    dwellingCount: 3,
    tourismIncome: 234,
    isHistoricCity: true,
    potentialScore: 8.2,
    famousSites: ['江东桥', '南靖土楼'],
  },
  // 非历史文化名城但有潜力
  {
    name: '石家庄市',
    province: '河北省',
    coordinates: [114.5149, 38.0423],
    bridgeCount: 3,
    dwellingCount: 2,
    tourismIncome: 567,
    isHistoricCity: false,
    potentialScore: 6.5,
    famousSites: ['赵州桥', '正定古城'],
  },
  {
    name: '柳州市',
    province: '广西壮族自治区',
    coordinates: [109.4289, 24.3265],
    bridgeCount: 3,
    dwellingCount: 4,
    tourismIncome: 445,
    isHistoricCity: false,
    potentialScore: 7.5,
    famousSites: ['程阳永济桥', '风雨桥'],
  },
  {
    name: '泸定县',
    province: '四川省',
    coordinates: [102.2333, 29.9144],
    bridgeCount: 1,
    dwellingCount: 1,
    tourismIncome: 156,
    isHistoricCity: false,
    potentialScore: 8.8,
    famousSites: ['泸定桥（飞夺泸定桥）', '海螺沟冰川'],
  },
  {
    name: '都江堰市',
    province: '四川省',
    coordinates: [103.6113, 31.0010],
    bridgeCount: 1,
    dwellingCount: 3,
    tourismIncome: 234,
    isHistoricCity: false,
    potentialScore: 7.9,
    famousSites: ['安澜索桥（夫妻桥）', '都江堰水利工程'],
  },
  {
    name: '昆山市',
    province: '江苏省',
    coordinates: [120.9807, 31.3856],
    bridgeCount: 2,
    dwellingCount: 5,
    tourismIncome: 312,
    isHistoricCity: false,
    potentialScore: 6.9,
    famousSites: ['周庄双桥'],
  },
  {
    name: '遵化市',
    province: '河北省',
    coordinates: [117.9659, 40.1888],
    bridgeCount: 1,
    dwellingCount: 2,
    tourismIncome: 123,
    isHistoricCity: false,
    potentialScore: 6.2,
    famousSites: ['五音桥', '清东陵'],
  },
  {
    name: '兰州市',
    province: '甘肃省',
    coordinates: [103.8343, 36.0611],
    bridgeCount: 2,
    dwellingCount: 2,
    tourismIncome: 828,
    isHistoricCity: false,
    potentialScore: 5.5,
    famousSites: ['兰州黄河铁桥（中山桥）', '黄河风情线'],
  },
  {
    name: '安顺市',
    province: '贵州省',
    coordinates: [105.9322, 26.2456],
    bridgeCount: 1,
    dwellingCount: 1,
    tourismIncome: 234,
    isHistoricCity: false,
    potentialScore: 6.8,
    famousSites: ['盘江桥（滇黔锁钥）', '黄果树瀑布'],
  },
  // 新增浮桥相关城市
  {
    name: '运城市',
    province: '山西省',
    coordinates: [111.0075, 35.0263],
    bridgeCount: 1,
    dwellingCount: 3,
    tourismIncome: 234,
    isHistoricCity: false,
    potentialScore: 6.8,
    famousSites: ['蒲津浮桥', '鹳雀楼', '普救寺'],
  },
  {
    name: '赣州市',
    province: '江西省',
    coordinates: [114.9350, 25.8510],
    bridgeCount: 1,
    dwellingCount: 4,
    tourismIncome: 345,
    isHistoricCity: true,
    potentialScore: 7.2,
    famousSites: ['赣州浮桥', '古城墙', '八境台'],
  },
  {
    name: '马鞍山市',
    province: '安徽省',
    coordinates: [118.5075, 31.6894],
    bridgeCount: 1,
    dwellingCount: 2,
    tourismIncome: 189,
    isHistoricCity: false,
    potentialScore: 6.5,
    famousSites: ['采石矶', '李白墓'],
  },
  // 河北永济桥相关城市
  {
    name: '保定市',
    province: '河北省',
    coordinates: [115.4646, 38.8739],
    bridgeCount: 1,
    dwellingCount: 2,
    tourismIncome: 456,
    isHistoricCity: false,
    potentialScore: 6.8,
    famousSites: ['永济桥', '涿州三义宫'],
  },
];

// 计算潜力评分
export const calculatePotentialScore = (city: City): number => {
  const culturalDensity = city.bridgeCount + city.dwellingCount;
  // 潜力 = 文化密度 / 旅游收入 * 1000 (归一化)
  const baseScore = city.tourismIncome > 0 
    ? (culturalDensity / city.tourismIncome) * 1000 
    : culturalDensity * 10;
  
  // 历史文化名城加分
  const historicBonus = city.isHistoricCity ? 1.2 : 1.0;
  
  return Math.min(10, parseFloat((baseScore * historicBonus).toFixed(1)));
};

// 获取潜力城市排名
export const getPotentialCities = (): City[] => {
  return citiesData
    .map(city => ({
      ...city,
      potentialScore: calculatePotentialScore(city),
    }))
    .sort((a, b) => b.potentialScore - a.potentialScore);
};

// 获取冷门但高价值城市 (潜力分 > 6 且 旅游收入 < 1000)
export const getHiddenGemCities = (): City[] => {
  return citiesData.filter(
    city => city.potentialScore > 6 && city.tourismIncome < 1000
  );
};

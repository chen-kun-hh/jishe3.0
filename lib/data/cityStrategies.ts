import { CityDevelopmentType, DevelopmentStrategy, City } from '@/types/city';

// 发展策略定义
export const developmentStrategies: Record<CityDevelopmentType, DevelopmentStrategy> = {
  red_culture: {
    type: 'red_culture',
    typeName: '红色文化型',
    description: '拥有丰富红色革命历史资源，可结合古建开发研学旅游',
    suggestions: [
      '结合长征历史，打造"红色+古建"研学游线路',
      '开发沉浸式红色体验项目，如重走长征路',
      '建设红色文化教育基地，吸引学生团体',
      '利用数字技术，开发VR红色场景体验',
    ],
  },
  maritime: {
    type: 'maritime',
    typeName: '海洋文明型',
    description: '古代海上丝绸之路重要节点，具有独特的海洋文化遗产',
    suggestions: [
      '打造"海丝起点"国际品牌，举办国际海洋文化论坛',
      '串联古桥、古港、古码头，形成海上丝路游线',
      '开发海洋主题文创产品，如船模、海图复刻品',
      '建设海洋文化博物馆，展示古代航海技术',
    ],
  },
  world_heritage: {
    type: 'world_heritage',
    typeName: '世遗资源型',
    description: '拥有世界文化遗产，资源独特且具有国际影响力',
    suggestions: [
      '土楼+古桥联动，形成区域文化旅游圈',
      '申遗成功后持续发力，完善旅游配套设施',
      '开发世遗主题深度游，避免走马观花式游览',
      '加强国际推广，吸引海外文化爱好者',
    ],
  },
  ethnic: {
    type: 'ethnic',
    typeName: '民族文化型',
    description: '少数民族聚居区，民族建筑与风情独具特色',
    suggestions: [
      '侗族/苗族风情+特色建筑，发展民俗体验游',
      '建设民族特色民宿，提供沉浸式住宿体验',
      '开发民族节庆活动，如侗年、苗年庆典',
      '保护传承民族建筑技艺，开展研学活动',
    ],
  },
  general: {
    type: 'general',
    typeName: '综合发展型',
    description: '具有古建筑资源，适合综合开发',
    suggestions: [
      '整合分散资源，打造统一旅游品牌',
      '完善交通基础设施，提高可达性',
      '加强宣传推广，提升城市知名度',
      '发展特色文创产业，延长旅游产业链',
    ],
  },
};

// 城市分类映射
export const cityTypeMapping: Record<string, CityDevelopmentType> = {
  // 红色文化型
  '泸定县': 'red_culture',
  '遵义市': 'red_culture',
  '延安市': 'red_culture',
  
  // 海洋文明型
  '泉州市': 'maritime',
  '潮州市': 'maritime',
  '广州市': 'maritime',
  
  // 世遗资源型
  '漳州市': 'world_heritage',
  '苏州市': 'world_heritage',
  '杭州市': 'world_heritage',
  
  // 民族文化型
  '柳州市': 'ethnic',
  '黔东南苗族侗族自治州': 'ethnic',
  '丽江市': 'ethnic',
  '大理市': 'ethnic',
};

// 获取城市发展类型
export const getCityDevelopmentType = (city: City): CityDevelopmentType => {
  // 优先使用映射表
  if (cityTypeMapping[city.name]) {
    return cityTypeMapping[city.name];
  }
  
  // 根据特征自动判断
  const hasEthnicSites = city.famousSites.some(site => 
    site.includes('侗') || site.includes('苗') || site.includes('土家')
  );
  if (hasEthnicSites) return 'ethnic';
  
  const hasWorldHeritage = city.famousSites.some(site =>
    site.includes('土楼') || site.includes('世遗')
  );
  if (hasWorldHeritage) return 'world_heritage';
  
  const hasRedSites = city.famousSites.some(site =>
    site.includes('长征') || site.includes('红军') || site.includes('革命')
  );
  if (hasRedSites) return 'red_culture';
  
  return 'general';
};

// 获取城市策略建议
export const getCityStrategy = (city: City): DevelopmentStrategy => {
  const type = getCityDevelopmentType(city);
  return developmentStrategies[type];
};

// 按类型分组城市
export const groupCitiesByType = (cities: City[]): Record<CityDevelopmentType, City[]> => {
  const grouped: Record<CityDevelopmentType, City[]> = {
    red_culture: [],
    maritime: [],
    world_heritage: [],
    ethnic: [],
    general: [],
  };
  
  cities.forEach(city => {
    const type = getCityDevelopmentType(city);
    grouped[type].push(city);
  });
  
  // 按潜力分排序
  Object.keys(grouped).forEach(key => {
    grouped[key as CityDevelopmentType].sort((a, b) => b.potentialScore - a.potentialScore);
  });
  
  return grouped;
};

// 应用常量配置

// 地图配置
export const MAP_CONFIG = {
  center: [105, 36] as [number, number],
  zoom: 1.2,
  timeout: 5000, // 地图加载超时时间
  maxRetries: 2,
};

// 主题颜色
export const THEME_COLORS = {
  primary: '#8B4513',
  secondary: '#DAA520',
  background: '#F5F5DC',
  text: '#2C1810',
  accent: '#DC143C',
};

// 状态颜色映射
export const STATUS_COLORS = {
  intact: '#22c55e',
  restoring: '#eab308',
  ruins: '#6b7280',
  destroyed: '#dc2626',
};

// 民居类型颜色
export const DWELLING_TYPE_COLORS = {
  courtyard: '#8B4513',
  tulou: '#DAA520',
  stilt: '#4682B4',
  cave: '#8B7355',
  yurt: '#20B2AA',
};

// 缓存键名
export const CACHE_KEYS = {
  chinaMap: 'china-map-data',
  bridges: 'bridges-data',
  cities: 'cities-data',
};

// 路由配置
export const ROUTES = {
  home: '/',
  bridges: '/bridges',
  dwellings: '/dwellings',
  analysis: '/analysis',
};

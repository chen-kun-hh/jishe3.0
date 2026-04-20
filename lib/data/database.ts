// 古建筑数据库 - 包含所有桥梁和民居数据

// 建筑类型
export type BuildingType = 'bridge' | 'dwelling';

// 建筑状态
export type BuildingStatus = 'intact' | 'restoring' | 'ruins' | 'destroyed';

// 朝代
export type Dynasty = 
  | '先秦' | '秦' | '汉' | '三国' | '晋' | '南北朝' 
  | '隋' | '唐' | '五代' | '辽' | '宋' | '元' | '明' | '清';

// 建筑基础接口
export interface Building {
  id: string;
  name: string;
  type: BuildingType;
  subType: string;
  dynasty: Dynasty;
  buildYear: number;
  location: {
    province: string;
    city: string;
    district?: string;
    coordinates: [number, number]; // [经度, 纬度]
  };
  status: BuildingStatus;
  description: string;
  culturalValue: number; // 1-10
  tourismValue: number; // 1-10
  isWorldHeritage: boolean;
  images: string[];
  tags: string[];
  // 可视化专用字段
  icon: string;
  color: string;
}

// 桥梁特有属性
export interface Bridge extends Building {
  type: 'bridge';
  length?: number;
  span?: number;
  material: string;
  structure: string;
}

// 民居特有属性
export interface Dwelling extends Building {
  type: 'dwelling';
  area?: number;
  floors?: number;
  layout: string;
  features: string[];
}

// 完整数据库
export const buildingsDatabase: (Bridge | Dwelling)[] = [
  // ==================== 桥梁数据 ====================
  // 隋代
  {
    id: 'bridge_001',
    name: '赵州桥',
    type: 'bridge',
    subType: '单孔敞肩拱桥',
    dynasty: '隋',
    buildYear: 605,
    location: {
      province: '河北省',
      city: '石家庄市',
      district: '赵县',
      coordinates: [114.775, 37.756],
    },
    status: 'intact',
    length: 50.82,
    span: 37.37,
    material: '石',
    structure: '单孔敞肩拱',
    description: '世界上现存年代最久远、跨度最大、保存最完整的单孔坦弧敞肩石拱桥',
    culturalValue: 10,
    tourismValue: 9,
    isWorldHeritage: false,
    images: ['/images/zhaozhou-bridge.jpg'],
    tags: ['天下第一桥', '敞肩拱', '李春设计'],
    icon: 'arch',
    color: '#8B4513',
  },
  // 金代
  {
    id: 'bridge_002',
    name: '卢沟桥',
    type: 'bridge',
    subType: '多孔联拱桥',
    dynasty: '宋',
    buildYear: 1192,
    location: {
      province: '北京市',
      city: '北京市',
      district: '丰台区',
      coordinates: [116.216, 39.849],
    },
    status: 'intact',
    length: 266.5,
    material: '石',
    structure: '十一孔联拱',
    description: '北京现存最古老的石造联拱桥，以"卢沟晓月"闻名，是燕京八景之一',
    culturalValue: 10,
    tourismValue: 8,
    isWorldHeritage: false,
    images: ['/images/lugou-bridge.jpg'],
    tags: ['卢沟晓月', '石狮', '抗战纪念'],
    icon: 'arch',
    color: '#8B4513',
  },
  // 宋代
  {
    id: 'bridge_003',
    name: '洛阳桥',
    type: 'bridge',
    subType: '梁式石桥',
    dynasty: '宋',
    buildYear: 1053,
    location: {
      province: '福建省',
      city: '泉州市',
      district: '洛江区',
      coordinates: [118.675, 24.874],
    },
    status: 'intact',
    length: 834,
    material: '石',
    structure: '梁式',
    description: '中国现存最早的跨海梁式大石桥，有"海内第一桥"之称',
    culturalValue: 10,
    tourismValue: 8,
    isWorldHeritage: true,
    images: [],
    tags: ['海内第一桥', '跨海石桥', '筏形基础'],
    icon: 'beam',
    color: '#8B4513',
  },
  {
    id: 'bridge_004',
    name: '安平桥',
    type: 'bridge',
    subType: '梁式石桥',
    dynasty: '宋',
    buildYear: 1152,
    location: {
      province: '福建省',
      city: '泉州市',
      district: '晋江市',
      coordinates: [118.44, 24.68],
    },
    status: 'intact',
    length: 2255,
    material: '石',
    structure: '梁式',
    description: '中国现存最长的海港大石桥，有"天下无桥长此桥"的美誉',
    culturalValue: 10,
    tourismValue: 7,
    isWorldHeritage: true,
    images: ['/images/anping-bridge.jpg'],
    tags: ['天下无桥长此桥', '最长石桥', '世界遗产'],
    icon: 'beam',
    color: '#8B4513',
  },
  {
    id: 'bridge_005',
    name: '湘子桥',
    type: 'bridge',
    subType: '启闭式石桥',
    dynasty: '宋',
    buildYear: 1171,
    location: {
      province: '广东省',
      city: '潮州市',
      district: '湘桥区',
      coordinates: [116.632, 23.656],
    },
    status: 'intact',
    length: 518,
    material: '石、木、船',
    structure: '梁桥+浮桥+拱桥',
    description: '中国四大古桥之一，世界上最早的启闭式桥梁',
    culturalValue: 10,
    tourismValue: 9,
    isWorldHeritage: false,
    images: ['/images/xiangzi-bridge.jpg'],
    tags: ['十八梭船廿四洲', '启闭式', '中国四大古桥'],
    icon: 'floating',
    color: '#8B4513',
  },
  {
    id: 'bridge_006',
    name: '汴水虹桥',
    type: 'bridge',
    subType: '木拱桥',
    dynasty: '宋',
    buildYear: 1050,
    location: {
      province: '河南省',
      city: '开封市',
      coordinates: [114.307, 34.797],
    },
    status: 'ruins',
    material: '木',
    structure: '叠梁拱',
    description: '《清明上河图》中的标志性建筑，木拱桥技术的巅峰',
    culturalValue: 9,
    tourismValue: 6,
    isWorldHeritage: false,
    images: [],
    tags: ['清明上河图', '叠梁拱', '木构绝技'],
    icon: 'arch',
    color: '#8B4513',
  },
  // 唐代
  {
    id: 'bridge_007',
    name: '宝带桥',
    type: 'bridge',
    subType: '多孔联拱桥',
    dynasty: '唐',
    buildYear: 816,
    location: {
      province: '江苏省',
      city: '苏州市',
      district: '吴中区',
      coordinates: [120.62, 31.25],
    },
    status: 'intact',
    length: 316.8,
    material: '石',
    structure: '五十三孔联拱',
    description: '中国现存古代桥梁中最长的多孔石桥',
    culturalValue: 9,
    tourismValue: 7,
    isWorldHeritage: false,
    images: ['/images/baodai-bridge.jpg'],
    tags: ['苏州第一桥', '孔数最多', '宝带串月'],
    icon: 'arch',
    color: '#8B4513',
  },
  // 清代
  {
    id: 'bridge_008',
    name: '五亭桥',
    type: 'bridge',
    subType: '亭桥结合',
    dynasty: '清',
    buildYear: 1757,
    location: {
      province: '江苏省',
      city: '扬州市',
      district: '邗江区',
      coordinates: [119.41, 32.25],
    },
    status: 'intact',
    length: 55.3,
    material: '石、木',
    structure: '拱+亭',
    description: '扬州瘦西湖的标志，桥上建有五座风亭，形似莲花',
    culturalValue: 8,
    tourismValue: 9,
    isWorldHeritage: false,
    images: ['/images/wuting-bridge.jpg'],
    tags: ['中国最美的桥', '五亭莲朵', '瘦西湖'],
    icon: 'pavilion',
    color: '#8B4513',
  },
  {
    id: 'bridge_009',
    name: '八字桥',
    type: 'bridge',
    subType: '石拱桥',
    dynasty: '宋',
    buildYear: 1256,
    location: {
      province: '浙江省',
      city: '绍兴市',
      district: '越城区',
      coordinates: [120.58, 30.0],
    },
    status: 'intact',
    length: 12.8,
    material: '石',
    structure: '八字形立交',
    description: '中国现存最早的城市立交桥，桥身呈八字形',
    culturalValue: 8,
    tourismValue: 7,
    isWorldHeritage: false,
    images: ['/images/baziqiao-bridge.jpg'],
    tags: ['古代立交桥', '八字形', '水乡'],
    icon: 'arch',
    color: '#8B4513',
  },
  {
    id: 'bridge_010',
    name: '断桥',
    type: 'bridge',
    subType: '石拱桥',
    dynasty: '唐',
    buildYear: 800,
    location: {
      province: '浙江省',
      city: '杭州市',
      district: '西湖区',
      coordinates: [120.15, 30.26],
    },
    status: 'intact',
    length: 8.6,
    material: '石',
    structure: '单孔拱',
    description: '西湖十景之一"断桥残雪"的所在地，因《白蛇传》而闻名',
    culturalValue: 9,
    tourismValue: 10,
    isWorldHeritage: true,
    images: ['/images/duanqiao-bridge.jpg'],
    tags: ['断桥残雪', '白蛇传', '西湖'],
    icon: 'arch',
    color: '#8B4513',
  },
  // ==================== 民居数据 ====================
  // 四合院
  {
    id: 'dwelling_001',
    name: '北京四合院',
    type: 'dwelling',
    subType: '四合院',
    dynasty: '明',
    buildYear: 1400,
    location: {
      province: '北京市',
      city: '北京市',
      coordinates: [116.407, 39.904],
    },
    status: 'intact',
    layout: '四合院',
    features: ['中轴对称', '围合院落', '青砖灰瓦'],
    description: '中国传统民居的典型代表，体现了宗法礼制和风水理念',
    culturalValue: 9,
    tourismValue: 8,
    isWorldHeritage: false,
    images: [],
    tags: ['四合院', '中轴对称', '青砖灰瓦'],
    icon: 'courtyard',
    color: '#DAA520',
  },
  // 徽派民居
  {
    id: 'dwelling_002',
    name: '宏村',
    type: 'dwelling',
    subType: '徽派民居',
    dynasty: '明',
    buildYear: 1131,
    location: {
      province: '安徽省',
      city: '黄山市',
      district: '黟县',
      coordinates: [117.983, 30.004],
    },
    status: 'intact',
    layout: '聚落',
    features: ['白墙黑瓦', '马头墙', '天井', '木雕砖雕'],
    description: '世界文化遗产，徽派建筑的杰出代表，被誉为"中国画里的乡村"',
    culturalValue: 10,
    tourismValue: 9,
    isWorldHeritage: true,
    images: [],
    tags: ['世界遗产', '徽派建筑', '牛形村落'],
    icon: 'hui',
    color: '#DAA520',
  },
  {
    id: 'dwelling_003',
    name: '西递',
    type: 'dwelling',
    subType: '徽派民居',
    dynasty: '明',
    buildYear: 1047,
    location: {
      province: '安徽省',
      city: '黄山市',
      district: '黟县',
      coordinates: [117.983, 29.904],
    },
    status: 'intact',
    layout: '聚落',
    features: ['白墙黑瓦', '马头墙', '牌坊群', '木雕'],
    description: '世界文化遗产，保存完好的明清古民居博物馆',
    culturalValue: 10,
    tourismValue: 9,
    isWorldHeritage: true,
    images: [],
    tags: ['世界遗产', '古民居博物馆', '牌坊'],
    icon: 'hui',
    color: '#DAA520',
  },
  // 福建土楼
  {
    id: 'dwelling_004',
    name: '承启楼',
    type: 'dwelling',
    subType: '土楼',
    dynasty: '清',
    buildYear: 1709,
    location: {
      province: '福建省',
      city: '龙岩市',
      district: '永定区',
      coordinates: [117.033, 24.65],
    },
    status: 'intact',
    floors: 4,
    layout: '圆形围合',
    features: ['圆形土楼', '同心圆', '防御性', '聚族而居'],
    description: '土楼王，规模最大的圆形土楼，有"土楼王"之称',
    culturalValue: 10,
    tourismValue: 9,
    isWorldHeritage: true,
    images: [],
    tags: ['土楼王', '世界遗产', '同心圆'],
    icon: 'tulou',
    color: '#DAA520',
  },
  // 晋商大院
  {
    id: 'dwelling_006',
    name: '乔家大院',
    type: 'dwelling',
    subType: '晋商大院',
    dynasty: '清',
    buildYear: 1756,
    location: {
      province: '山西省',
      city: '晋中市',
      district: '祁县',
      coordinates: [112.335, 37.357],
    },
    status: 'intact',
    area: 10642,
    layout: '双喜字形',
    features: ['城堡式', '砖雕木雕', '彩绘', '深宅大院'],
    description: '晋商文化的代表，北方民居建筑的明珠，《大红灯笼高高挂》取景地',
    culturalValue: 9,
    tourismValue: 9,
    isWorldHeritage: false,
    images: ['/images/qiaojiadayuan-dwelling.jpg'],
    tags: ['晋商文化', '深宅大院', '双喜字布局'],
    icon: 'courtyard',
    color: '#DAA520',
  },
  {
    id: 'dwelling_007',
    name: '王家大院',
    type: 'dwelling',
    subType: '晋商大院',
    dynasty: '清',
    buildYear: 1796,
    location: {
      province: '山西省',
      city: '晋中市',
      district: '灵石县',
      coordinates: [111.778, 36.848],
    },
    status: 'intact',
    area: 250000,
    layout: '王字形',
    features: ['五巷六堡', '砖雕木雕石雕', '民间故宫'],
    description: '华夏民居第一宅，规模宏大的清代民居建筑群',
    culturalValue: 10,
    tourismValue: 9,
    isWorldHeritage: false,
    images: [],
    tags: ['民间故宫', '三雕艺术', '规模最大'],
    icon: 'courtyard',
    color: '#DAA520',
  },
  // 江南水乡
  {
    id: 'dwelling_008',
    name: '周庄古镇',
    type: 'dwelling',
    subType: '水乡民居',
    dynasty: '明',
    buildYear: 1368,
    location: {
      province: '江苏省',
      city: '苏州市',
      district: '昆山市',
      coordinates: [120.85, 31.117],
    },
    status: 'intact',
    layout: '水街相依',
    features: ['小桥流水', '枕河人家', '明清建筑', '双桥'],
    description: '中国第一水乡，保存完好的明清水乡古镇',
    culturalValue: 9,
    tourismValue: 10,
    isWorldHeritage: false,
    images: [],
    tags: ['中国第一水乡', '双桥', '枕河人家'],
    icon: 'waterside',
    color: '#DAA520',
  },
  {
    id: 'dwelling_009',
    name: '乌镇',
    type: 'dwelling',
    subType: '水乡民居',
    dynasty: '明',
    buildYear: 1400,
    location: {
      province: '浙江省',
      city: '嘉兴市',
      district: '桐乡市',
      coordinates: [120.485, 30.745],
    },
    status: 'intact',
    layout: '水街相依',
    features: ['小桥流水', '枕水人家', '互联网大会', '戏剧节'],
    description: '中国最后的枕水人家，世界互联网大会永久会址',
    culturalValue: 9,
    tourismValue: 10,
    isWorldHeritage: false,
    images: [],
    tags: ['枕水人家', '互联网大会', '戏剧节'],
    icon: 'waterside',
    color: '#DAA520',
  },
  // 窑洞
  {
    id: 'dwelling_010',
    name: '延安窑洞',
    type: 'dwelling',
    subType: '窑洞',
    dynasty: '明',
    buildYear: 1400,
    location: {
      province: '陕西省',
      city: '延安市',
      coordinates: [109.489, 36.585],
    },
    status: 'intact',
    layout: '靠山窑',
    features: ['冬暖夏凉', '依山而建', '革命圣地'],
    description: '陕北民居的典型代表，中国革命的摇篮',
    culturalValue: 8,
    tourismValue: 8,
    isWorldHeritage: false,
    images: [],
    tags: ['革命圣地', '冬暖夏凉', '依山而建'],
    icon: 'cave',
    color: '#DAA520',
  },
  // 吊脚楼
  {
    id: 'dwelling_011',
    name: '凤凰古城',
    type: 'dwelling',
    subType: '吊脚楼',
    dynasty: '清',
    buildYear: 1704,
    location: {
      province: '湖南省',
      city: '湘西土家族苗族自治州',
      district: '凤凰县',
      coordinates: [109.6, 27.95],
    },
    status: 'intact',
    layout: '临水吊脚',
    features: ['吊脚楼', '沱江', '苗族风情', '边城'],
    description: '中国最美的小城，沈从文笔下的《边城》',
    culturalValue: 9,
    tourismValue: 10,
    isWorldHeritage: false,
    images: [],
    tags: ['边城', '吊脚楼', '沱江'],
    icon: 'stilt',
    color: '#DAA520',
  },
  {
    id: 'dwelling_012',
    name: '西江千户苗寨',
    type: 'dwelling',
    subType: '吊脚楼',
    dynasty: '清',
    buildYear: 1800,
    location: {
      province: '贵州省',
      city: '黔东南苗族侗族自治州',
      district: '雷山县',
      coordinates: [108.172, 26.496],
    },
    status: 'intact',
    layout: '依山而建',
    features: ['吊脚楼群', '苗族文化', '梯田', '夜景'],
    description: '世界最大的苗族聚居村寨，苗族文化的露天博物馆',
    culturalValue: 9,
    tourismValue: 10,
    isWorldHeritage: false,
    images: [],
    tags: ['千户苗寨', '苗族文化', '世界最大'],
    icon: 'stilt',
    color: '#DAA520',
  },
  // 客家围屋
  {
    id: 'dwelling_013',
    name: '关西新围',
    type: 'dwelling',
    subType: '客家围屋',
    dynasty: '清',
    buildYear: 1798,
    location: {
      province: '江西省',
      city: '赣州市',
      district: '龙南市',
      coordinates: [114.783, 24.91],
    },
    status: 'intact',
    area: 7700,
    layout: '方形围合',
    features: ['防御性', '聚族而居', '围屋之王'],
    description: '赣南客家围屋中建筑面积最大、保存最完好的一座',
    culturalValue: 9,
    tourismValue: 8,
    isWorldHeritage: true,
    images: [],
    tags: ['围屋之王', '客家文化', '防御性'],
    icon: 'enclosed',
    color: '#DAA520',
  },
  // 藏式民居
  {
    id: 'dwelling_014',
    name: '丹巴藏寨',
    type: 'dwelling',
    subType: '藏式碉楼',
    dynasty: '清',
    buildYear: 1700,
    location: {
      province: '四川省',
      city: '甘孜藏族自治州',
      district: '丹巴县',
      coordinates: [101.89, 30.877],
    },
    status: 'intact',
    layout: '碉楼+民居',
    features: ['碉楼', '藏式建筑', '千碉之国', '美人谷'],
    description: '中国最美的乡村古镇之一，藏式碉楼的杰出代表',
    culturalValue: 9,
    tourismValue: 9,
    isWorldHeritage: false,
    images: [],
    tags: ['千碉之国', '美人谷', '藏式碉楼'],
    icon: 'tower',
    color: '#DAA520',
  },
  // 蒙古包
  {
    id: 'dwelling_015',
    name: '蒙古包',
    type: 'dwelling',
    subType: '毡房',
    dynasty: '清',
    buildYear: 1600,
    location: {
      province: '内蒙古自治区',
      city: '呼伦贝尔市',
      coordinates: [119.765, 49.215],
    },
    status: 'intact',
    layout: '圆形可移动',
    features: ['可移动', '适应游牧', '圆形穹顶'],
    description: '蒙古族传统民居，适应草原游牧生活的可移动建筑',
    culturalValue: 8,
    tourismValue: 8,
    isWorldHeritage: false,
    images: [],
    tags: ['游牧文化', '可移动', '草原风情'],
    icon: 'yurt',
    color: '#DAA520',
  },
];

// 搜索功能
export function searchBuildings(query: string): (Bridge | Dwelling)[] {
  const lowerQuery = query.toLowerCase();
  return buildingsDatabase.filter((building) => {
    return (
      building.name.toLowerCase().includes(lowerQuery) ||
      building.location.province.toLowerCase().includes(lowerQuery) ||
      building.location.city.toLowerCase().includes(lowerQuery) ||
      building.dynasty.toLowerCase().includes(lowerQuery) ||
      building.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
    );
  });
}

// 按类型获取
export function getBuildingsByType(type: BuildingType): (Bridge | Dwelling)[] {
  return buildingsDatabase.filter((building) => building.type === type);
}

// 按朝代获取
export function getBuildingsByDynasty(dynasty: Dynasty): (Bridge | Dwelling)[] {
  return buildingsDatabase.filter((building) => building.dynasty === dynasty);
}

// 获取统计数据
export function getDatabaseStats() {
  const bridges = getBuildingsByType('bridge');
  const dwellings = getBuildingsByType('dwelling');

  return {
    total: buildingsDatabase.length,
    bridges: bridges.length,
    dwellings: dwellings.length,
    worldHeritage: buildingsDatabase.filter((b) => b.isWorldHeritage).length,
    dynasties: Array.from(new Set(buildingsDatabase.map((b) => b.dynasty))),
    provinces: Array.from(new Set(buildingsDatabase.map((b) => b.location.province))),
  };
}

// 导入扩展数据
import { extendedBridges, extendedDwellings } from './database-extended';

// 合并所有数据
export const allBuildings: (Bridge | Dwelling)[] = [
  ...buildingsDatabase,
  ...extendedBridges,
  ...extendedDwellings,
];

// 更新 buildingsDatabase 为完整数据
buildingsDatabase.length = 0;
buildingsDatabase.push(...allBuildings);

// 导出所有数据
export default buildingsDatabase;

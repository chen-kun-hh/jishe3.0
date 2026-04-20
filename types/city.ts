// 城市发展类型
export type CityDevelopmentType = 
  | 'red_culture'      // 红色文化型
  | 'maritime'         // 海洋文明型
  | 'world_heritage'   // 世遗资源型
  | 'ethnic'           // 民族文化型
  | 'general';         // 一般型

// 发展建议
export interface DevelopmentStrategy {
  type: CityDevelopmentType;
  typeName: string;
  description: string;
  suggestions: string[];
}

export interface City {
  name: string;
  province: string;
  coordinates: [number, number];
  bridgeCount: number;
  dwellingCount: number;
  tourismIncome: number;
  isHistoricCity: boolean;
  potentialScore: number;
  famousSites: string[];
  developmentType?: CityDevelopmentType; // 发展类型
}

export interface CityPotential {
  city: City;
  score: number;
  rank: number;
  reason: string;
}

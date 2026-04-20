export type DwellingType = 'courtyard' | 'tulou' | 'stilt' | 'cave' | 'yurt';

export interface Dwelling {
  id: string;
  name: string;
  type: DwellingType;
  subType: string;
  dynasty: string;
  buildYear?: number;
  location: {
    province: string;
    city: string;
    district: string;
    coordinates: [number, number];
  };
  status: 'intact' | 'restoring' | 'ruins' | 'destroyed';
  area?: number;
  material: string;
  description: string;
  climateFeature: string;
  culturalValue: number;
  tourismValue: number;
  isWorldHeritage: boolean;
  images: string[];
}

export const DWELLING_TYPE_MAP: Record<DwellingType, string> = {
  courtyard: '四合院',
  tulou: '土楼',
  stilt: '吊脚楼',
  cave: '窑洞',
  yurt: '蒙古包',
};

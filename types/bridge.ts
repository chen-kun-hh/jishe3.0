export type BridgeType = 'arch' | 'beam' | 'suspension' | 'floating';
export type Status = 'intact' | 'restoring' | 'ruins' | 'destroyed';

export interface BridgeDetailSection {
  title: string;
  content: string;
}

export interface BridgeDetailInfo {
  fullDescription: string;
  sections: BridgeDetailSection[];
}

export interface Bridge {
  id: string;
  name: string;
  type: BridgeType;
  subType: string;
  dynasty: string;
  buildYear: number;
  location: {
    province: string;
    city: string;
    district: string;
    coordinates: [number, number];
  };
  status: Status;
  length?: number;
  material: string;
  description: string;
  culturalValue: number;
  tourismValue: number;
  isWorldHeritage: boolean;
  images: string[];
  detailInfo?: BridgeDetailInfo;
}

export interface BridgeTypeInfo {
  type: BridgeType;
  name: string;
  description: string;
  icon: string;
}

export const BRIDGE_TYPE_MAP: Record<BridgeType, string> = {
  arch: '拱桥',
  beam: '梁桥',
  suspension: '索桥',
  floating: '浮桥',
};

export const STATUS_MAP: Record<Status, string> = {
  intact: '保存完好',
  restoring: '修缮中',
  ruins: '遗址',
  destroyed: '已损毁',
};

export const STATUS_COLOR_MAP: Record<Status, string> = {
  intact: '#22c55e',
  restoring: '#eab308',
  ruins: '#6b7280',
  destroyed: '#dc2626',
};

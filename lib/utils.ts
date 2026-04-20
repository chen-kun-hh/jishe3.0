import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 格式化数字
export function formatNumber(num: number): string {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万';
  }
  return num.toString();
}

// 格式化年份
export function formatYear(year: number): string {
  if (year < 0) {
    return `公元前${Math.abs(year)}年`;
  }
  return `${year}年`;
}

// 获取朝代颜色
export function getDynastyColor(dynasty: string): string {
  const dynastyColors: Record<string, string> = {
    '秦朝': '#8B0000',
    '汉朝': '#CD853F',
    '唐朝': '#FFD700',
    '宋朝': '#4169E1',
    '北宋': '#4169E1',
    '南宋': '#1E90FF',
    '元朝': '#C0C0C0',
    '明朝': '#DC143C',
    '清朝': '#800080',
    '隋朝': '#FF8C00',
    '金朝': '#2F4F4F',
    '现代': '#32CD32',
  };
  return dynastyColors[dynasty] || '#666666';
}

// 获取桥梁类型图标颜色
export function getBridgeTypeColor(type: string): string {
  const typeColors: Record<string, string> = {
    'arch': '#8B4513',
    'beam': '#2F4F4F',
    'suspension': '#4682B4',
    'floating': '#20B2AA',
  };
  return typeColors[type] || '#666666';
}

// 防抖函数
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// 节流函数
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

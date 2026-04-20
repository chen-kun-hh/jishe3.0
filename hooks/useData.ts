'use client';

import { useState, useEffect, useCallback } from 'react';

interface UseDataOptions<T> {
  initialData?: T;
  onError?: (error: Error) => void;
}

interface UseDataReturn<T> {
  data: T | undefined;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useData<T>(
  fetcher: () => Promise<T>,
  options: UseDataOptions<T> = {}
): UseDataReturn<T> {
  const { initialData, onError } = options;
  const [data, setData] = useState<T | undefined>(initialData);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await fetcher();
      setData(result);
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      onError?.(error);
    } finally {
      setIsLoading(false);
    }
  }, [fetcher, onError]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    isLoading,
    error,
    refetch: fetchData,
  };
}

// 缓存 Hook
export function useCachedData<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: UseDataOptions<T> & { ttl?: number } = {}
): UseDataReturn<T> {
  const { ttl = 5 * 60 * 1000, ...rest } = options; // 默认5分钟缓存
  
  const cachedFetcher = useCallback(async () => {
    // 检查本地缓存
    const cached = localStorage.getItem(key);
    if (cached) {
      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp < ttl) {
        return data as T;
      }
    }
    
    // 获取新数据
    const data = await fetcher();
    
    // 保存到缓存
    localStorage.setItem(key, JSON.stringify({
      data,
      timestamp: Date.now(),
    }));
    
    return data;
  }, [key, fetcher, ttl]);

  return useData(cachedFetcher, rest);
}

import { NextRequest, NextResponse } from 'next/server';
import {
  buildingsDatabase,
  searchBuildings,
  getBuildingsByType,
  getBuildingsByDynasty,
  getDatabaseStats,
  Building,
} from '@/lib/data/database';

// GET /api/buildings - 获取所有建筑或搜索
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  const type = searchParams.get('type');
  const dynasty = searchParams.get('dynasty');
  const stats = searchParams.get('stats');

  try {
    // 返回统计数据
    if (stats === 'true') {
      return NextResponse.json(getDatabaseStats());
    }

    let results: Building[] = buildingsDatabase;

    // 按类型筛选
    if (type) {
      results = getBuildingsByType(type as any);
    }

    // 按朝代筛选
    if (dynasty) {
      results = getBuildingsByDynasty(dynasty as any);
    }

    // 搜索
    if (query) {
      results = searchBuildings(query);
    }

    return NextResponse.json({
      success: true,
      data: results,
      total: results.length,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: '获取数据失败',
      },
      { status: 500 }
    );
  }
}

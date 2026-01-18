import { NextRequest, NextResponse } from 'next/server';
import { getStockNews } from '@/lib/news';

/**
 * @function GET
 * @description 특정 종목과 관련된 최신 뉴스를 가져오는 API 엔드포인트
 */
export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get('symbol');

    if (!symbol) {
        return NextResponse.json({ error: 'Symbol is required' }, { status: 400 });
    }

    try {
        const news = await getStockNews(symbol);
        return NextResponse.json(news);
    } catch (error) {
        console.error(`Error in /api/stock/news for ${symbol}:`, error);
        return NextResponse.json({ error: 'Failed to fetch stock news' }, { status: 500 });
    }
}

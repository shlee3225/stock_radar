import { NextRequest, NextResponse } from 'next/server';
import { getStockHistory } from '@/lib/yahoo-finance';

/**
 * @function GET
 * @description 특정 종목의 과거 주가 데이터(차트용)를 가져오는 API 엔드포인트
 */
export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get('symbol');
    const period = searchParams.get('period') || '1mo';

    if (!symbol) {
        return NextResponse.json({ error: 'Symbol is required' }, { status: 400 });
    }

    try {
        const history = await getStockHistory(symbol, period);
        return NextResponse.json(history);
    } catch (error) {
        console.error(`Error in /api/stock/history for ${symbol}:`, error);
        return NextResponse.json({ error: 'Failed to fetch stock history' }, { status: 500 });
    }
}

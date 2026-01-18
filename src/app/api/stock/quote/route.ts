import { NextRequest, NextResponse } from 'next/server';
import { getStockQuote } from '@/lib/yahoo-finance';

/**
 * @function GET
 * @description 특정 종목의 현재가 정보를 가져오는 API 엔드포인트
 */
export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get('symbol');

    if (!symbol) {
        return NextResponse.json({ error: 'Symbol is required' }, { status: 400 });
    }

    try {
        const quote = await getStockQuote(symbol);
        return NextResponse.json(quote);
    } catch (error) {
        console.error(`Error in /api/stock/quote for ${symbol}:`, error);
        return NextResponse.json({ error: 'Failed to fetch stock quote' }, { status: 500 });
    }
}

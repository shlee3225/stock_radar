import yahooFinance from 'yahoo-finance2';

/**
 * @interface StockData
 * @description 종목의 현재가 및 기본 정보를 담는 인터페이스
 */
export interface StockData {
    symbol: string;
    price: number;
    change: number;
    changePercent: number;
    name?: string;
    currency?: string;
    marketCap?: number;
}

/**
 * @interface ChartData
 * @description 차트 표시를 위한 시계열 데이터 인터페이스
 */
export interface ChartData {
    date: Date;
    close: number;
}

/**
 * @function getStockQuote
 * @description 특정 종목의 현재가 정보를 가져옵니다.
 * @param symbol 종목 코드 (예: TSLA, 005930.KS)
 */
export async function getStockQuote(symbol: string): Promise<StockData> {
    try {
        const quote = (await yahooFinance.quote(symbol)) as any;
        return {
            symbol: quote.symbol,
            price: quote.regularMarketPrice || 0,
            change: quote.regularMarketChange || 0,
            changePercent: quote.regularMarketChangePercent || 0,
            name: quote.longName || quote.shortName,
            currency: quote.currency,
            marketCap: quote.marketCap,
        };
    } catch (error) {
        console.error(`Error fetching quote for ${symbol}:`, error);
        throw new Error(`Failed to fetch stock quote for ${symbol}`);
    }
}

/**
 * @function getStockHistory
 * @description 특정 종목의 과거 주가 데이터를 가져옵니다 (차트용).
 * @param symbol 종목 코드
 * @param period 시작 날짜 또는 기간
 */
export async function getStockHistory(symbol: string, period: string = '1mo'): Promise<ChartData[]> {
    try {
        const endDate = new Date();
        let startDate = new Date();

        if (period === '1mo') startDate.setMonth(endDate.getMonth() - 1);
        else if (period === '3mo') startDate.setMonth(endDate.getMonth() - 3);
        else if (period === '1y') startDate.setFullYear(endDate.getFullYear() - 1);

        const results = (await yahooFinance.historical(symbol, {
            period1: startDate,
            period2: endDate,
            interval: '1d',
        })) as any;

        return results.map((item: any) => ({
            date: item.date,
            close: item.close,
        }));
    } catch (error) {
        console.error(`Error fetching history for ${symbol}:`, error);
        throw new Error(`Failed to fetch stock history for ${symbol}`);
    }
}

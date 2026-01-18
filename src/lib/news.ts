import yahooFinance from 'yahoo-finance2';

/**
 * @interface NewsItem
 * @description 뉴스 기사 정보를 담는 인터페이스
 */
export interface NewsItem {
    title: string;
    link: string;
    publisher: string;
    providerPublishTime: Date;
    type: string;
}

/**
 * @function getStockNews
 * @description 특정 종목과 관련된 최신 뉴스를 가져옵니다.
 * @param symbol 종목 코드
 */
export async function getStockNews(symbol: string): Promise<NewsItem[]> {
    try {
        const result = (await yahooFinance.search(symbol, { newsCount: 5 })) as any;
        return result.news.map((item: any) => ({
            title: item.title,
            link: item.link,
            publisher: item.publisher,
            providerPublishTime: item.providerPublishTime,
            type: item.type,
        }));
    } catch (error) {
        console.error(`Error fetching news for ${symbol}:`, error);
        return [];
    }
}

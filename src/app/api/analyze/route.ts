import { NextRequest, NextResponse } from 'next/server';
import { OpenAIProvider, GeminiProvider, AIProvider } from '@/lib/ai/provider';

/**
 * @function POST
 * @description 주식 데이터와 뉴스를 기반으로 AI 분석을 수행하는 API 엔드포인트
 */
export async function POST(req: NextRequest) {
    try {
        const { symbol, stockData, newsData, provider, apiKey } = await req.json();

        if (!apiKey && provider !== 'gemini') {
            return NextResponse.json({ error: 'API Key is required' }, { status: 400 });
        }

        let aiProvider: AIProvider;

        if (provider === 'openai') {
            aiProvider = new OpenAIProvider(apiKey);
        } else if (provider === 'gemini') {
            aiProvider = new GeminiProvider(apiKey);
        } else {
            return NextResponse.json({ error: 'Invalid provider' }, { status: 400 });
        }

        const analysis = await aiProvider.analyze(stockData, newsData);

        return NextResponse.json(analysis);
    } catch (error: any) {
        console.error('Analysis error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

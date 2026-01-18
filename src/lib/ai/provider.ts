import { OpenAI } from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * @interface AIAnalysisResult
 * @description AI 분석 결과를 담는 인터페이스
 */
export interface AIAnalysisResult {
    decision: 'BUY' | 'SELL' | 'HOLD';
    reason: string;
    sentiment: number; // -1 to 1
    confidence: number; // 0 to 1
}

/**
 * @interface AIProvider
 * @description AI 모델별 구현을 위한 추상 인터페이스
 */
export interface AIProvider {
    analyze(stockData: any, newsData: any[]): Promise<AIAnalysisResult>;
}

/**
 * @class OpenAIProvider
 * @description OpenAI GPT-4o를 이용한 분석 구현
 */
export class OpenAIProvider implements AIProvider {
    private client: OpenAI;

    constructor(apiKey: string) {
        this.client = new OpenAI({ apiKey });
    }

    async analyze(stockData: any, newsData: any[]): Promise<AIAnalysisResult> {
        const prompt = `주식 데이터를 분석하여 투자 의견을 제시해주세요.
    데이터: ${JSON.stringify(stockData)}
    뉴스: ${JSON.stringify(newsData)}
    
    응답은 반드시 다음 JSON 형식을 지켜주세요:
    { "decision": "BUY" | "SELL" | "HOLD", "reason": "...", "sentiment": 0.5, "confidence": 0.8 }`;

        const response = await this.client.chat.completions.create({
            model: 'gpt-4o',
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' },
        });

        return JSON.parse(response.choices[0].message.content || '{}');
    }
}

/**
 * @class GeminiProvider
 * @description Google Gemini 1.5 Pro를 이용한 분석 구현
 */
export class GeminiProvider implements AIProvider {
    private genAI: GoogleGenerativeAI;

    constructor(apiKey?: string) {
        const key = apiKey || process.env.GEMINI_API_KEY;
        if (!key) {
            throw new Error('Gemini API Key is required');
        }
        this.genAI = new GoogleGenerativeAI(key);
    }

    async analyze(stockData: any, newsData: any[]): Promise<AIAnalysisResult> {
        const model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });
        const prompt = `주식 데이터를 분석하여 투자 의견을 제시해주세요.
    데이터: ${JSON.stringify(stockData)}
    뉴스: ${JSON.stringify(newsData)}
    
    응답은 반드시 다음 JSON 형식을 지켜주세요:
    { "decision": "BUY" | "SELL" | "HOLD", "reason": "...", "sentiment": 0.5, "confidence": 0.8 }`;

        const result = await model.generateContent(prompt);
        const text = result.response.text();
        // JSON 추출 로직 (Gemini는 가끔 마크다운 포함)
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        return JSON.parse(jsonMatch ? jsonMatch[0] : '{}');
    }
}

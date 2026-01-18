import { GeminiProvider } from './provider';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Mocking GoogleGenerativeAI
jest.mock('@google/generative-ai');

describe('GeminiProvider', () => {
    const mockStockData = { symbol: 'AAPL', price: 150 };
    const mockNewsData = [{ title: 'Apple news', content: 'Good news' }];

    beforeEach(() => {
        jest.clearAllMocks();
        process.env.GEMINI_API_KEY = 'test-env-key';
    });

    it('should use provided API key if available', () => {
        const provider = new GeminiProvider('provided-key');
        expect(GoogleGenerativeAI).toHaveBeenCalledWith('provided-key');
    });

    it('should use GEMINI_API_KEY environment variable if apiKey is not provided', () => {
        const provider = new GeminiProvider();
        expect(GoogleGenerativeAI).toHaveBeenCalledWith('test-env-key');
    });

    it('should throw error if no API key is provided and environment variable is missing', () => {
        delete process.env.GEMINI_API_KEY;
        expect(() => new GeminiProvider()).toThrow('Gemini API Key is required');
    });

    it('should use gemini-2.5-pro model', async () => {
        const mockGetGenerativeModel = jest.fn().mockReturnValue({
            generateContent: jest.fn().mockResolvedValue({
                response: { text: () => JSON.stringify({ decision: 'BUY', reason: 'Good', sentiment: 1, confidence: 1 }) }
            })
        });
        (GoogleGenerativeAI as jest.Mock).prototype.getGenerativeModel = mockGetGenerativeModel;

        const provider = new GeminiProvider('key');
        await provider.analyze(mockStockData, mockNewsData);

        expect(mockGetGenerativeModel).toHaveBeenCalledWith({ model: 'gemini-2.5-pro' });
    });
});

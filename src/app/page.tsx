'use client';

import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/dashboard/Layout';
import { StockChart } from '@/components/dashboard/StockChart';
import { AIAnalysisPanel } from '@/components/dashboard/AIAnalysisPanel';
import { NewsFeed } from '@/components/dashboard/NewsFeed';
import { useAuthStore } from '@/store/authStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Radar, Settings } from 'lucide-react';
import { TradingJournal } from '@/components/dashboard/TradingJournal';
import { ExpertFeed } from '@/components/dashboard/ExpertFeed';

/**
 * @function Home
 * @description 주식 레이더 메인 페이지. 종목 검색 및 AI 분석 대시보드를 통합합니다.
 */
export default function Home() {
  const [symbol, setSymbol] = useState('TSLA');
  const [searchQuery, setSearchQuery] = useState('');
  const [stockData, setStockData] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [newsData, setNewsData] = useState<any[]>([]);
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const { openai_key, gemini_key, preferred_model } = useAuthStore();

  const fetchData = async (targetSymbol: string) => {
    setLoading(true);
    try {
      // 1. 주가 정보, 차트 데이터, 뉴스 가져오기
      const [quoteRes, historyRes, newsRes] = await Promise.all([
        fetch(`/api/stock/quote?symbol=${targetSymbol}`),
        fetch(`/api/stock/history?symbol=${targetSymbol}&period=1mo`),
        fetch(`/api/stock/news?symbol=${targetSymbol}`)
      ]);

      const quoteData = await quoteRes.json();
      const historyData = await historyRes.json();
      const newsData = await newsRes.json();

      if (quoteData.error) throw new Error(quoteData.error);

      setStockData(quoteData);
      setChartData(historyData);
      setNewsData(newsData);

      // 2. AI 분석 요청
      const apiKey = preferred_model === 'openai' ? openai_key : gemini_key;
      if (apiKey) {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          body: JSON.stringify({
            symbol: targetSymbol,
            stockData: quoteData,
            newsData: newsData.slice(0, 3), // 상위 3개 뉴스만 전달
            provider: preferred_model,
            apiKey: apiKey,
          }),
        });
        const result = await response.json();
        setAnalysis(result);
      } else {
        setAnalysis({
          decision: 'HOLD',
          reason: 'API 키가 설정되지 않았습니다. 설정에서 API 키를 입력해주세요.',
          sentiment: 0,
          confidence: 0,
        });
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setAnalysis({
        decision: 'ERROR',
        reason: '데이터를 가져오는 중 오류가 발생했습니다. 종목 코드를 확인해주세요.',
        sentiment: 0,
        confidence: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(symbol);
  }, [symbol]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery) {
      setSymbol(searchQuery.toUpperCase());
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Radar className="w-8 h-8 text-emerald-500" />
            <span className="text-xl font-black tracking-tighter text-white">STOCK RADAR</span>
          </div>

          <form onSubmit={handleSearch} className="flex-1 max-w-md mx-10 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <Input
                placeholder="종목 코드 입력 (예: TSLA, AAPL)"
                className="pl-10 bg-slate-800 border-slate-700 text-slate-200 focus:ring-emerald-500"
                value={searchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold">
              관제 시작
            </Button>
          </form>

          <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
            <Settings className="w-6 h-6" />
          </Button>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="max-w-7xl mx-auto py-6">
        <DashboardLayout
          left={
            <div className="space-y-6">
              <StockChart symbol={symbol} data={chartData} />
              <TradingJournal symbol={symbol} />
            </div>
          }
          center={
            <div className="space-y-6">
              {analysis && (
                <AIAnalysisPanel
                  decision={analysis.decision}
                  reason={analysis.reason}
                  sentiment={analysis.sentiment}
                  confidence={analysis.confidence}
                  loading={loading}
                />
              )}
              <ExpertFeed />
            </div>
          }
          right={
            <NewsFeed news={newsData} />
          }
        />
      </main>
    </div>
  );
}

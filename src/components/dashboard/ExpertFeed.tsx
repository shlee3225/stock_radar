'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Star, MessageSquare, TrendingUp } from 'lucide-react';

/**
 * @interface ExpertNews
 * @description 전문가 추천 뉴스 데이터 구조
 */
interface ExpertNews {
    id: string;
    title: string;
    content: string;
    expert_name: string;
    sentiment: 'positive' | 'negative' | 'neutral';
    created_at: string;
}

/**
 * @function ExpertFeed
 * @description Supabase에서 전문가 추천 뉴스를 가져와 리스트 형태로 표시합니다.
 */
export const ExpertFeed: React.FC = () => {
    const [news, setNews] = useState<ExpertNews[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExpertNews = async () => {
            try {
                const { data, error } = await supabase
                    .from('expert_news')
                    .select('*')
                    .order('created_at', { ascending: false })
                    .limit(10);

                if (error) throw error;
                setNews(data || []);
            } catch (error) {
                console.error('Error fetching expert news:', error);
                // 데모용 샘플 데이터 (데이터가 없을 경우)
                setNews([
                    {
                        id: '1',
                        title: '반도체 섹터 하반기 반등 전망',
                        content: 'AI 수요 폭증으로 인한 메모리 반도체 업황 개선이 뚜렷합니다.',
                        expert_name: '워렌 버핏',
                        sentiment: 'positive',
                        created_at: new Date().toISOString(),
                    },
                    {
                        id: '2',
                        title: '금리 인하 지연에 따른 성장주 변동성 주의',
                        content: '매크로 지표 불안정으로 고밸류에이션 종목의 단기 조정 가능성이 있습니다.',
                        expert_name: '캐시 우드',
                        sentiment: 'negative',
                        created_at: new Date().toISOString(),
                    }
                ]);
            } finally {
                setLoading(false);
            }
        };

        fetchExpertNews();
    }, []);

    const getSentimentColor = (sentiment: string) => {
        switch (sentiment) {
            case 'positive': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
            case 'negative': return 'bg-red-500/10 text-red-500 border-red-500/20';
            default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
        }
    };

    return (
        <Card className="bg-slate-800 border-slate-700 text-slate-50">
            <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Star className="w-5 h-5 text-purple-400" />
                    전문가 인사이트 레이더
                </CardTitle>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[300px] pr-4">
                    <div className="space-y-4">
                        {news.map((item) => (
                            <div key={item.id} className="p-4 rounded-xl bg-slate-900/40 border border-slate-700/50 hover:bg-slate-900/60 transition-colors">
                                <div className="flex justify-between items-start mb-2">
                                    <Badge variant="outline" className={getSentimentColor(item.sentiment)}>
                                        {item.sentiment === 'positive' ? '호재' : item.sentiment === 'negative' ? '악재' : '중립'}
                                    </Badge>
                                    <span className="text-[10px] text-slate-500">
                                        {new Date(item.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                                <h4 className="text-sm font-bold text-slate-100 mb-1">{item.title}</h4>
                                <p className="text-xs text-slate-400 line-clamp-2 mb-3 leading-relaxed">
                                    {item.content}
                                </p>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-[10px] font-bold">
                                            {item.expert_name[0]}
                                        </div>
                                        <span className="text-[11px] font-medium text-slate-300">{item.expert_name}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-slate-500">
                                        <div className="flex items-center gap-1">
                                            <MessageSquare className="w-3 h-3" />
                                            <span className="text-[10px]">12</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <TrendingUp className="w-3 h-3" />
                                            <span className="text-[10px]">85%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {news.length === 0 && !loading && (
                            <p className="text-center text-slate-500 text-sm py-10">
                                인사이트 데이터가 없습니다.
                            </p>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
};

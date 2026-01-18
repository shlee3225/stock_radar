import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Newspaper, ExternalLink } from 'lucide-react';

/**
 * @interface NewsFeedProps
 * @description 뉴스 피드 컴포넌트의 Props
 */
interface NewsFeedProps {
    news: {
        title: string;
        link: string;
        publisher: string;
        providerPublishTime: Date;
    }[];
}

/**
 * @function NewsFeed
 * @description 실시간 뉴스 및 모멘텀 데이터를 리스트 형태로 표시합니다.
 */
export const NewsFeed: React.FC<NewsFeedProps> = ({ news }) => {
    return (
        <Card className="bg-slate-800 border-slate-700 text-slate-50 h-full flex flex-col">
            <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Newspaper className="w-5 h-5 text-emerald-400" />
                    실시간 모멘텀 피드
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-hidden">
                <ScrollArea className="h-[500px] pr-4">
                    <div className="space-y-4">
                        {news.map((item, index) => (
                            <div
                                key={index}
                                className="group p-3 rounded-lg bg-slate-900/30 border border-slate-700/50 hover:border-blue-500/50 transition-colors"
                            >
                                <div className="flex justify-between items-start gap-2 mb-1">
                                    <span className="text-[10px] font-medium text-blue-400 uppercase tracking-wider">
                                        {item.publisher}
                                    </span>
                                    <span className="text-[10px] text-slate-500">
                                        {new Date(item.providerPublishTime).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                                <a
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-medium text-slate-200 group-hover:text-blue-400 transition-colors line-clamp-2 flex items-center gap-1"
                                >
                                    {item.title}
                                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </a>
                            </div>
                        ))}
                        {news.length === 0 && (
                            <p className="text-center text-slate-500 text-sm py-10">
                                표시할 뉴스가 없습니다.
                            </p>
                        )}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
};

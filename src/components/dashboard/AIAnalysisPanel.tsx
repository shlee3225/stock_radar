import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Brain, TrendingUp, TrendingDown, Minus } from 'lucide-react';

/**
 * @interface AIAnalysisPanelProps
 * @description AI 분석 패널 컴포넌트의 Props
 */
interface AIAnalysisPanelProps {
    decision: 'BUY' | 'SELL' | 'HOLD';
    reason: string;
    sentiment: number; // -1 to 1
    confidence: number; // 0 to 1
    loading?: boolean;
}

/**
 * @function AIAnalysisPanel
 * @description AI의 분석 결과(의견, 근거, 감성지수, 신뢰도)를 시각적으로 표시합니다.
 */
export const AIAnalysisPanel: React.FC<AIAnalysisPanelProps> = ({
    decision,
    reason,
    sentiment,
    confidence,
    loading
}) => {
    const getDecisionColor = () => {
        switch (decision) {
            case 'BUY': return 'bg-emerald-500 text-white';
            case 'SELL': return 'bg-red-500 text-white';
            default: return 'bg-slate-500 text-white';
        }
    };

    const getDecisionIcon = () => {
        switch (decision) {
            case 'BUY': return <TrendingUp className="w-6 h-6" />;
            case 'SELL': return <TrendingDown className="w-6 h-6" />;
            default: return <Minus className="w-6 h-6" />;
        }
    };

    return (
        <Card className="bg-slate-800 border-slate-700 text-slate-50 overflow-hidden">
            <CardHeader className="border-b border-slate-700 bg-slate-800/50">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-bold flex items-center gap-2">
                        <Brain className="w-6 h-6 text-blue-400" />
                        AI 종합 판정 전광판
                    </CardTitle>
                    <Badge className={`${getDecisionColor()} px-3 py-1 text-sm font-bold animate-pulse`}>
                        {decision}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
                <div className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                    <div className={`p-3 rounded-full ${getDecisionColor()}`}>
                        {getDecisionIcon()}
                    </div>
                    <div>
                        <p className="text-sm text-slate-400">AI 투자 의견</p>
                        <p className="text-lg font-bold">{decision === 'BUY' ? '적극 매수' : decision === 'SELL' ? '적극 매도' : '관망/중립'}</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <p className="text-sm font-semibold text-blue-400">분석 근거</p>
                    <p className="text-slate-300 leading-relaxed text-sm">
                        {reason}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-400">
                            <span>시장 감성 (Sentiment)</span>
                            <span>{Math.round((sentiment + 1) * 50)}%</span>
                        </div>
                        <Progress value={(sentiment + 1) * 50} className="h-1.5 bg-slate-700" />
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs text-slate-400">
                            <span>분석 신뢰도 (Confidence)</span>
                            <span>{Math.round(confidence * 100)}%</span>
                        </div>
                        <Progress value={confidence * 100} className="h-1.5 bg-slate-700" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

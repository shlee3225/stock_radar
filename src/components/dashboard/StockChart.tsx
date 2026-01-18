'use client';

import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

/**
 * @interface StockChartProps
 * @description 주가 차트 컴포넌트의 Props
 */
interface StockChartProps {
    symbol: string;
    data: { date: string; close: number }[];
    title?: string;
}

/**
 * @function StockChart
 * @description Recharts를 사용하여 주가 추이를 시각화하는 컴포넌트입니다.
 */
export const StockChart: React.FC<StockChartProps> = ({ symbol, data, title }) => {
    return (
        <Card className="bg-slate-800 border-slate-700 text-slate-50">
            <CardHeader>
                <CardTitle className="text-lg font-bold">
                    {title || `${symbol} 주가 추이`}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorClose" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                            <XAxis
                                dataKey="date"
                                stroke="#94a3b8"
                                fontSize={12}
                                tickFormatter={(str) => new Date(str).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })}
                            />
                            <YAxis
                                stroke="#94a3b8"
                                fontSize={12}
                                domain={['auto', 'auto']}
                                tickFormatter={(value) => value.toLocaleString()}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                                itemStyle={{ color: '#10B981' }}
                            />
                            <Area
                                type="monotone"
                                dataKey="close"
                                stroke="#10B981"
                                fillOpacity={1}
                                fill="url(#colorClose)"
                                strokeWidth={2}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
};

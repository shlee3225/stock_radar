import React from 'react';

/**
 * @interface DashboardLayoutProps
 * @description 대시보드 레이아웃 컴포넌트의 Props
 */
interface DashboardLayoutProps {
    left: React.ReactNode;   // 주가/재무 정보 (차트)
    center: React.ReactNode; // AI 분석 패널
    right: React.ReactNode;  // 뉴스/SNS 피드
}

/**
 * @function DashboardLayout
 * @description 3단 그리드 레이아웃을 제공하는 컴포넌트. 
 * 데스크톱에서는 3열, 모바일에서는 1열로 반응형 대응합니다.
 */
export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ left, center, right }) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 min-h-screen bg-slate-900 text-slate-50">
            {/* Left Column: Chart & Stats (4 units) */}
            <div className="lg:col-span-4 space-y-6">
                {left}
            </div>

            {/* Center Column: AI Analysis (5 units) */}
            <div className="lg:col-span-5 space-y-6">
                {center}
            </div>

            {/* Right Column: News & Feed (3 units) */}
            <div className="lg:col-span-3 space-y-6">
                {right}
            </div>
        </div>
    );
};

-- 1. stocks Table: 종목 기본 정보
CREATE TABLE IF NOT EXISTS stocks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(20) UNIQUE NOT NULL, -- 종목 코드 (예: TSLA, 005930)
    name VARCHAR(100) NOT NULL,      -- 종목명
    sector VARCHAR(100),             -- 섹터
    market_cap BIGINT,               -- 시가총액
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. expert_news Table: 전문가 추천 기사
CREATE TABLE IF NOT EXISTS expert_news (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,             -- 기사 제목
    link TEXT NOT NULL,              -- 기사 링크
    summary TEXT,                    -- 요약
    reason TEXT,                     -- 추천 사유
    stock_code VARCHAR(20),          -- 관련 종목 코드 (Optional)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. global_metrics Table: 시장 지수 요약
CREATE TABLE IF NOT EXISTS global_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(50) NOT NULL,       -- 지수명 (예: KOSPI, S&P500)
    value DECIMAL(12, 2) NOT NULL,   -- 현재가
    change_rate DECIMAL(5, 2),       -- 변동률
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexing for performance
CREATE INDEX IF NOT EXISTS idx_stocks_code ON stocks(code);
CREATE INDEX IF NOT EXISTS idx_expert_news_stock_code ON expert_news(stock_code);

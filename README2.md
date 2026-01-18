# 🚀 주식 레이더 (Stock Radar)
> **AI 기반 실시간 시장 관제 및 투자 의사결정 지원 시스템**

주식 레이더는 스마트한 투자자를 위해 실시간 데이터 통합 및 AI 분석 기능을 제공하는 대시보드 서비스입니다. 뇌동매매를 방지하고 객관적인 지표에 근거한 투자 습관을 형성하는 것을 목표로 합니다.

---

## 📌 주요 기능 (Features)

1. **AI 종합 판정 전광판**
   - OpenAI(GPT-4o) 및 Google Gemini(1.5 Pro) 모델 선택 가능.
   - 재무 데이터와 실시간 모멘텀(뉴스)을 결합하여 냉철한 투자 의견 제시.
   - 분석가형 말투를 통한 객관적 수치 중심의 분석 제공.

2. **관제센터형 대시보드**
   - 3단 그리드 레이아웃: 주가/재무 정보 | AI 분석 결과 | 실시간 뉴스 피드.
   - 반응형 웹 디자인으로 PC와 모바일 환경 모두 최적화.

3. **하이브리드 데이터 저장**
   - **Cloud (Supabase)**: 종목 정보, 전문가 추천 기사 등 공용 데이터 저장.
   - **Local (Browser)**: 개인 API Key 및 매매 메모를 안전하게 로컬 저장소에 보관.

4. **매매 일지 및 전문가 피드**
   - 본인의 매매 근거와 성공 사례를 기록하는 '나만의 매매 성공담' 기능.
   - 전문가가 큐레이션한 추천 기사 및 분석 피드 제공.

---

## 🛠 기술 스택 (Tech Stack)

- **Frontend**: Next.js 14+ (App Router), Tailwind CSS, Shadcn/ui
- **State Management**: Zustand (Persist 미들웨어 활용)
- **Backend/DB**: Supabase (PostgreSQL, Auth)
- **AI Integration**: OpenAI SDK, Google Generative AI SDK
- **Data Source**: Yahoo Finance API (yahoo-finance2)
- **Deployment**: Vercel

---

## 🚀 실행 방법 (Getting Started)

### 1. 환경 변수 설정
프로젝트 루트 디렉토리에 `.env.local` 파일을 생성하고 필요한 환경 변수를 설정합니다.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 로컬 개발 서버 실행
```bash
npm run dev
```
브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인합니다.

---

## 🌐 운영 및 배포 (Deployment)

### Vercel 배포
본 프로젝트는 Vercel에 최적화되어 있습니다.
1. GitHub 저장소를 Vercel에 연결합니다.
2. Vercel 프로젝트 설정에서 환경 변수(`.env.local` 내용)를 등록합니다.
3. `main` 브랜치에 푸시하면 자동으로 배포가 진행됩니다.

### Supabase 설정
1. Supabase 프로젝트를 생성합니다.
2. `stocks`, `expert_news`, `global_metrics` 테이블 스키마를 설정합니다.
3. 서비스 역할(Service Role) 및 익명(Anon) 키를 확인하여 환경 변수에 등록합니다.

---

## 📝 라이선스
이 프로젝트는 개인 학습 및 포트폴리오 목적으로 제작되었습니다.

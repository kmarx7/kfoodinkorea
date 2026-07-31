# Local Table Korea

한국에서 만나는 현지인 운영 글로벌 레스토랑과 신뢰 가능한 할랄·비건 정보를 탐색하는
모바일 우선 정적 웹 프로토타입입니다.

현재 버전은 UI·UX 사용자 검증을 위한 단계로, 모든 식당·메뉴·검수 데이터는 mock
data입니다. Supabase, 실제 로그인, 지도 API, 결제, 예약, 배달 기능은 연결하지
않았습니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

## 주요 명령

```bash
npm run lint
npm run typecheck
npm run build
npm run start
```

## 화면

### 소비자

- `/` — 홈
- `/search` — 검색 결과와 필터
- `/map` — 지도 검색 목업
- `/restaurants/restaurant-001` — 레스토랑 상세, 메뉴, 인증·식이 정보
- `/favorites` — 즐겨찾기

### 운영자

- `/owner` — 운영자 대시보드
- `/owner/restaurants` — 내 매장
- `/owner/restaurants/new` — 신규 매장 등록 첫 단계
- `/owner/menus` — 메뉴 관리

### 관리자

- `/admin` — 관리자 대시보드
- `/admin/reviews` — 매장 검수 목록
- `/admin/reviews/review-001` — 매장 검수 상세

## 프로젝트 구조

```text
src/
├── app/                 # App Router 페이지와 전역 스타일
├── components/          # 공통 카드, 상태 배지, 내비게이션, 대시보드 UI
├── data/                # 타입이 정의된 레스토랑·메뉴·검수 mock data
└── lib/                 # 표시 유틸리티
screenshots/             # 360, 390, 768, 1440px 브라우저 검증 화면
```

## 데이터와 이미지

- `src/data/restaurants.ts`에 11개 국가, 12개 매장, 매장별 4개 메뉴가 있습니다.
- 임시휴무, 인증 만료 예정, 인증 미확인, 메뉴 품절 상태를 포함합니다.
- 음식 이미지는 Unsplash의 원격 이미지를 프로토타입 용도로 사용합니다.

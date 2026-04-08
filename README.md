# 도서관 시험기간 좌석 관리 웹앱

React + TypeScript + Tailwind CSS 기반의 단일 페이지(SPA) 관리 대시보드입니다.

## 주요 기능

- 좌석 배치 시각화
  - 왼쪽: 6인용 테이블 12개 (A1~D3, 각 6석)
  - 오른쪽: 1열 10행 단일 좌석 (R1~R10)
- 상태 관리
  - 비어 있음 / 사용 중 / 자리비움 감지 / 1차 경고 완료 / 2차 경고 완료 / 짐 수거 완료
- 자동 시간 계산
  - 자리비움 시작 시각 기준으로 경과시간 자동 계산
  - 1시간/2시간 경과 조치 필요 좌석 별도 리스트
- 교대 인수인계 지원
  - 조치 필요 좌석 패널
  - 최근 수정 순 정렬
- 검색/필터
  - 좌석 번호 검색, 상태 필터, 경고 필요만, 비어있지 않은 좌석만
- 영속성
  - localStorage 저장 (새로고침 후 유지)
- 업무 종료 초기화
  - 전체 리셋 + 선택적 오늘 로그 보관

## 폴더 구조

```txt
src/
  components/
    ActionRequiredList.tsx
    FiltersBar.tsx
    SeatDetailPanel.tsx
    SeatLayout.tsx
    SummaryCards.tsx
  hooks/
    useSeats.ts
  services/
    storage.ts
  utils/
    time.ts
  App.tsx
  constants.ts
  index.css
  main.tsx
  types.ts
```

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 접속.

## 빌드

```bash
npm run build
npm run preview
```

## 배포

### Vercel
1. Git 저장소 연결
2. Framework Preset: Vite
3. Build Command: `npm run build`
4. Output Directory: `dist`

### Netlify
1. Git 저장소 연결
2. Build command: `npm run build`
3. Publish directory: `dist`

## Supabase 확장 가이드

현재 저장소 계층(`src/services/storage.ts`)은 `SeatRepository` 인터페이스를 기준으로 구성되어 있습니다.

1. `SupabaseSeatRepository` 클래스를 추가하여 `loadSeats/saveSeats/archiveToday`를 구현
2. `seatRepository` 주입 대상을 localStorage 구현체에서 Supabase 구현체로 교체
3. 테이블 예시
   - `seats` (seat_id PK, status, away_start_time, ...)
   - `daily_logs` (id, created_at, payload jsonb)
4. 멀티 사용자 동시성 필요 시 `updated_at` + optimistic lock 또는 row version 사용
5. Realtime 구독을 추가하면 교대 근로자가 동시에 보는 화면 동기화 가능


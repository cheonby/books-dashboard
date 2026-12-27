# 도서 가격·평점 대시보드

Supabase `books` 테이블을 읽어 가성비 좋은 책을 찾는 Next.js 대시보드입니다.

## 실행

1. `.env.example`을 `.env.local`로 복사하고 Supabase 프로젝트 URL과 공개용(publishable) 키를 입력합니다.
2. 아래 명령을 실행하고 http://localhost:3000 을 엽니다.

```bash
npm install
npm run dev
```

secret 키나 service role 키는 사용하지 않습니다. 배포할 때는 같은 환경변수를 배포 환경에 등록하세요.

## 구조

- `lib/supabase.ts`, `lib/books.ts`: 서버 전용 Supabase 클라이언트와 조회
- `lib/analytics.ts`: 필터, 지표, 차트 집계, TOP 10 계산
- `components/`: 화면 구성 요소

## 계산 기준

- 가성비 도서: 평점 4점 이상이면서 가격이 전체 도서 평균보다 낮은 책. 필터를 바꿔도 기준 가격은 바뀌지 않습니다.
- Supabase는 기본적으로 한 번에 1,000행까지만 반환합니다. 책이 더 많아지면 DB 집계로 바꿔야 합니다.

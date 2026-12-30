# AIde Frontend

일정 등록과 조율을 도와주는 AIde의 웹 프론트엔드입니다.

## 시작하기

Node.js 24 이상과 pnpm이 필요합니다.

```bash
pnpm install
cp .env.example .env
pnpm dev
```

## 스크립트

| 명령어           | 설명                   |
| ---------------- | ---------------------- |
| `pnpm dev`       | 개발 서버 실행         |
| `pnpm build`     | 타입 검사 후 빌드      |
| `pnpm preview`   | 빌드 결과 미리보기     |
| `pnpm typecheck` | 타입 검사              |
| `pnpm lint`      | oxlint 검사            |
| `pnpm lint:fix`  | oxlint 자동 수정       |
| `pnpm format`    | Prettier로 전체 포매팅 |

## 기술 스택

React, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand, React Router, Axios

## 폴더 구조

```
src/
├── app/        앱 진입점, 라우터, 전역 Provider
├── pages/      라우트와 1:1로 대응하는 화면
├── features/   도메인별 기능 (schedule, todo, auth 등)
└── shared/     도메인과 무관한 공용 코드
```

import 방향은 `app → pages → features → shared`만 허용합니다.

## 브랜치와 커밋

- `main`: 배포, `develop`: 개발 통합
- 작업 브랜치: `feat/12-login`처럼 `타입/이슈번호-설명`
- 커밋: `feat: 로그인 화면 추가`처럼 `타입: 제목`

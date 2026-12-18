# 갤럭시 SCUM PVE 서버 웹앱

한국 SCUM PVE 갤럭시 서버를 위한 React 기반 다국어 웹앱입니다. 신규 유저 온보딩, 추천 스탯, 서버 규칙, Discord 연결, 접속 IP, 최신 SCUM 패치 기록, SCUM Wiki 발췌를 갤럭시 로고 팔레트의 사이버펑크 인터페이스 하나에서 제공합니다.

- 사이트: https://galaxy.n9k32.com

## 기준 정보

- 서버명: Galaxy PVE Server
- 서버 접속 IP: `121.137.41.200:7002`
- Discord: `https://discord.gg/VeNFX3CAwZ`
- 플레이 모드: PVE
- 서버 운영 시작: 2021
- 최신 SCUM 기준: `SCUM - Christmas Update | 1.3.6.4.182282`
- 최신 패치일: `2026-12-02`
- 패치 원문: Steam News API (앱 ID `513710`)
- 문서 갱신일: `2026-12-18`

## 주요 기능

- 한국어와 영어를 지원하는 다국어 UI
- Galaxy 영문 표기를 유지한 서버 검색·브랜딩
- 내비게이션: 모서리 HUD 헤더, 화면 하단 독, 전체 화면 메뉴, Ctrl/Cmd+K 빠른 검색(페이지·가이드·위키)
- 홈 히어로: 로고 색으로 만든 나선 은하 입자 16,000개와 별 껍질(react-three-fiber, postprocessing의 Bloom·Chromatic Aberration·Noise·Vignette), 로고 워드마크, 스크롤에 따라 카메라가 은하로 들어가는 고정 장면
- 홈 레이아웃: 벤토 그리드, 2026년 업데이트 7건을 가로로 넘기는 고정 스크롤 슬라이드
- GSAP SplitText·ScrambleText·ScrollTrigger 기반 텍스트·스크롤 연출과 Lenis 부드러운 스크롤
- motion 기반 페이지 전환, 레이아웃 애니메이션, 자석 버튼, 기울임 카드
- 2026-06-30부터 2026-12-02까지 업데이트·핫픽스 20건의 패치 타임라인과 커스텀 서버 설정 표
- 단계별 온보딩(진행 상태 저장, 목표 체크리스트)과 갤럭시 서버 팁
- SCUM Wiki 원문 발췌, 게임 개요, 문서·카테고리·이미지 검색과 이미지 라이트박스
- 일정에서 계산하는 이벤트 진행 상태
- 모든 사실에 연결된 출처 레지스트리

## 기술 스택

- React 19 (React Compiler, `@vitejs/plugin-react`의 `compiler` 옵션과 `oxc-transform-react`)
- TypeScript 7
- Vite 8
- React Router 7 (HashRouter)
- TanStack Query 5
- Tailwind CSS 4
- motion 15, GSAP 3, Lenis
- three, @react-three/fiber, postprocessing
- radix-ui, lucide-react, sonner, next-themes
- Zustand
- Zod
- oxlint, oxlint-tsgolint (타입 인식 린트)

## 설치

```bash
npm install
```

## 개발

```bash
npm run dev
```

## 프로덕션 빌드

```bash
npm run build
```

빌드는 TypeScript 프로젝트 빌드와 Vite 프로덕션 번들 생성을 함께 수행합니다.

## 미리보기

```bash
npm run preview
```

## 확인 명령

```bash
npx tsc -p tsconfig.app.json --noEmit
npx tsc -p tsconfig.node.json --noEmit
npm run lint
```

`npm run lint`는 `oxlint.config.ts` 설정으로 타입 인식 린트를 실행합니다.

## 배포

`main` 브랜치에 푸시하면 `.github/workflows/deploy.yml`이 `npm install`과 `npm run build`를 실행하고, `dist`를 GitHub Pages에 배포합니다. 커스텀 도메인 `galaxy.n9k32.com`은 저장소의 Pages 설정에 등록되어 있으며, DNS에는 `galaxy` 호스트의 CNAME 레코드를 `garnetrapture.github.io`로 둡니다.

## 디자인 기준

- 팔레트 원본: `public/assets/brand/scum-galaxy-logo.svg` (라임 `#dcf857`, 보라 `#8b5cf6`, 성운 남색 `#312e81`, 파랑 `#1d4ed8`, 우주색 `#01030a`)
- 글꼴 크기: `src/styles/responsive.css`의 닫힌 스케일만 사용하며 최소 16px, 제목 36px입니다.
- 자간: `tracking-label`, `tracking-heading` 토큰만 사용하며 한국어 문서에서는 자간을 줄입니다.
- 대비: 글자색은 두 테마 모두 배경 대비 4.5:1 이상을 유지합니다.

## 주요 경로

- `/`: 홈, 은하 히어로, 벤토 그리드, 업데이트 슬라이드, 핵심 규칙
- `/guides`: SCUM 가이드 검색
- `/guides/:guideId`: 가이드 본문, 출처, 관련 가이드
- `/wiki`: SCUM Wiki 허브, 게임 개요, 원문 발췌, 문서·카테고리·이미지 목록
- `/beginner`: 신규 유저 온보딩
- `/server-info`: 서버 정보, 지원 프로그램, 파밍 지역, 전체 규칙, 서버 설정, 패치 타임라인
- `/events`: 서버 이벤트

## 구조

- `src/pages`: 라우트별 페이지 조합
- `src/features`: 레이아웃(헤더, 하단 독, 전체 화면 메뉴, 빠른 검색), 부팅 화면, 버전·서버 정보·온보딩·위키 조합 컴포넌트
- `src/components/ui`: 공용 프리미티브(버튼, 카드, 목록 카드, 위험도 미터, 구역 카드, HUD 프레임 등)
- `src/components/motion`: 모션 프리미티브(가로 고정 스크롤, 스크롤 타임라인, 페이지 전환, 마퀴, 커서 등)
- `src/components/three`: WebGL 은하 장면
- `src/shared`: API 쿼리, 스토어, 모션 토큰, 타입, 유틸리티
- `src/styles`: 디자인 토큰, 반응형 토큰, 키프레임, 효과 클래스 (진입점 `src/index.css`)
- `src/i18n/locales`: 한국어·영어 UI 문자열

## 데이터 구조

- `src/data/current-version.data.ts`: SCUM 업데이트·핫픽스 기록, 커스텀 서버 설정, 버전 하이라이트
- `src/data/source-registry.data.ts`: 출처 레지스트리 (Steam News 출처는 버전 기록에서 파생)
- `src/data/guides.data.ts`: 가이드 본문
- `src/data/beginner-guide-complete.data.ts`: 온보딩 단계와 갤럭시 서버 팁
- `src/data/galaxy-server-info.ts`: 웰컴팩, 차량 지원, 뉴비 케어, 파밍 지역, 디스코드 채널, 합류 순서, 규칙 그룹
- `src/data/galaxy-events.data.ts`: 서버 이벤트 (진행 상태는 `src/shared/api/galaxy-events.ts`가 일정으로 계산)
- `src/data/scum-game-info.ts`: SCUM 게임 개요
- `src/data/galaxy-wiki-content.data.ts`: 갤럭시 서버 규칙, 추천 스탯, 초보 루트, 이미지 에셋 메타
- `src/data/scum-wiki-hub.data.ts`, `src/data/scum-missions.data.ts`: 위키 허브 섹션, 상인 미션
- `src/shared/types/constants.ts`: Discord URL, 서버 접속 IP, 서버 공통 상수

## 콘텐츠 기준

SCUM 공식 정보는 Steam News API(앱 ID `513710`)의 패치 원문 기준이며, 최신 항목은 2026년 12월 2일 `1.3.6.4.182282` 크리스마스 업데이트입니다. 6월 Into the Wild 업데이트부터 7월 Conditioning Facility, 8월 TEC1 Research Facility, 10월 Into the Wild 피날레, 핼러윈·11월·크리스마스 업데이트까지 기능과 서버 설정을 버전 데이터에 기록합니다.

갤럭시 서버 로컬 규칙은 서버 운영 공지 기준으로 관리하며, Discord와 서버 접속 IP는 중앙 상수에서 관리합니다.

## 아이콘 정책

화면 UI는 이모지를 사용하지 않습니다. 모든 상태, 카테고리, CTA, 서버 정보 표시는 `lucide-react` 아이콘으로 정의합니다.

## 라이선스와 고지

이 웹앱은 갤럭시 서버 정보 제공용 팬 가이드입니다. SCUM은 Gamepires의 저작권 게임입니다. 게임 시스템과 패치 정보는 업데이트에 따라 변경될 수 있으므로 정기 업데이트 확인이 필요합니다.

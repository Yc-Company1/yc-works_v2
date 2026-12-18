# work_log.md — YC Works 작업 일지

> 매 작업 완료 시 아래에 시간순으로 append 한다.
> 형식: `## [YYYY-MM-DD HH:MM] STEP N: 작업명`

---

## [2026-09-01 09:XX] 프로젝트 킥오프

- Claude AI(형님과 대화하는 저)가 5종 세트 초안 작성
- CLAUDE.md, docs/current_state.md, docs/work_log.md (이 파일), docs/next_tasks.md 생성
- STEP 0 프롬프트 준비 완료
- 아직 실제 코드 작업 없음

---

<!-- 아래부터 Claude Code가 append -->

## [2026-09-01 19:00] STEP 0: 프로젝트 초기 세팅 완료

### 설치된 패키지 및 버전
| 패키지 | 버전 |
|--------|------|
| astro | 7.2.10 |
| @tailwindcss/vite | 4.3.3 |
| tailwindcss | 4.3.3 |
| @astrojs/react | 6.0.5 |
| react / react-dom | 19.2.8 |
| @types/react | 19.2.18 |
| @types/react-dom | 19.2.5 |
| @astrojs/cloudflare | 14.2.6 |
| wrangler | 4.127.1 |
| gsap | 3.15.0 |
| @gsap/react | 2.1.2 |
| lenis | 1.3.26 |

### 생성된 파일
- `src/styles/global.css` — Tailwind v4 @import + Cyber Tech @theme 팔레트
- `src/layouts/BaseLayout.astro` — 공통 HTML 뼈대
- `src/pages/index.astro` — "YC Works" 랜딩 스켈레톤
- `src/scripts/gsap-setup.ts` — GSAP 플러그인 등록
- `README.md` — 개발/빌드 안내
- 폴더 구조 전체 (components/sections, ui, react, content/works, platforms, reviews, scripts, assets)

### 발생한 이슈
1. `npm create astro@latest . -- ...` 명령이 현재 폴더가 비어있지 않아 `./verdant-velocity` 하위 폴더에 생성
   → 파일들을 수동으로 상위 폴더로 복사 후 하위 폴더 삭제로 해결
2. 첫 `npm run build` 시 Windows 파일 잠금(EBUSY) 에러
   → `node_modules/.vite` 캐시 삭제 후 재빌드로 해결

### 테스트 결과
- `npm run dev`: ✅ 정상 시작 (localhost:4321)
- `npm run build`: ✅ dist/ 정상 생성 (1 page, 14.69s)

---

## [2026-09-01 19:15] STEP 1: 콘텐츠 컬렉션 스키마 정의 및 데이터 배치 완료

### 처리된 파일
- `src/content.config.ts` (신규) — Astro 7 Content Layer API 형식
- `src/content/works/` — 16개 MD 파일 배치
- `src/content/platforms/` — 5개 MD 파일 배치
- `src/content/reviews/` — 13개 MD 파일 배치
- `src/pages/index.astro` — 컬렉션 로드 테스트 코드로 교체

### 발생한 이슈
1. `src/content/config.ts` (레거시 API)로 배치했더니 Astro 7이 거부
   - 에러: `[LegacyContentConfigError] Found legacy content config file`
   - Astro 7은 Content Layer API를 요구하며 파일 위치도 `src/content.config.ts`(루트 수준)여야 함
   - 해결: `src/content.config.ts`에 `glob()` loader를 사용한 새 형식으로 재작성

### 테스트 결과
- `npm run astro sync`: ✅ 타입 자동 생성
- `npm run build`: ✅ 성공 (2.08s)
- works: **16개** 로드 ✓
- platforms: **5개** 로드 ✓
- reviews: **13개** 로드 ✓
- Featured Works: **5개** (TCG커머스, TCG라이브개봉, ERP, 농심자동화, RAG AI비서) — order 정렬 정확

---

## [2026-09-01 19:30] STEP 2: BaseLayout + 헤더/푸터 + Lenis 스무스 스크롤 완료

### 생성/수정된 파일
- `src/styles/global.css` — 폰트 3종 @import 추가, --font-* 값을 Variable 패밀리명으로 업데이트
- `src/layouts/BaseLayout.astro` — 전면 교체 (OG/Twitter meta, Header/Footer 포함, Lenis 초기화)
- `src/components/layout/Header.astro` (신규) — fixed, 데스크톱 nav, 스크롤 시 blur
- `src/components/layout/MobileMenu.tsx` (신규) — React 아일랜드, 오른쪽 슬라이드 패널
- `src/components/layout/Footer.astro` (신규) — KST 실시간 시계
- `src/scripts/lenis-setup.ts` (신규) — GSAP ticker sync, reduced-motion/터치 비활성화
- `src/pages/index.astro` — STEP 2 검증 화면으로 교체
- `public/favicon.svg` — YC 로고 플레이스홀더

### 설치된 패키지
| 패키지 | 용도 |
|--------|------|
| @fontsource-variable/geist | Geist Variable sans-serif |
| @fontsource-variable/geist-mono | Geist Mono Variable monospace |
| @fontsource-variable/space-grotesk | Space Grotesk Variable display |

### 발생한 이슈
- 없음 (첫 빌드 성공)

### 테스트 결과
- `npm run build`: ✅ 성공 (4.43s)
- 빌드 출력: 헤더/nav/푸터 HTML 구조 확인
- woff2 폰트 파일 번들링 확인 (Geist, Geist Mono, Space Grotesk 모두)

---

## [2026-09-01 19:50] STEP 3: HeroTerminal 섹션 완료

### 생성/수정된 파일
- `src/components/sections/HeroTerminal.astro` (신규) — 터미널 UI + 타이핑 + ScrollTrigger pin
- `src/pages/index.astro` — HeroTerminal 컴포넌트 삽입, STEP 2 검증 코드 제거

### 구현 내용
- 터미널 창: 사이버 톤 dot 3개 (시안/보라), Geist Mono, 다크 bg + cyan/purple glow
- GSAP TextPlugin 5줄 타이핑 시퀀스 (자동 재생, 약 3.1s)
  - `> yc.company --list-projects` (0.9s)
  - `> loading manifest...` (0.5s)
  - `> 16 works verified ✓` (0.6s)
  - `> 5 platforms in production ✓` (0.6s)
  - `> opening portfolio...` (0.5s)
- 타이핑 완료 후 블링킹 커서 (CSS step-end animation)
- 타이핑 완료 후 h1 카피 fade-in (opacity 0 → 1, translateY 2rem → 0)
  - "Systems that" + "build themselves" (cyan→purple gradient)
  - "결과물로 증명하는 소프트웨어 개발" (Mono, secondary color)
- 스크롤 힌트 (데스크톱 전용 하단 arrow)
- 데스크톱(≥1024px): ScrollTrigger pin (end: "+=100%") + scrub: 0.6 fade-out
  - 전반 50%: 유지
  - 후반 50%: 터미널/카피 fade-out + scale(0.92) + translateY(-40px)
- 모바일: pin 없이 자동 재생만
- prefers-reduced-motion: gsap.set()으로 즉시 텍스트 표시, 애니메이션 건너뜀

### 발생한 이슈
- 없음 (첫 빌드 성공)

### 테스트 결과
- `npm run build`: ✅ 성공 (1.80s)

---

## [2026-09-01 20:05] STEP 3.1: HeroTerminal에 YC SVG 브랜드 애니메이션 추가

### 수정된 파일
- `src/components/sections/HeroTerminal.astro` — YC SVG 삽입 + DrawSVGPlugin 로직 추가

### 구현 내용
- SVG `viewBox="0 0 900 500"` 배경 레이어 (z-0, 터미널 z-10, 카피 z-20)
- Y path: `M 100 80 L 250 260 L 400 80 M 250 260 L 250 420` (stroke only, fill=none)
- C path: 이차 베지어 4개로 열린 반원 형태
- `linearGradient` `#00D4FF → #9D5CFF` (hex 하드코딩, SVG stop은 CSS 변수 지원 불안정)
- `feGaussianBlur` SVG 필터로 시안 글로우 효과
- DrawSVGPlugin `drawSVG: "0% 0%"` 초기값 → `"0% 100%"` (1.4s, stagger 0.15)
- YC 등장(opacity 0.7) → drawing 완성 → 배경으로 흐려짐(opacity 0.18)
- 타이핑 timeline delay `0.4 → 1.2`로 조정 (YC drawing과 병렬 진행)
- 데스크톱 스크롤 시 YC `scale 1.6` + `opacity 0` scrub 0.5
- 모바일: pin 없이 YC drawing 정상 재생
- prefers-reduced-motion: `drawSVG: "0% 100%"` 즉시 설정, opacity 0.25

### 발생한 이슈
- 1차 빌드 시 Windows EBUSY(파일 잠금) — 재시도로 해결

### 테스트 결과
- `npm run build`: ✅ 성공 (1.29s)

---

## [2026-09-04 12:30] STEP 3.2: Kling 영상으로 HeroBrand 완전 재작성

### 생성/삭제/수정된 파일
- `src/components/sections/HeroTerminal.astro` (삭제) — 터미널 UI + SVG YC + DrawSVG 코드 전체 제거
- `src/components/sections/HeroBrand.astro` (신규) — Kling 영상 배경 컴포넌트
- `src/pages/index.astro` (수정) — import/사용 HeroTerminal → HeroBrand

### 배치된 정적 자산
- `public/videos/yc-hero.mp4` (7.08MB) — Kling AI 생성 YC 브랜드 영상 (형님 배치)
- `public/videos/yc-hero-poster.jpg` (52KB) — 영상 마지막 프레임 poster (형님 배치)

### 구현 내용
- `<video>` 풀스크린 커버: `object-cover`, `autoplay muted playsinline preload="metadata"`
- `onended`: `video.pause()` + `currentTime = duration - 0.05` (마지막 프레임 유지, loop 없음)
- 카피 fade in: GSAP `delay: 3.0` (영상 3초 후)
- 스크롤 힌트: `delay: 3.5`
- 하단 그라디언트 오버레이: 가독성 확보 (0% → 50% 투명, 50% → 100% 점진 다크)
- 데스크톱 Pin: ScrollTrigger `end: "+=100%"`, `anticipatePin: 1`
- 스크롤 fade out 3단계:
  - 힌트: start "top-=20%" ~ "top-=50%" (일찍 사라짐)
  - 카피: start "top-=60%" ~ "top-=100%"
  - 영상: start "top-=40%" ~ "top-=100%" (scale 1.08 포함)
- 모바일: pin 없이 동일 영상 재생
- prefers-reduced-motion: `video.pause()`, `removeAttribute("autoplay")`, 카피 즉시 표시

### 발생한 이슈
- 없음

### 테스트 결과
- `npm run build`: ✅ 성공 (2.59s)

---

## [2026-09-04 12:50] STEP 4: ImpactNumbers 섹션 완료

### 생성/수정된 파일
- `src/components/sections/ImpactNumbers.astro` (신규) — 슬롯머신 + Editorial 비대칭 배치
- `src/pages/index.astro` (수정) — ImpactNumbers 추가, STEP 5 placeholder 삽입

### 구현 내용
- **레이아웃**: CSS Grid 12-col 비대칭
  - ① 16 projects: col-span-4 (좌상단, 140px)
  - ② 43 회: col-start-5 col-span-7 (중앙 우측, 260px, 시안→보라 그라디언트)
  - ③ 285 건: col-start-2 col-span-5 (좌하단, 130px)
  - ④ 5.0★: col-start-9 col-span-4 (우하단, 130px + 별 5개)
- **슬롯머신**: `rollDigit()` 함수
  - 0~9 두 사이클 돌고 finalDigit 도달
  - GSAP power3.out ease, duration 1.4~1.7초 (자리별 +0.15)
  - 자리별 delay 0.1s stagger (진짜 슬롯머신 느낌)
- **5.0★ 카드**: `data-target-value` 개별 속성, 별 5개 back.out(1.7) stagger 0.08
- **라벨/배지**: 숫자 완성 후 0.2s 딜레이, opacity 0→1 fade
- **ScrollTrigger**: 카드별 `once: true`, `start: "top 80%"`, 카드 간 0.15s stagger
- **모바일**: col-span-12 fallback, 크기 위계 유지 (140px/120px/80px)
- **prefers-reduced-motion**: 최종값 즉시 표시

### 발생한 이슈
- 없음

### 테스트 결과
- `npm run build`: ✅ 성공 (1.40s)

---

## [2026-09-04 13:05] STEP 4.1: ImpactNumbers 개선 완료

### 수정된 파일
- `src/components/sections/ImpactNumbers.astro` (전면 수정)

### 구현 내용

**정보 밀도 강화**
- 4개 카드 모두 설명 문장 + 부가 배지 2개 추가
- 단위 폰트 확대: `text-2xl/3xl` → `text-4xl/5xl/6xl` (font-display font-light)
- 단위 영문 통일: projects / migrations / tests / rating

**배경 워터마크 2종**
- 좌측 세로 "IMPACT" (lg 이상, writing-mode: vertical-rl, opacity 3%)
- 43 카드 뒤 초대형 "43" (absolute, opacity 4%, pointer-events-none)

**43 그라디언트 fix (핵심)**
- 슬롯머신 도는 동안: solid `text-[var(--color-accent-cyan)]` (안정적)
- 완료 직후 `gsap.delayedCall(totalDuration + 0.05)`: `.is-gradient` 클래스 추가
- `.impact-hero.is-gradient`: `background: linear-gradient(135deg, #00D4FF, #9D5CFF)` + `-webkit-background-clip: text`
- Firefox 미지원 `@supports not (-webkit-background-clip)` fallback: solid cyan 유지
- 카드 ② HTML에서 gradient wrapper span 제거, numberEl에 직접 solid color

**reduced-motion 처리**
- 히어로 카드: 즉시 `.is-gradient` 클래스 추가

**여백 축소**
- `gap-y-20 md:gap-y-28` → `gap-y-12 md:gap-y-16 lg:gap-y-20`

### 발생한 이슈
- 없음

### 테스트 결과
- `npm run build`: ✅ 성공 (1.32s)

---

## [2026-09-04 13:20] STEP 4.2: ImpactNumbers 완전 재작성

### 수정된 파일
- `src/components/sections/ImpactNumbers.astro` (완전 교체)

### 재작성 사유
- digit-slot span 여러 개 방식 → 컨테이너 폭 초과 시 줄바꿈 발생 (16 세로 표시 버그)
- 한글 라벨 폰트 품질 (Geist Variable 한글 미지원)
- 배경 워터마크가 시각적으로 겉돌아 삭제 요청

### 주요 변경
- **애니메이션**: digit-slot 슬롯머신 → 단일 텍스트 노드 카운트업 (power3.out)
  - 16 / 43 / 285: `data-type="int"` → `Math.floor()` 표시
  - 5.0: `data-type="decimal"` → `toFixed(1)` 표시
- **영문 전환**: 섹션 헤더 "Not words. Numbers." + 4개 카드 전체 영문
  - projects / migrations / tests / rating
  - Client projects delivered / Zero-downtime DB migrations / Regression tests / Soomgo average rating
- **배경 워터마크 삭제**: 좌측 IMPACT + 43 초대형 숫자 모두 제거
- **CSS .badge**: 공통 배지 클래스 추출 (13px, border, rounded-full)
- **43 그라디언트 fix 유지**: solid cyan 카운트업 → duration+0.1s 후 .is-gradient 클래스
- **별 5개**: back.out(1.7) stagger 0.08 유지
- **reduced-motion**: 즉시 최종값 + .is-gradient 즉시 적용

### 삭제된 구조
- `.digit-slot` span, `data-position`, `data-digits`, 슬롯머신 `rollDigit()` 함수
- 좌측 세로 IMPACT 워터마크 (writing-mode: vertical-rl)
- 43 카드 뒤 초대형 숫자 워터마크 (absolute positioned)

### 테스트 결과
- `npm run build`: ✅ 성공 (1.42s)

---

## [2026-09-04 13:30] STEP 4.3: ImpactNumbers 서브텍스트 3종 튜닝

### 수정된 파일
- `src/components/sections/ImpactNumbers.astro` (부분 수정)

### 변경 내용

**Change 1 — 설명 p 업그레이드** (4곳, replace_all)
- `text-lg md:text-xl text-[var(--color-text-secondary)]` -> `text-xl md:text-2xl text-[var(--color-text-primary)] font-medium`
- 주 설명 문장을 더 크고 밝게, 시각적 위계 강화

**Change 2 — 부설명 p 업그레이드** (4곳, replace_all)
- `text-sm md:text-base text-[var(--color-text-muted)]` -> `text-base md:text-lg text-[var(--color-text-secondary)]`
- 부가 설명을 가독성 좋은 크기+색상으로

**Change 3 — .badge CSS 업그레이드**
- padding: `0.375rem 0.875rem` -> `0.5rem 1.125rem` (넓어짐)
- font-size: `0.8125rem` (13px) -> `0.9375rem` (15px) (읽기 편한 크기)
- font-weight: 추가 (`500`)
- color: `var(--color-text-muted)` -> `var(--color-text-secondary)` (더 밝게)

### 테스트 결과
- `npm run build`: SUCCESS (1.38s)

---

## [2026-09-04 14:20] STEP 5: HorizontalWorks 섹션 완료

### 생성/수정된 파일
- `src/components/sections/HorizontalWorks.astro` (신규)
- `src/pages/index.astro` (HorizontalWorks 추가, STEP 6 placeholder로 교체)

### 구현 내용

**데이터 로드**
- getCollection("works") -> featured: true 필터 -> order 정렬 -> slice(0, 5)
- 5개 확인: tcg-commerce-platform(1), tcg-live-opening-shop(2), integrated-erp-system(3), nongshim-event-content-summary(4), company-ai-assistant-rag(5)

**레이아웃 5종 (A~E variant)**
- A: 2-col grid, 좌 인덱스+타이틀+설명+스택, 우 초대형 지표 (43)
- B: flex col, 상단 인덱스+배지, 중앙 초대형 타이틀, 하단 설명+스택
- C: flex row, 좌 초대형 인덱스 번호(clamp)+배지, 우 타이틀+설명+지표+스택
- D: 상대 배치, 배경 NONGSHIM 워터마크(opacity 0.05), 상단 인덱스+배지+클라이언트, 중단 타이틀+설명, 하단 스택+지표
- E: 2-col grid (A 반전), 좌 초대형 지표+레이블, 우 배지+인덱스+타이틀+설명+스택

**그라디언트 배경 (5개)**
- Card 1: deep cyan (#0A2A3A -> #003D5C -> #001F30)
- Card 2: purple (#2A0A3A -> #4A0080 -> #1F0030)
- Card 3: cyan-purple mixed (#0A1F3A -> #003060 -> #400070)
- Card 4: deep cyan dark (#002A3A -> #004060 -> #001A2A)
- Card 5: purple-pink (#3A0A4A -> #6D1580 -> #8A2A5A)

**GSAP 가로 pin**
- trigger: #horizontal-pin-container (h-screen)
- start: "top top", end: "+=" + (track.scrollWidth - window.innerWidth)
- pin: true, pinSpacing: true, scrub: 1
- invalidateOnRefresh: true (resize 재계산), anticipatePin: 1
- isDesktop matchMedia("(min-width: 1024px)") + !prefersReducedMotion 조건 분기

**모바일 fallback**
- hidden lg:block (데스크톱 트랙) / lg:hidden (모바일 세로 스택)
- 5개 카드를 space-y-5 세로 배치

**스타일**
- .hw-badge-cyan: rgba(0,212,255,0.55) border + #00D4FF text
- .hw-badge-outline: rgba(255,255,255,0.25) border + white/80 text
- .hw-stack-tag: mono 0.75rem, rgba(255,255,255,0.07) bg, border rgba(255,255,255,0.12)

**주의 사항**
- Layout D 배경 워터마크: work.data.client("농심") 대신 "NONGSHIM" 영문 하드코딩 (Space Grotesk 한글 미지원)
- 카드별 containerAnimation fade는 보류 (단순 pin만 사용)

### 테스트 결과
- `npm run build`: SUCCESS (1.45s)

---

## [2026-09-04 14:35] STEP 5.1: HorizontalWorks 배지 확대 + thumbnail 배경 지원

### 수정된 파일
- `src/components/sections/HorizontalWorks.astro` (수정)
- `docs/how-to-add-thumbnails.md` (신규 생성)

### 변경 내용

**배지 크기 확대**
- .hw-badge: font-size 0.75rem -> 1.125rem (12px -> 18px)
- .hw-badge: padding 0.375rem 0.875rem -> 0.5rem 1.125rem
- 이미 Astro 컴포넌트 스코프 격리 -> 다른 페이지 badge 영향 없음

**데스크톱 카드 thumbnail 배경 지원**
- .horizontal-card 내부, 노이즈 텍스처 바로 앞에 조건부 렌더링 추가
- work.data.thumbnail 있을 때: <img> opacity-20 z-0 + <div> bg-black/40 z-0
- thumbnail 없으면 기존 그라디언트만 표시 (fallback 자동)
- 기존 레이아웃 콘텐츠(A~E)는 relative z-10으로 이미지 위에 표시

**모바일 카드 thumbnail 배경 지원**
- article에 mobile-work-card 클래스 추가
- 동일 thumbnail 조건부 렌더링 추가
- 기존 콘텐츠 div에 relative z-10 추가 (이미지 위로)

**사용 가이드 문서**
- docs/how-to-add-thumbnails.md 작성
- 폴더 구조, MD 수정 방법, 5개 대상 프로젝트 파일명 안내

### 테스트 결과
- `npm run build`: SUCCESS (1.39s)

---

## [2026-09-04 14:45] STEP 5.2: HorizontalWorks 배지 Quicksand 폰트 적용

### 수정된 파일
- `package.json` (@fontsource-variable/quicksand 5.3.0 추가)
- `src/styles/global.css` (@import 추가)
- `src/components/sections/HorizontalWorks.astro` (.hw-badge font-family 변경)

### 변경 내용

**패키지 설치**
- @fontsource-variable/quicksand@5.3.0

**global.css**
- @import "@fontsource-variable/quicksand" 추가 (다른 3개 폰트 아래)

**HorizontalWorks.astro .hw-badge CSS**
- font-family: var(--font-mono) -> "Quicksand Variable", "Malgun Gothic", "Apple SD Gothic Neo", sans-serif
- letter-spacing: 0.02em -> 0 (모노 폰트 자간 리셋)
- 나머지 (padding, font-size, font-weight, border-radius 등) 그대로 유지

**스코프 격리**
- .hw-badge는 HorizontalWorks.astro 컴포넌트 스코프
- ImpactNumbers .badge, .hw-stack-tag 등 다른 곳 폰트 영향 없음

**한글 fallback**
- Quicksand는 라틴 전용 -> 한글은 Malgun Gothic(Win) / Apple SD Gothic Neo(Mac) 폴백

### 테스트 결과
- `npm run build`: SUCCESS (1.55s)
- 1차 빌드 시 Windows EBUSY (dist/.prerender 잠금) -> 2차 빌드 성공 (Known Windows issue)

---

## [2026-09-05 13:25] STEP 6: BentoGrid 섹션 완료

### 생성/수정된 파일
- `src/components/sections/BentoGrid.astro` (신규)
- `src/pages/index.astro` (BentoGrid 추가, STEP 7 placeholder로 교체)

### 구현 내용

**데이터 로드 및 정렬**
- getCollection("works") 전체 16개
- 정렬: Featured(featured:true) 우선 → order asc → 일반은 date desc
- toSlug(work.id): "tcg-commerce-platform.md" -> "tcg-commerce-platform"
  (Content Layer API는 work.slug 없음, work.id 사용 필수)

**그리드 레이아웃**
- grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
- auto-rows-[200px] md:auto-rows-[220px], grid-flow-dense
- Featured: sm:col-span-2 sm:row-span-2 (= 400px/440px 높이)
- 일반: 1x1 (200px/220px)

**필터 칩**
- 카테고리 순서 고정: CATEGORY_ORDER 배열 기준 (schema enum 순서)
- 영문 라벨: Software / Automation / Websites / VBA & Macros / Others / All Works
- 카운트 자동 계산 (categoryCounts 객체)
- 칩 좌우 모바일 가로 스크롤 (-mx-6 px-6 md:mx-0 pattern)
- aria-pressed, focus-visible 접근성 처리

**GSAP Flip 애니메이션**
- Flip.getState(cards) → DOM 변경(display none/show) → Flip.from()
- 옵션: duration 0.55, ease power2.inOut, absolute: true, scale: true
- onEnter: fromTo opacity 0→1 + scale 0.85→1 (0.35s)
- onLeave: to opacity→0 + scale→0.85 (0.25s)
- prefersReducedMotion: Flip 없이 즉시 applyFilter()

**카드 디자인**
- 카테고리별 그라디언트 5종 (HorizontalWorks와 동일 톤)
- thumbnail 조건부 이미지 배경 (opacity-20 + bg-black/40)
- bento-badge: Quicksand Variable, 0.75rem, backdrop-blur
- bento-badge-featured: 별(★), 1.75rem 원형, cyan border
- bento-stack-tag: Geist Mono, 0.7rem (Featured 카드만)
- hover: scale(1.015) CSS transition + 화살표 아이콘 (opacity 0→1)
- hover 오버레이: bg-white/[0.05]

**주의 사항**
- work.slug 사용 불가 (Content Layer API). work.id에서 .md 제거
- /works/[slug] 는 STEP 10에서 생성 예정 → 지금 클릭하면 404 (정상)

### 테스트 결과
- `npm run build`: SUCCESS (2.83s, TypeScript 에러 없음)

---

## [2026-09-05 13:45] STEP 6.1: BentoGrid 3종 버그픽스

### Fix 1: Flip 끊김 해결
- `display: none` 방식 완전 폐기
- `.bento-card.is-filtered-out { position: absolute; opacity: 0; pointer-events: none; visibility: hidden; }` CSS 추가
- `applyFilter()` → `classList.add/remove("is-filtered-out")` 로 전환
- `Flip.from(state, { ... })` 에서 `absolute: true` 제거

### Fix 2: 카테고리 색상 대비 강화
- 소프트웨어 개발: Cyan 계열 (#0A3A5A → #005080)
- 자동화: Emerald/Green 계열 (#0A3A2A → #005040)
- 웹사이트: Purple 계열 (기존 유지)
- VBA / 매크로: Amber/Bronze 계열 (#3A2A0A → #604010)
- 기타: Rose/Pink 계열 (#3A0A2A → #5A0040)

### Fix 3: Featured 카드 이미지 하이브리드 레이아웃
- Featured + thumbnail 있음: 상단 60% 이미지 슬롯 + 하단 40% 다크 패널 (rgba(0,0,0,0.75) + backdrop-blur)
- Featured + thumbnail 없음: 기존 그라디언트 배치 유지
- 일반 카드 + thumbnail: opacity 20% 배경 방식 유지 (변경 없음)
- 화살표 hover 아이콘 z-index: z-30으로 이미지 패널 위에 표시

### 추가 작업
- `docs/how-to-add-thumbnails.md`에 BentoGrid 섹션 추가 (하이브리드 레이아웃 구조 다이어그램 포함)

### 빌드 결과
- `npm run build`: ✅ 성공 (1.96s)

---

## [2026-09-05 14:00] STEP 6.2: BentoGrid F+디테일 방식 완전 재작성

### 변경 방향
그라디언트 카드 방식(SaaS 대시보드 느낌) → Editorial Minimalism (Basement Studio, Cursor, Rauno.me 톤)

### 카드 디자인 재설계
- **배경**: 매트 다크 `#12121A` 통일, 그라디언트 완전 제거
- **좌측 accent 라인**: 2px 세로선, 카테고리 색상 5종 (Cyan/Emerald/Purple/Amber/Rose), 평상시 30% 길이
- **번호 표시**: `01 / 16` 형식, Geist Mono, 35% opacity
- **Featured 별 마크**: accent 색상 border + rgba 배경 blur
- **카테고리 라벨**: 카드 하단 accent 색상으로 표시 (이전 배지 → 인라인 텍스트로)

### 호버 인터랙션 3중 레이어
1. 배경 `#12121A → #1A1A26` (transition-colors)
2. accent 라인 30% → 90% (500ms cubic-bezier(0.65, 0, 0.35, 1))
3. 이미지 슬라이드 인 (위에서 아래, 동일 500ms) — thumbnail 있을 때만
4. 화살표 우측 하단 fade in + translate (300ms)

### 필터 로직 유지
- STEP 6.1 `.is-filtered-out` CSS 클래스 방식 그대로 유지
- Flip.from() `absolute:true` 제거 상태 유지

### 추가 작업
- `docs/how-to-add-thumbnails.md`: STEP 6.2 섹션으로 교체 (슬라이드 인 방식 반영)

### 빌드 결과
- `npm run build`: ✅ 성공 (1.62s), 에러 0건

---

## [2026-09-05 14:10] STEP 6.3: BentoGrid 서브 텍스트 가독성 + PC 최적화

### 가독성 강화 (opacity 상향)
- 요약 (summary): white/60 → white/80
- 년도: white/40 → white/70 (text-white/70 상속)
- 슬래시: white/30 → white/40
- 번호 (.card-number): rgba 35% → 60%
- 번호 슬래시: rgba 18% → 40%
- 카테고리 라벨: font-medium 추가

### PC 최적화 (xl/2xl 브레이크포인트 추가)
- 컨테이너: max-w-7xl + xl:max-w-[1600px] + xl:px-20
- 그리드: xl:gap-6 / xl:auto-rows-[280px] / 2xl:auto-rows-[320px]
- Featured 타이틀: xl:text-5xl / 2xl:text-6xl
- 일반 타이틀: xl:text-2xl / 2xl:text-3xl
- 요약: xl:text-lg / 2xl:text-xl + xl:max-w-lg
- 카테고리/년도: xl:text-base
- 번호: 13px → xl 15px (@media min-width: 1280px)
- Featured padding: xl:p-10 / 2xl:p-12
- 일반 padding: xl:p-6 / 2xl:p-7
- 섹션 헤더: xl:text-6xl / 2xl:text-7xl + xl:max-w-4xl

### 빌드 결과
- `npm run build`: ✅ 성공 (1.57s)

---

## [2026-09-05 14:20] STEP 6.4: BentoGrid 완전 폐기, InfiniteWorksList 신규 구현

### 변경 내용
- STEP 6/6.1/6.2/6.3 결과물(BentoGrid.astro) 완전 폐기
- 큰 타이포 무한 마퀴 방식으로 완전 재구축

### 신규: InfiniteWorksList.astro
- CSS `@keyframes marquee` 좌→우 자동 흐름 (60s loop, 모바일 30s)
- 프로젝트명 초대형 반응형 타이포 (64→96→128→160→192px)
- `translateX(-50%)` seamless loop (항목 2번 반복)
- 호버 시 마퀴 정지 (animation-play-state: paused)
- 호버 시 accent 색상 변화 (CSS var --accent-color)
- :has() 셀렉터로 다른 항목 opacity 0.2 흐림
- 이미지 팝업: requestAnimationFrame lerp 커서 tracking (thumbnail 있을 때만)
- ScrollTrigger getVelocity() 스크롤 속도 반응 (max speedFactor 6x)
- 모바일: 팝업 없음, 마퀴만 자동 재생
- Reduced motion: animation:none + flex-wrap 정적 나열

### 삭제
- `src/components/sections/BentoGrid.astro` 완전 삭제

### 파일 수정
- `src/pages/index.astro`: BentoGrid → InfiniteWorksList import/usage 교체
- BentoGrid 참조 grep 확인: 0건

### 빌드
- `npm run build`: ✅ 성공 (1.59s)

---

## [2026-09-05 14:48] STEP 6.5: InfiniteWorksList 폐기 + WorksGallery 신규 구현

### 변경 내용
- InfiniteWorksList.astro (큰 타이포 마퀴 방식) 완전 폐기
- 3-type 하이브리드 Bento 갤러리로 완전 재구축

### 삭제
- `src/components/sections/InfiniteWorksList.astro` 완전 삭제

### 신규: WorksGallery.astro
4가지 카드 타입 자동 분기:
- **A. image**: thumbnail 있는 카드 (배경 이미지 + 하단 캡션 그라디언트)
- **B. metric**: 숫자 지표 강조 (큰 숫자 + 라벨) — 3개 슬러그
- **C. highlight**: 특성 문구 강조 (큰 문구 + 서브 라벨) — 7개 슬러그
- **D. default**: 제목 + 스택 태그 — 나머지 6개

WORK_METRICS 확정 매핑 (실제 파일명 기준):
- tcg-commerce-platform → metric "43" zero-downtime migrations
- emission-allowance-adjustment-excel-macro → metric "49만" cells auto-processed
- openalex-asia-country-check → metric "92,470" records verified
- integrated-erp-system → highlight "All-in-One"
- company-ai-assistant-rag → highlight "Document AI"
- tcg-live-opening-shop → highlight "Live Commerce"
- nongshim-event-content-summary → highlight "Multi-source"
- construction-band-auto-upload → highlight "무인 자동화"
- stock-bridge-32-64bit → highlight "32/64bit Bridge"
- naver-real-estate-telegram-alert → highlight "즉시 알림"

카테고리 필터 + GSAP Flip 재배치 유지:
- 필터 칩 (aria-pressed + 카운트 표시)
- `.is-filtered-out` CSS 클래스 방식
- Flip.from() duration 0.6s, onEnter/onLeave opacity+scale 애니메이션

레이아웃:
- Bento grid-flow-dense, sm:col-span-2 / lg:col-span-2 lg:row-span-2 (Featured)
- auto-rows-[240px] md / xl:auto-rows-[280px] / 2xl:auto-rows-[320px]
- 좌측 accent 라인 (2px, 30%→90% on hover)
- 호버 화살표 (우측 하단 fade+translate)

접근성:
- filter-chip: role="tab", aria-pressed
- works-grid: role 없음 (anchor로 직접 접근)
- focus-visible 스타일 전체 적용
- prefers-reduced-motion: 전환 없음

### 파일 수정
- `src/pages/index.astro`: InfiniteWorksList → WorksGallery import/usage 교체
- InfiniteWorksList 참조 grep 확인: 0건

### 빌드
- `npm run build`: ✅ 성공 (2.29s)

---

## [2026-09-05 15:31] STEP 6.5 (통합): Content Collection 정리 + WorksGallery 완성

### 변경 사유
- TCG 커머스 + TCG 라이브 개봉이 동일 사이트인데 두 카드로 분리 → 통합
- 배출허용량 조정툴 (49만 셀) 임팩트 높아 Featured 승급 필요

### Content Collection 정리

**삭제**
- `src/content/works/tcg-live-opening-shop.md` (TCG 커머스에 통합)

**수정 (tcg-commerce-platform.md)**
- title: "TCG 카드 커머스 플랫폼 구축·운영" → "TCG 카드 종합 커머스 플랫폼"
- summary: 라이브 개봉 서비스 언급 추가

**Featured order 재배정**
- tcg-commerce-platform: order 1 (유지)
- integrated-erp-system: order 3 → 2
- nongshim-event-content-summary: order 4 → 3
- company-ai-assistant-rag: order 5 → 4
- emission-allowance-adjustment-excel-macro: featured false→true, order 6→5 (신규 승급)

### HorizontalWorks.astro
CARD_METRICS 재매핑 (Index 0~4):
- 0: "43" zero-downtime migrations (TCG 커머스)
- 1: "ALL-IN-ONE" purchase · sales · inventory · CRM (통합 ERP)
- 2: "2 sources" instagram + homepage unified (농심)
- 3: "RAG" document AI · in-house corpus (RAG AI)
- 4: "49만" cells auto-processed · VBA (배출허용량) ← NEW

CARD_WATERMARKS 업데이트:
- ["", "", "NONGSHIM", "DOCUMENT AI", ""]
  (농심 index 2→2 유지, RAG index 3에 "DOCUMENT AI" 추가)

### ImpactNumbers.astro
- data-target="16" → "15" (TCG 라이브 삭제 반영)

### WorksGallery.astro
- "tcg-live-opening-shop" highlight 항목 제거 (파일 삭제)
- "Multi-source" → "Multi-source Sync" (농심 특성 카드 라벨 정확화)
- 총 15개 프로젝트 (동적 길이 자동 반영)

### 카드 타입 분포 (15개)
- metric: 3개 (43 / 49만 / 92,470)
- highlight: 6개 (All-in-One / Document AI / Multi-source Sync / 무인 자동화 / 32/64bit Bridge / 즉시 알림)
- default: 6개 (expense-tracking 외 5개)
- image: 0개 (thumbnail 추가 시 자동 타입 A)

### 빌드
- `npm run build`: ✅ 성공 (3.14s), 에러 0건

---

## [2026-09-05 16:06] STEP 7: PlatformsShowcase 완료

### Content Collection platforms 정리

**스키마 수정 (content.config.ts)**
- `url: z.string().url()` → `z.string().url().optional()` (PromptForge URL 없음)
- status enum에 `"개발 중"`, `"완성"` 추가
- `thumbnail: z.string().optional()` 필드 추가

**삭제**: demandproof.md, nexus-erp.md (새 플랫폼 목록에 없음)

**유지**: haejukke.md (order 1, 운영 중), automatehub.md (order 2, 운영 중)

**수정**: code-battle.md — order 3→4

**신규 생성**:
- portpick.md — PortPick, port-pick.vercel.app, 개발 중, order 3
- promptforge.md — PromptForge, Desktop application, 완성, order 5, url 없음

### PlatformsShowcase.astro (신규)

**마퀴 방식**
- CSS `@keyframes platforms-marquee` translateX(-50%), 60s 데스크톱 / 40s 모바일
- 항목 2× 반복 (seamless loop)
- 호버 시 animation-play-state: paused
- :has() 셀렉터로 나머지 카드 opacity 0.35 흐림

**카드 구성 (전면 링크 overlay 방식)**
- URL 있는 카드: z-50 투명 `<a>` overlay → 클릭 시 새 탭 이동
- PromptForge: URL 없어서 링크 없음 (div만)
- 배경: thumbnail 있으면 이미지, 없으면 PLATFORM_GRADIENTS 5종
- 상태 뱃지: z-30, 우상단, 4종 색상 (운영 중=Emerald / 베타 운영=Amber / 개발 중=Purple / 완성=Cyan)
- status-dot 깜빡임 (2s ease-in-out pulse)
- 방문 화살표: z-30, 좌상단, 호버 시 fade+translate
- 콘텐츠: z-20, 하단 — 이름(초대형) + URL + 태그라인

**카드 크기 반응형**
- w-[80vw] → sm:w-[65vw] → md:w-[520px] → lg:w-[580px] → xl:w-[640px]
- h-[400px] → md:h-[440px] → lg:h-[480px] → xl:h-[520px]

**Reduced Motion**: flex-wrap 정적 나열, pulse 정지, 화살표 상시 표시

### index.astro
- PlatformsShowcase import + 섹션 5 추가
- placeholder를 "STEP 8 ReviewsMarquee 자리"로 교체
- description "16개" → "15개"

### 빌드
- `npm run build`: ✅ 성공 (2.54s), 에러 0건

## [2026-09-05 16:40] STEP 8: ReviewsMarquee 섹션 완성

- `src/components/sections/ReviewsMarquee.astro` 신규 생성
- 리뷰 13건 getCollection('reviews') 로드, featured 우선 → order 오름차순 정렬
- 홀짝 분할: 윗줄 7개 (좌→우), 아랫줄 6개 (우→좌, animation-direction: reverse)
- 호버 시 해당 줄만 animation-play-state: paused
- 카드: 이니셜 아바타 + 별점(★) + 본문 4줄 클램프(review.body) + 태그 3개
- 카테고리별 accent 6종 좌측 라인 2px + 아바타 border color
- verified 리뷰 ✓ emerald 뱃지 조건부
- Reduced motion: 정적 flex-wrap
- index.astro: ReviewsMarquee import + 섹션 6 교체, STEP 9 placeholder 갱신
- npm run build 성공 (3.71s, 에러 0)

## [2026-09-05 16:45] STEP 8.1: ReviewsMarquee 텍스트 가독성 fix

- 리뷰 본문: text-white/85 → text-white/95 + font-normal (두 곳 replace_all)
- 이니셜 이름(reviewerFull): text-white/70 → text-white/90 (두 곳 replace_all)
- 날짜(date 문자열): text-white/40 → text-white/60 (두 곳 replace_all)
- 인용 마크 " : rgba(255,255,255,0.22) → rgba(255,184,0,0.6), 1.4em→1.8em, font-weight:700 추가
- 이니셜 아바타 CSS: font-size 1.0625rem→1.125rem, background 4%→8% (weight 이미 700)
- 태그 pill CSS: padding 0.2→0.25rem 0.6→0.625rem, size 0.6875→0.75rem, weight 500→600, bg 검정25%→흰색5%
- prompt의 find 문자열이 실제 구현과 달라 실제 코드 기준으로 적용 (initial→reviewerFull, date 문자열 그대로 등)
- npm run build 성공 (1.54s)

## [2026-09-05 16:50] STEP 8.2: ReviewsMarquee 텍스트 강제 CSS override

**STEP 8.1 실패 근본 원인 분석**:
- STEP 8.1 코드 변경은 정확히 적용됨 (find/replace 모두 성공)
- 그러나 시각적으로 변화 없었던 이유: Astro <style> 스코프 처리 문제
- Astro는 컴포넌트 <style> 블록 선택자에 [data-astro-cid-xxx] 속성 선택자를 자동 추가
- 결과: `.review-body` → `.review-body[data-astro-cid-xxx]` (specificity 0-2-0)
- Tailwind 유틸 클래스 `text-white/95`는 전역 CSS에서 단순 클래스 선택자(0-1-0)
- 스코프드 CSS가 Tailwind보다 specificity 높아 .review-body의 display/overflow 규칙이
  Tailwind 색상 유틸을 사실상 덮었을 가능성 존재
  (직접 color 충돌은 없지만 상속 체인 문제 가능)

**STEP 8.2 해결 방식**:
- <style> 블록 맨 끝에 !important override 블록 추가
- `.review-card { color: rgba(255,255,255,0.88) }` — 기본 상속값 설정
- `.review-body { color: white !important; font-weight: 400 !important }` — 본문 강제
- `.review-quote-mark { color: rgba(255,184,0,0.75) !important }` — 앰버 강제
- `.star-filled/.star-empty !important` — 별점 색상 보호
- npm run build 성공 (1.51s)

**실제 ReviewsMarquee.astro 구조 (다음 STEP 참고용)**:
- 리뷰 본문: <blockquote class="review-body text-sm md:text-base text-white/95 font-normal leading-relaxed flex-1 mb-4">
- 인용 마크: <span class="review-quote-mark" aria-hidden="true">"</span> (blockquote 첫 자식)
- 이니셜 이름: <span class="text-sm font-mono text-white/90 font-medium truncate"> (named CSS class 없음)
- 날짜: <div class="text-xs font-mono text-white/60"> (named CSS class 없음)
- 아바타: <div class="review-avatar flex-shrink-0" style="color: ${accentColor}; ...">
- 태그: <span class="review-tag" style="color: ${accentColor}; border-color: ...">
- 별점: <div class="review-stars"> → .star-filled / .star-empty span

## [2026-09-07 12:15] STEP 9: ContactCTA 섹션 완성

- `src/components/sections/ContactCTA.astro` 신규 생성
- 배경: #0A0A0F 다크 + .cta-glow-main (1100px 시안 radial glow, 7s pulse 애니메이션)
- 보조 발광: 보라(우상단) / 시안(좌하단) 각 700px, 50% opacity
- 헤드라인: "Let's build" (흰색 font-light) + "something together." (.cta-gradient-text, 시안→보라)
- 응답 시간: 초록 dot (.response-dot 2.5s pulse) + "Fast response · avg 2 hours"
- 카톡 버튼: .magnetic-btn-kakao (filled cyan gradient), KAKAO_URL 새 탭
- 이메일 버튼: .magnetic-btn-email (outline + backdrop-blur), mailto: 링크
- JS 자석 인터랙션: mousemove 22%, inner 10% 반대방향, (hover:none) 터치 비활성화
- 다국어 준비: TEXTS.en/ko 정의, data-lang-en/data-lang-ko JSON 속성 저장
- Reduced motion: 발광/dot 애니 off, transform transition 단순화
- index.astro: ContactCTA import + 섹션 7 placeholder → <ContactCTA /> 교체
- npm run build 성공 (3.40s, 에러 0)

## [2026-09-07 13:05] STEP 10: 개별 상세 페이지 동적 라우트

- `src/pages/works/[slug].astro` 신규 생성 (Astro 동적 라우트)
- getStaticPaths: 15개 works 각각 slug 생성 (work.id.replace(/\.mdx?$/, ""))
- render(work): Astro 5+ Content Layer API (entry.render() 구 API 아님)
- WORK_METRICS: WorksGallery.astro와 동일한 실제 파일명 기준 9개 슬러그로 수정 (프롬프트의 chuljul-cloud-vba 등 잘못된 슬러그 수정)
- 섹션 구성: Hero → Overview → Key Metric(조건부) → Stack → Screenshot(조건부) → Gallery(조건부) → MD 본문 → Related Works(조건부) → CTA
- sectionCounter 패턴으로 동적 번호 매기기 (조건부 섹션 고려)
- work.data.date는 Date 객체 (z.date()) → .toLocaleDateString() 직접 호출
- Related Works: 같은 카테고리 order 오름차순 최대 3개
- 상단 accent 라인 (top-0) + hover 시 1→opacity 1
- HorizontalWorks.astro 데스크톱 카드: invisible overlay <a z-30> 추가 (line ~279)
- HorizontalWorks.astro 모바일 카드: invisible <a> 추가 (line ~344)
- WorksGallery.astro: 이미 href={/works/${slug}} 존재 (수정 불필요)
- npm run build 성공: 16 page(s) built in 2.20s (홈 1 + works 15개 모두 정적 생성)
- 생성된 페이지 확인: /works/company-ai-assistant-rag/, /works/tcg-commerce-platform/ 등 15개

---

## [2026-09-07 15:40] STEP 10.5: 상세 페이지 완전 재설계 (Basement Studio 스타일)

- src/content.config.ts: works 스키마 8개 필드 추가 (challenge/approach/impact/duration/role/year/gallery/testimonial), client → optional
- 15개 MD 파일 frontmatter 업데이트: year/role/challenge/approach/impact 전원 추가
  - fox-alba-jump-automation.md: title + summary + body 완곡 표현 (여우알바 → 특정 플랫폼)
- src/pages/works/[slug].astro 완전 재설계:
  - Hero: 12-column grid (좌 7칸 타이틀/서브텍스트 + 우 5칸 이미지/placeholder)
  - Meta Bar: Client · Year · Duration · Role · Category 얇은 스트립
  - The Challenge (01) / The Approach (02) / The Impact (03): 4+8 grid
  - The Impact 하단: Key Metric 초대형 숫자 (7xl~10xl)
  - Tech Stack (04): 4+8 grid, 큰 스택 태그 (border accent color)
  - Gallery: 조건부 (gallery[] 있을 때만)
  - Testimonial: 조건부, 중앙 정렬 큰 인용문
  - MD 본문: .work-prose (비어있으면 display: none)
  - Related Works: 카테고리별 정렬 최대 3개, accent bar 상단
  - Contact CTA: accent 색상 버튼 2개
- npm run build 성공: 16 page(s) built in 2.25s (에러 0건)

---

## [2026-09-07 16:10] STEP 10.6: Pretendard 도입 + AI 티 제거

### 변경 내용

**폰트 시스템**
- `@fontsource-variable/pretendard` 없음 확인 (npm 404)
- `@fontsource/pretendard` v5.3.0 설치 후 확인 결과 Latin subset만 존재 → 즉시 제거
- jsDelivr CDN `pretendardvariable-dynamic-subset.css` 도입 (Korean unicode-range 동적 로드)
- `BaseLayout.astro`: `<link rel="preconnect" href="https://cdn.jsdelivr.net">` + stylesheet 추가
- `global.css` @theme: 3개 font-family 스택에 "Pretendard Variable" 삽입
  - `--font-sans`: Geist → Pretendard Variable → system-ui
  - `--font-mono`: Geist Mono → Pretendard Variable → ui-monospace
  - `--font-display`: Space Grotesk → Pretendard Variable → system-ui

**상세 페이지 레이블 미니멀화** (`src/pages/works/[slug].astro`)
- `tracking-[0.22em]` → `tracking-[0.25em] block` (모든 레이블 스팬)
- 모든 섹션 레이블: `&middot; The X` → `&mdash; X`
  - "· The Challenge" → "— Challenge"
  - "· The Approach" → "— Approach"
  - "· The Impact" → "— Impact"
  - "· Tech Stack" → "— Tech Stack"
  - "· Preview" → "— Preview"
- 모든 서브 h2 제거: "What needed solving.", "How it was built.", "What it delivered.", "Built with.", "The product in action."
- MD body 섹션: 단독 prose 영역 → 4+8 grid + "Notes" 레이블 통합

### 빌드 결과
- `npm run build`: ✅ 성공 — 16 page(s) built in 2.22s (에러 0건)

---

## [2026-09-07 16:20] STEP 10.7: 두 버그 fix (색상 + 한글 줄바꿈)

### 변경 내용

**버그 1: View All Works 버튼 텍스트 색상**
- `src/pages/works/[slug].astro` Contact CTA 섹션
- 기존 `text-white` 클래스 있었으나 Astro scoped style 특이성에 의해 override 당함
- `style="color: #FFFFFF !important;"` 인라인 강제 적용

**버그 2: 전역 한글 어절 단위 줄바꿈**
- `src/styles/global.css`에 규칙 추가
- `html, body`: `word-break: keep-all; overflow-wrap: break-word;`
- `h1~h6, p, span, a, div, ...` 등 텍스트 요소 전체 동일 규칙
- `pre, code, kbd` 예외 처리 (word-break: normal 유지)
- 사이트 전체 한글 어절 중간 강제 줄바꿈 현상 해소

### 빌드 결과
- `npm run build`: ✅ 성공 — 16 page(s) built in 1.89s (에러 0건)

---

## [2026-09-07 16:30] STEP 10.8: Navbar 링크 fix (앵커 방식 + 부드러운 스크롤)

### 변경 내용

**Header.astro navItems 앵커화**
- Works: `/works` → `/#works-gallery` (실제 섹션 id 일치)
- Platforms: `/#platforms` → `/#platforms-showcase` (실제 섹션 id 일치)
- Contact: `/#contact` → `/#contact-cta` (실제 섹션 id 일치)
- MobileMenu.tsx는 navItems prop 그대로 사용 → 별도 수정 불필요

**global.css scroll-margin-top**
- `section[id], [id]:not(html):not(body)`: `scroll-margin-top: 80px;`
- fixed nav(h-16=64px) + 여유 16px → 앵커 이동 시 nav에 가리지 않음
- scroll-behavior: smooth는 BaseLayout `<html class="scroll-smooth">`로 이미 적용 중

### 섹션 ID 확인
- `works-gallery` (WorksGallery.astro:79)
- `platforms-showcase` (PlatformsShowcase.astro:47)
- `contact-cta` (ContactCTA.astro:42)

### 빌드 결과
- `npm run build`: ✅ 성공 — 16 page(s) built in 3.12s (에러 0건)

---

## [2026-09-07 16:50] STEP 11: 성능 최적화 + SEO (배포 준비)

### 설치 패키지
- @astrojs/sitemap 3.7.4

### 변경 내용

**astro.config.mjs**
- `site: 'https://yc-works.vercel.app'` 추가 (⚠️ STEP 12에서 실제 URL 확정)
- `sitemap({ changefreq: 'weekly', priority: 0.7, lastmod: new Date('2026-09-07') })` integration 추가

**src/layouts/BaseLayout.astro 전면 개선**
- `Astro.site` 활용으로 canonicalUrl 계산 (hardcoded siteUrl에서 전환)
- 추가된 meta tags: `author`, `keywords`, `robots`, `googlebot`
- `og:image:width`, `og:image:height`, `og:site_name` 추가
- `twitter:url` 추가
- `<link rel="icon" type="image/x-icon" href="/favicon.ico" />` 추가 (파일 존재 확인)
- `<link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />` 추가
- `<link rel="sitemap" ...>` 추가
- JSON-LD Structured Data (Person + WebSite schema) 추가

**public/robots.txt (신규)**
- `User-agent: * / Allow: /`
- Sitemap URL 포함

### 접근성 감사 결과
- HorizontalWorks, PlatformsShowcase, WorksGallery, [slug].astro: 모든 img에 alt/aria-hidden 올바르게 적용 — 추가 수정 불필요

### 미처리 항목 (형님 액션 아이템)
- `public/og-image.jpg` — 배포 후 1200×630px 스크린샷 준비 필요
- apple-touch-icon.png, favicon-32x32.png — 필요 시 추가 (현재 svg+ico만 존재)
- robots.txt Sitemap URL — STEP 12 배포 URL 확정 후 업데이트

### 빌드 결과
- `npm run build`: ✅ 성공 — 16 page(s) + sitemap-index.xml + sitemap-0.xml (에러 0건)
- sitemap-0.xml: 홈(1) + 상세 페이지(15) = 16개 URL 전부 포함 확인

---

## [2026-09-07 17:00] STEP 11.1: WorksGallery 라벨 텍스트 색상 fix

### 변경 내용

**src/components/sections/WorksGallery.astro**
- metric 카드 label span: `text-white/60` 클래스 제거 → `style="color: rgba(255, 255, 255, 0.7) !important;"` 인라인 강제
- highlight 카드 label span: `text-white/60` 클래스 제거 → 동일 인라인 style 강제

**src/pages/works/[slug].astro**
- Key Metric label span: `text-white/55` 클래스 제거 → `style="color: rgba(255, 255, 255, 0.7) !important;"` 강제

**미처리 (의도적 유지)**
- HorizontalWorks 카드 인덱스 번호 (`text-white/40`) — 디자인 의도된 낮은 opacity, 변경 안 함
- ImpactNumbers — text-white 낮은 opacity 없음 (이미 정상)

### 빌드 결과
- `npm run build`: ✅ 성공 — 16 page(s) + sitemap in 1.95s (에러 0건)

---

## [2026-09-07 17:15] STEP 12 PART 1: Vercel 배포 코드 확정

### 확인 결과 (변경 없음)
- `astro.config.mjs`: site: 'https://yc-works.vercel.app' ✅ (STEP 11에서 이미 설정)
- `public/robots.txt`: Sitemap URL 포함 ✅ (STEP 11에서 이미 생성)
- `.gitignore`: dist/, .astro/, node_modules/, .env*, .DS_Store, .idea/ 전부 포함 ✅

### 변경 사항
- `package.json` engines.node: `>=22.12.0` → `>=20.0.0` (Vercel Node 20 지원 호환성)
- `README.md`: "배포: Cloudflare Pages" → Vercel로 업데이트, 스택 정보 보강

### 빌드 결과
- `npm run build`: ✅ 성공 — 16 page(s) + sitemap in 1.99s (에러 0건)

---

## [2026-09-29] STEP 12.1: 모바일 5가지 핵심 fix

### 수정된 파일 및 변경 내용

**1. HeroBrand.astro** (신규 `<style>` 블록 추가)
- 모바일/태블릿(< 1024px): `#hero-copy`를 `top:0 bottom:0`으로 수직 중앙 정렬
  - 기존 `bottom-[12vh]` 고정 → iOS Safari 뷰포트 이슈 + 상단 여백 과다 해결
  - `padding-top: 80px`으로 fixed 헤더 겹침 방지
- 모바일(< 768px): h1 `clamp(2rem, 9vw, 2.75rem)`, p 0.875rem

**2. WorksGallery.astro** (`<style>` 블록 하단 추가)
- `#works-grid`: `grid-auto-rows: 200px`, `gap: 0.75rem`
- `.work-card[data-featured="true"]`: `grid-column/row: span 1` (sm:col-span-2 강제 정규화)
- 지표 숫자 span(text-6xl~9xl): 1.875rem
- 특성 텍스트 span(text-4xl~5xl): 1.5rem
- h3: 0.9rem

**3. [slug].astro** (`<style>` 블록 하단 추가)
- 모바일/태블릿(< 1024px): 그리드 DOM 순서 변경 → 제목 먼저, 썸네일 나중 (order 재지정)
- 모바일(< 768px): Hero padding 축소, h1 clamp 크기, placeholder aspect-ratio 16/5, Key Metric span.font-black.tracking-tighter 2.5rem

**4. PlatformsShowcase.astro** (`<style>` 블록 하단 추가)
- `#platforms-showcase h2 span`: display:block → "clients.Building" 붙어보임 해결
- `.platform-card`: 340px (기존 400px)
- `.platform-card h3`: 1.75rem
- `.platform-card p`: 0.875rem

**5. ReviewsMarquee.astro** (`<style>` 블록 하단 추가)
- `#reviews-marquee h2 > span`: 1.625rem
- `.review-card`: 270px 너비, min-height 195px
- `.review-body`: 0.825rem
- `.review-avatar`: 2rem×2rem
- `.review-tag`: 0.65rem

**6. global.css** (하단 추가)
- `html { overflow-x: hidden }` — 전체 사이트 가로 스크롤 방지
- `@media (max-width: 767px) [class*="marquee"] { overflow: hidden }` — 마퀴 클리핑 안전망

### 빌드 결과
- `npm run build`: ✅ 성공 — 16 page(s) in 1.98s (에러 0건)

---

## [2026-09-29] STEP 12.2: 신규 리뷰 (정**, 5.0★, '상위 3%') 완성

### 발견 사항
- `src/content/reviews/review-13.md`가 이미 동일 리뷰어(정**)의 내용을 가지고 있었음
- 단, 불완전 상태였음: tags 3개, date "2일 전", reviewerFull "정** (인증)"

### 변경 내용 (review-13.md 업데이트)
- `date`: "2일 전" → "1달 전" (실제 작성일 2026-08-29 반영)
- `reviewerFull`: "정** (인증)" → "정** (결제인증)"
- `tags`: 3개 → 5개로 완성
  - 기존: 가격 대비 만족스러워요 / 결과물 완성도가 높아요 / 요청사항을 정확히 반영해요
  - 추가: **작업 속도가 빨라요** / **진행 상황을 수시로 공유해요**
- 신규 파일 생성 없음 (중복 방지)

### 빌드 결과
- `npm run build`: ✅ 성공 — 16 page(s) in 6.52s

---

### 형님 PART 2 절차 (요약)
1. GitHub에서 신규 repo `yc-works` 생성 (Public, README 없음)
2. 로컬에서:
   ```
   git init
   git add .
   git commit -m "Initial commit: YC Works portfolio site"
   git branch -M main
   git remote add origin https://github.com/[유저명]/yc-works.git
   git push -u origin main
   ```
3. vercel.com → Continue with GitHub → Import yc-works → Deploy
4. 배포 URL 확인 → 실제 URL이 yc-works.vercel.app과 다르면 astro.config.mjs + robots.txt 수정 후 재push

---

## [2026-12-18] STEP 13 Phase A: 데이터 재정리 + 익명화

### 무엇 / 왜
인수인계서 지침(고객사·고객명·금액·수익률·과장 표현 금지)에 맞춰 콘텐츠를 전면 정리. 수주용 신뢰도 확보 + 개인정보/영업비밀 노출 제거 목적.

- works 삭제 3: `naver-real-estate-telegram-alert`, `fox-alba-jump-automation`, `nongshim-event-content-summary`(→ 파일명 변경)
- works 수정 5(익명화·카피 재작성, client 필드 전부 제거): `tcg-commerce-platform`(TCGdo·금액 제거), `integrated-erp-system`, `nongshim-event-content-summary`→`food-company-event-summary`(농심 완전 삭제), `company-ai-assistant-rag`, `emission-allowance-adjustment-excel-macro`
- works 신규 9 + 묶음 1(`other-small-works`): nz-souvenir-pos / construction-site-erp / restaurant-cost-webapp / education-player / local-seo-sewer / sensor-anomaly-detection / futures-signal-system / gallery-eboard-pdf / construction-document-automation
- platforms: `promptforge` 삭제, `jeongseon-itda`·`demandproof` 신규 → 총 6건, order 재정렬, 해주께/AutomateHub/PortPick/Code Battle 카피 교체
- reviews: 신규 4건(review-14~17, 이·차·원·메), review-12 `농*(인증)`→`파**` 익명화(프롬프트 6-E와 본문 중복이라 신규 대신 업데이트) → 총 17건
- 검증: `농심`/`농*`/`NONGSHIM`/`TCGdo` grep 0건, `npm run build` ✓

## [2026-12-18] STEP 13 Phase B: 컴포넌트/페이지 전면 재작성

### 무엇 / 왜
타깃을 "비개발자 사장님"으로 재설정. 전면 한글화 + 서비스/견적감/프로세스/FAQ를 추가해 수주 전환을 높이기 위함.

- 개별 8건 works 삭제(묶음 카드로 집중): openalex/stock-bridge/logistics/expense/homepage/band/thesis/vba-shape → works 최종 15건
- `@fontsource-variable/manrope` 추가(숫자 전용 `--font-numeric`), global.css에 라벨 톤 + line-clamp 유틸 추가
- Header 한글화(서비스/대표 작업/고객 후기/자주 묻는 질문) + 데스크톱·모바일 카톡 CTA
- 재작성: HeroBrand(사장님 카피 + 우측 영상), ImpactNumbers(정적 4칸: 20+/5.0/6/4년), PlatformsShowcase(정적 그리드), ContactCTA(한글화·응답뱃지 삭제·전화번호 추가), ReviewsMarquee→ReviewsGrid(대표 후기+그리드, body 기반)
- 신규: ServicesIntro(6개), FeaturedWorksGrid(대표 6선), ProcessSteps(6단계), FAQ(6개), `/works` 전체 리스트 페이지
- 폐기: HorizontalWorks.astro, WorksGallery.astro (CARD_METRICS 위치 어긋남 문제 자동 해소)
- 상세 페이지 `[slug].astro` 라벨 전면 한글화 + 깨진 `/#works-gallery` 링크 → `/works`, WORK_METRICS 정리(nongshim 키→food-company, 삭제 작업 키 제거)
- index.astro 재조립: Hero → Services → Impact → Featured → Platforms → Reviews → Process → FAQ → Contact
- 검증: `npm run build` ✓ 17 pages (홈 1 + /works 1 + 상세 15)

## [2026-12-18] STEP 14: 가독성 수정 + 금색 톤 전환 + 명함 섹션

### 무엇 / 왜
명함 디자인(검정+금색+흰색)과 사이트 톤을 통일하고, 다크 배경에서 검정으로 보이던 "안 보이는 텍스트" 문제를 전수 해결. 명함 2장을 신뢰 지표로 하단에 노출.

**Part 1 — 가독성**
- `global.css` 맨 아래 전역 안전망 추가: `section` 기본 color 보장, `text-white/40~10` → 0.55, `text-white/50~60` → 0.72, `text-white/70~80` → 0.82(!important), `.text-black` 다크 배경 금지, `.cta-primary` 예외(금색 배경 위 검정 글씨)
- 각 섹션 핵심 텍스트에 인라인 `style="color: rgba(255,255,255,0.xx)"` 이중 보강: ServicesIntro(desc 0.72/scope 0.65/주의문 0.55), FeaturedWorksGrid(desc 0.72), PlatformsShowcase(displayUrl 0.55/desc 0.72), ReviewsGrid(카테고리 0.6/메타 0.7/본문 0.82/평점 0.6), ProcessSteps(desc 0.72), FAQ(답변 0.78), works/index(요약 0.72)

**Part 2 — 금색 톤 전환**
- `global.css` @theme: `--color-accent-cyan` 값 #00D4FF→#D4AF37, `--color-accent-purple` 값 #9D5CFF→#FFD700 (변수명 유지 → Header 로고/activeNav·MobileMenu active·ContactCTA 섹션라벨·works-prose 링크 자동 금색화)
- `:root` 금색 토큰 신규: --color-gold-light/gold/gold-dark + --gradient-gold
- HeroBrand: 그라디언트 #FFD700→#B8860B, pulse dot/CTA 버튼/글로우 전부 골드 rgba
- ServicesIntro·ImpactNumbers·FeaturedWorksGrid·PlatformsShowcase·ProcessSteps·FAQ·works/index: 강조어·border hover·숫자·링크 hover 전부 #D4AF37
- ReviewsGrid: 대표 후기 노랑(#FFB800) 유지, "상담하기" 버튼 hover border 금색
- ContactCTA: 배경 글로우·.cta-glow-main·.cta-gradient-text·.magnetic-btn-kakao(배경/shadow/hover/focus) 전부 골드
- Header·MobileMenu: 카톡 버튼 bg #D4AF37 + `.cta-primary` 클래스
- works/[slug].astro: work-prose code 배경 rgba(0,212,255)→rgba(212,175,55)
- **유지**: CATEGORY_COLOR 맵(소프트웨어 #00D4FF 등 프로젝트 구분용), 별점 #FFB800, "운영 중" 뱃지 #00E5A0, 본문 흰색

**Part 3 — 명함 섹션**
- `BusinessCard.astro` 신규: 앞/뒤 이미지 2장(클릭 시 원본 새 탭), figcaption, 하단 사업자 정보(상호·대표·주소·연락처)
- `index.astro`: import + ContactCTA 뒤 `<BusinessCard />` 배치
- `public/images/business-card-{front,back}.png` 2장 확인 완료(Test-Path True)

- 검증: 잔여 #00D4FF/#9D5CFF grep → CATEGORY_COLOR 맵·fallback만 남음(의도된 유지), `npm run build` ✓ 17 pages, 에러 0건

## [2026-12-18] STEP 14.1: Software 금색 통일 + JetBrains Mono + 섹션 라벨

### 무엇 / 왜
명함 뒷면("AI · SOFTWARE · AUTOMATION · ERP")의 각진 모노 톤과 통일해 개발자 신뢰감을 높이고, STEP 14에서 유보했던 Software 카테고리 시안을 금색으로 마저 통일.

- Software 카테고리 색 #00D4FF → #D4AF37 (3곳: FeaturedWorksGrid CATEGORY_COLOR / works/index CATEGORY_COLOR / works/[slug] CATEGORY_ACCENT) → 상세 페이지 Hero 글로우·섹션 번호·Key Metric·스택 태그·CTA 버튼 전부 금색화. 나머지 카테고리(자동화/웹사이트/VBA/기타) 유지
- `@fontsource-variable/jetbrains-mono` 설치, global.css @import 추가
- global.css :root에 `--font-mono-tech` 토큰(JetBrains Mono 우선) 추가
- global.css `.section-label` 공통 클래스 신규: 모노·0.25em letter-spacing·대문자·흰색 0.5 + `::before` 금색 24px 좌측 라인
- 8개 섹션 h2 위에 모노 라벨 삽입: ServicesIntro(SERVICES) / ImpactNumbers(BY THE NUMBERS) / FeaturedWorksGrid(WORKS) / PlatformsShowcase(PLATFORMS) / ReviewsGrid(REVIEWS) / ProcessSteps(PROCESS) / FAQ(FAQ) / BusinessCard(BUSINESS CARD)
- ContactCTA: 기존 "[ 007 ] 연락" 라벨 → `.section-label` CONTACT로 교체(헤딩 "어떤 일이 번거로우세요?"는 이미 금색 그라디언트라 유지)
- HeroBrand 상단 뱃지 텍스트 → `--font-mono-tech`
- ProcessSteps 단계 번호(01~06) 폰트 `--font-numeric` → `--font-mono-tech` (각진 코드 느낌)
- ImpactNumbers 큰 숫자(20+/5.0/6/4)는 Manrope 유지(안정·신뢰 톤)
- 검증: `npm run build` ✓ 17 pages, 에러 0건

## [2026-12-18] STEP 14.2: 고급 세리프 폰트 전환 (명함 톤)

### 무엇 / 왜
형님 피드백 "전부 딱딱, 고급 세리프 명함 톤 원함". STEP 14.1의 JetBrains Mono(각진 코드 폰트)와 Space Grotesk(지오메트릭 산스)를 걷어내고 제목·라벨을 세리프로 전환. 본문은 가독성 위해 Pretendard 유지.

- 설치: `@fontsource-variable/fraunces`(영문 세리프, 이탤릭 포함), `@fontsource/noto-serif-kr`(한글 세리프, weight 400/500/700 import — 900은 미사용이라 제외)
- 제거: `@fontsource-variable/jetbrains-mono` (uninstall + @import 삭제 + `--font-mono-tech` 토큰 삭제)
- global.css @import 정리: space-grotesk @import 제거(패키지는 잔존하나 미로드), fraunces(standard + standard-italic) + noto-serif-kr 추가
- `@theme` 폰트 토큰 재정의:
  - `--font-sans`: Pretendard Variable 우선 (기존 Geist 우선 → 변경)
  - `--font-display`: "Fraunces Variable","Noto Serif KR",serif (기존 Space Grotesk → 변경)
  - `--font-numeric`: Manrope Variable 유지
  - `--font-mono`: Geist Mono 유지(메타바·코드블록·전화번호 등 font-mono 사용처 보존)
- `:root` 신규 토큰: `--font-display-kr`("Noto Serif KR" 우선 → 한글 제목), `--font-label`("Fraunces Variable" 우선 → 라벨 영문)
- 전역 규칙: `h1,h2,h3,h4 { font-family: var(--font-display-kr); letter-spacing:-0.015em }` + `.font-display-en` 유틸 추가
- `.section-label` 재설계: 모노·대문자·0.25em → 세리프 italic·소문자·0.02em·금색 rgba(212,175,55,0.85) + ::before 금색 32px 라인
- 섹션 라벨 9개 Title Case 재작성: Services / By the Numbers / Selected Works / Our Platforms / Client Reviews / Our Process / Frequently Asked / Get in Touch / Business Card
- HeroBrand: 상단 뱃지 font-mono-tech 제거(Pretendard 복귀), h1에 `font-family: var(--font-display-kr)` 명시(기존 font-display 클래스 대체)
- ProcessSteps: 단계 번호(01~06) `--font-mono-tech` → `--font-display` italic(Fraunces 세리프 숫자), 크기 text-base/lg로 확대
- works/[slug].astro: work-prose 제목 "Space Grotesk Variable" → `var(--font-display-kr)` (stack-tag·code는 Geist Mono 유지)
- 검증: grep "Space Grotesk"/"jetbrains"/"font-mono-tech" 0건, dist에 fraunces·noto-serif-kr woff2 번들 + jetbrains 0건 확인, `npm run build` ✓ 17 pages

## [2026-12-18] STEP 14.3: Hero 배경 영상 풀블리드 + 투명화

### 무엇 / 왜
형님 피드백 "우측 영상 카드가 따로 노는 느낌". 영상을 Hero 배경 전체에 깔고 투명화해 텍스트와 한 덩어리 시네마틱 통일감 확보.

- HeroBrand.astro 완전 재구성 (기존 12-column grid + 우측 영상 카드 폐기)
- 배경 video 레이어: absolute inset-0, object-cover, opacity 0.22 + filter saturate(0.85) brightness(0.9), z-0 (poster 유지)
- 다크 그라디언트 오버레이 z-1: 검정 65~82% + radial → 텍스트 가독성
- 금색 radial 글로우 z-2 (우측, 명함 톤) + 미세 그리드 z-3
- 콘텐츠 z-10 단일 레이아웃(max-w-4xl): 뱃지 → h1 → 서브카피 → CTA 2개 → 신뢰 지표
- h1·p에 text-shadow(영상 위 가독성), 상단 뱃지 bg-black/40 + backdrop-blur 글래스
- 보조 CTA "포트폴리오 보기" backdrop-blur + hover: 인라인 onmouseover/out 대신 `.hero-secondary-cta:hover` CSS로 처리(인라인 핸들러 제거, 코드 스타일 일치)
- 하단 중앙 scroll 유도(animate-bounce, 세리프 italic)
- 모바일(max 767px): 영상 opacity 0.18, 패딩 축소 / reduced-motion: 영상 display:none + bounce 정지
- 검증: `npm run build` ✓ 17 pages, 에러 0건
- 참고: 금색 Kling 영상 받으면 `/videos/yc-hero.mp4` 덮어쓰기만 하면 교체 완료

## [2026-12-18] STEP 15: 썸네일 6장 적용 + 리뷰 마퀴 전환

### 무엇 / 왜
Featured 카드를 실제 작업 스크린샷으로 교체해 신뢰감↑, 리뷰 17건을 마퀴로 흘려 "실적 많다" 임팩트↑.

**Part 1 — 썸네일**
- 사전 확인: public/images/works/ 6장 PNG 모두 존재(True)
- content.config.ts에 `thumbnail: z.string().optional()` 이미 존재 → 스키마 변경 불필요
- 6개 works MD frontmatter에 `thumbnail` 필드 추가: tcg-commerce-platform / construction-site-erp / food-company-event-summary / nz-souvenir-pos / company-ai-assistant-rag / emission-allowance-adjustment-excel-macro
- FeaturedWorksGrid: 기존 `{thumbnail ? <img> : placeholder}` 조건부 렌더링 → 수정 없이 자동 노출 확인(dist index.html에 6장 ref 확인)
- works/[slug].astro: 기존 Hero 우측 hasThumbnail 로직이 이미 큰 썸네일을 노출 → 프롬프트 지침("이미 있으면 그대로 활용")대로 중복 섹션 추가하지 않음
- works/index.astro: 카드 구조를 overflow-hidden + 상단 16:9 썸네일 영역 + 본문 패딩 분리로 재구성. thumbnail 없는 9건은 카테고리 placeholder 표시

**Part 2 — 리뷰 마퀴**
- ReviewsGrid.astro 재작성: 대표 리뷰 1건(큰 카드) + 나머지 16건 가로 무한 마퀴
- **중요 보정**: 프롬프트 템플릿은 `review.data.quote`를 참조하나 reviews 스키마에 quote 필드가 없음(본문은 마크다운 body). → `bodyOf(review)=review.body`, `getAuthor=reviewerFull`로 교체해 빈 카드 방지
- 대표 리뷰 선정: body에 "상위 3%" 포함(review-13) → 없으면 첫 번째. "숨고 결제인증"은 verified일 때만 표시
- 마퀴: track width max-content, `@keyframes reviews-scroll` translateX 0→-50%(2배 복제 32카드), 60s / 모바일 45s·카드 280px
- 호버(:hover)·터치(:active) 시 animation-play-state paused, 좌우 페이드 마스크(var(--color-base)→transparent)
- reduced-motion: 애니메이션 정지 + overflow-x auto 수동 가로 스크롤(scroll-snap)
- 복제본 카드 `aria-hidden="true"`(idx >= others.length)
- CTA 버튼: 프롬프트의 인라인 onmouseover/out → `.reviews-cta:hover` CSS로 처리(인라인 핸들러 제거, 14.3과 동일 기조)
- 검증: dist index.html에 reviews-marquee-card 32개 + 썸네일 6장 확인, `npm run build` ✓ 17 pages, 에러 0건

## [2026-12-18] STEP 15.1: Hero 영상 가시성 + 리뷰 마퀴 즉시 수정

### 진단
- public/videos/: `yc-hero.mp4`(7.68MB, 오늘 14:31 교체됨) + `yc-hero-poster.jpg` 존재
- HeroBrand src="/videos/yc-hero.mp4" → 파일명 일치 ✓, autoplay/muted/playsinline 모두 존재 ✓
  → 영상은 재생되나 다크 오버레이(rgba 0.75/0.65/0.82) 밑 opacity 0.22라 사실상 안 보임(원인)
- ReviewsGrid: width:max-content ✓, @keyframes reviews-scroll ✓, 2배 복제(32카드) ✓, 스코프드 `<style>`
  → 요소는 정상. 안정성 위해 is:global 전환

### 수정
- HeroBrand: preload metadata→auto, `.hero-bg-video` opacity 0.22→0.4(모바일 0.18→0.28), filter saturate 0.85→0.9·brightness 0.9→0.95
- ReviewsGrid: `<style>`→`<style is:global>`, `.reviews-marquee-wrapper`에 overflow:hidden 명시, track에 display:flex/gap/padding 직접 선언(Tailwind 의존 축소), `.reviews-cta:hover` 규칙 보존
- 검증: dist 번들 CSS에 `reviews-scroll` 키프레임 + `max-content` 존재, home index.html에 yc-hero.mp4 ref, `npm run build` ✓ 17 pages

# next_tasks.md — YC Works STEP 로드맵

> STEP은 위에서 아래로 순서대로 진행한다.
> 한 STEP 완료 시 [x] 표시 + docs/work_log.md에 기록.
> 여러 STEP 동시 진행 금지.

---

## STEP 0: 프로젝트 초기 세팅 ✅

- [x] Node.js 20 LTS 이상 확인 (v24.15.0)
- [x] `npm create astro@latest yc-works` — TypeScript strict, empty template (7.2.10)
- [x] `npx astro add tailwind` — Tailwind v4 (@tailwindcss/vite 4.3.3 설치 확인)
- [x] `npx astro add react` — React 19.2.8 통합
- [x] `npx astro add cloudflare` — Cloudflare Pages 어댑터 14.2.6
- [x] `npm install gsap @gsap/react lenis` — GSAP 3.15.0 / @gsap/react 2.1.2 / Lenis 1.3.26
- [x] `src/styles/global.css` 생성, `@import "tailwindcss"` + `@theme` 블록으로 팔레트 정의
- [x] `src/layouts/BaseLayout.astro` — 공통 head, 폰트, Lenis 초기화
- [x] 폴더 구조 생성 (components/sections, ui, react, content, scripts, assets)
- [x] `src/scripts/gsap-setup.ts` — ScrollTrigger, useGSAP 플러그인 등록
- [x] `.gitignore`, `README.md` 초안
- [x] `npm run dev` 정상 동작 확인
- [x] `npm run build` 정상 빌드 확인
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: `npm run dev`로 localhost:4321에 다크 배경 빈 페이지가 뜬다. ✅

---

## STEP 1: 콘텐츠 컬렉션 스키마 정의 ✅

- [x] `src/content.config.ts` — works, platforms, reviews 3개 컬렉션 스키마 정의 (Astro 7 Content Layer API)
- [x] `src/content/works/` — 16개 프로젝트 MD 파일 배치
- [x] `src/content/platforms/` — 5개 자체 플랫폼 MD 파일 배치
- [x] `src/content/reviews/` — 13건 숨고 리뷰 MD 파일 배치
- [x] 타입 자동 생성 확인 (`npm run astro sync`)
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: TypeScript에서 `getCollection('works')` 호출 시 타입 완전. ✅ (16/5/13 로드 확인)

---

## STEP 2: 공통 레이아웃 + 헤더/푸터 + 스무스 스크롤 ✅

- [x] `BaseLayout.astro` — 다크 배경, 폰트 self-host, meta 태그, OG/Twitter 카드
- [x] Lenis 스무스 스크롤 초기화 (전역, GSAP ticker sync)
- [x] 헤더: fixed, 로고, 데스크톱 nav, 스크롤 시 backdrop-blur
- [x] 푸터: 저작권 + KST 실시간 시계
- [x] 모바일 햄버거 메뉴 (React 아일랜드, 오른쪽 슬라이드 패널)
- [x] `prefers-reduced-motion` / 터치 디바이스 Lenis 비활성화
- [x] 폰트 3종 self-hosted (Geist, Geist Mono, Space Grotesk — Fontsource variable)
- [x] favicon.svg 플레이스홀더
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 어느 페이지든 헤더/푸터/스무스 스크롤 정상 작동. ✅

---

## STEP 3: 섹션 1 — HeroTerminal (Pinned + 타이핑 애니메이션) ✅

- [x] `src/components/sections/HeroTerminal.astro`
- [x] 터미널 UI (다크 배경, 시안 커서, 모노 폰트)
- [x] GSAP TextPlugin 타이핑 애니메이션 (자동 재생)
- [x] 타이핑 완료 후 배경에서 큰 카피 fade in
- [x] ScrollTrigger pin (2배 스크롤 구간)
- [x] 모바일: pin 해제, 단순 fade-in으로 대체
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 데스크톱에서 스크롤 내리면 화면 pinned 상태로 타이핑 → 카피 등장 → 자연스럽게 다음 섹션으로 넘어감. ✅

### STEP 3.1: YC 브랜드 로고 애니메이션 (개선) ✅
- [x] 초대형 YC SVG 배경 (viewBox 900×500, 그라디언트 + glow)
- [x] DrawSVGPlugin stroke drawing (Y → C, 1.4s, stagger 0.15)
- [x] 완성 후 배경으로 흐려짐 (opacity 0.18)
- [x] 타이핑 timeline delay 조정 (1.2s, YC와 병렬)
- [x] 스크롤 시 YC scale 1.6 + fade out
- [x] reduced-motion: 즉시 완성 상태 표시

### STEP 3.2: Kling 영상 배경으로 HeroBrand 재작성 ✅
- [x] `HeroTerminal.astro` 완전 삭제 (터미널 UI + SVG YC 모두 제거)
- [x] `HeroBrand.astro` 신규 생성 (Kling 영상 풀스크린 배경)
- [x] 영상 한 번 재생 후 마지막 프레임 유지 (onended)
- [x] 카피 3초 후 fade in (GSAP delay: 3.0)
- [x] 데스크톱 pin + 스크롤 3단계 fade out
- [x] 모바일: muted + playsinline 동일 재생
- [x] reduced-motion: poster만 표시, 카피 즉시 노출
- [x] index.astro import 수정 (HeroTerminal → HeroBrand)

---

## STEP 4: 섹션 2 — ImpactNumbers (슬롯머신 + Editorial 비대칭) ✅

- [x] `src/components/sections/ImpactNumbers.astro`
- [x] 4개 숫자 Editorial 비대칭 배치 (16 projects / 43 회 / 285 건 / 5.0★)
- [x] 슬롯머신 애니메이션 (2 cycles + 최종값, power3.out)
- [x] 각 카드 라벨/배지 fade in
- [x] 5.0★ 카드: 별 5개 stagger back.out fade in
- [x] ScrollTrigger once: true (반복 재생 방지)
- [x] 모바일: 세로 스택, 크기 위계 유지
- [x] reduced-motion: 즉시 표시
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 스크롤 진입 시 숫자가 슬롯머신으로 굴러가며 최종값 도달, 재스크롤 시 재생 X. ✅

### STEP 4.1: ImpactNumbers 개선 ✅
- [x] 4개 카드 설명 문장 + 부가 배지 2개 추가 (정보 밀도 강화)
- [x] 단위 폰트 확대 (4xl/5xl/6xl, font-display font-light)
- [x] 단위 영문 통일 (projects / migrations / tests / rating)
- [x] 좌측 세로 "IMPACT" 워터마크 (lg 이상, opacity 3%)
- [x] 43 카드 뒤 초대형 "43" 워터마크 (opacity 4%)
- [x] 43 그라디언트 fix: solid cyan → is-gradient 클래스로 전환 (슬롯머신 완료 후)
- [x] Firefox @supports fallback 처리
- [x] gap-y 축소 (여백 정리)

### STEP 4.2: ImpactNumbers 완전 재작성 ✅
- [x] 슬롯머신(digit-slot) 방식 폐기 → 단일 텍스트 노드 카운트업 (레이아웃 안정성)
- [x] 16 세로 스택 버그 수정 (whitespace-nowrap + 단일 노드)
- [x] 완전 영문화 (헤더 "Not words. Numbers." + 4개 카드 전체)
- [x] 배경 워터마크 삭제 (좌측 IMPACT + 43 초대형)
- [x] .badge 공통 클래스 추출
- [x] 43 그라디언트 fix 유지 (카운트업 완료 후 .is-gradient)

### STEP 4.3: ImpactNumbers 서브텍스트 3종 튜닝 ✅
- [x] 설명 p: text-xl md:text-2xl + text-primary + font-medium (4곳)
- [x] 부설명 p: text-base md:text-lg + text-secondary (4곳)
- [x] .badge CSS: padding/font-size/font-weight/color 업그레이드
- [x] npm run build 성공

---

## STEP 5: 섹션 3 — HorizontalWorks (Featured 5개 가로 스크롤) ✅

- [x] `src/components/sections/HorizontalWorks.astro` (신규)
- [x] Featured 5개 프로젝트 Content Collection에서 order 순서대로 로드
- [x] 5가지 레이아웃 variant (A~E) — AI 티 안 나게 다양성 확보
  - A: Split (좌 텍스트 / 우 큰 지표)
  - B: Central massive title (중앙 초대형 타이틀)
  - C: Left huge index (좌 초대형 인덱스 번호)
  - D: Overlay watermark (배경에 NONGSHIM 워터마크)
  - E: Reverse split (좌 지표 / 우 텍스트)
- [x] 카테고리별 그라디언트 배경 (5개 모두 다름, 이미지 없음)
- [x] ScrollTrigger pin + x translateX (pinSpacing: true, invalidateOnRefresh: true)
- [x] 모바일: lg 미만 → 세로 스택 fallback (네이티브 스크롤)
- [x] Reduced motion: pin 없이 정적 표시
- [x] hw-badge, hw-stack-tag 스타일 정의
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 데스크톱에서 세로 스크롤 내리면 화면이 가로로 흐르며 5개 카드 지나감. ✅

### STEP 5.1: HorizontalWorks 배지 확대 + 이미지 배경 지원 ✅
- [x] .hw-badge 크기: 0.75rem → 1.125rem (18px), padding 확대
- [x] 데스크톱 카드: work.data.thumbnail 있을 때 배경 이미지 (opacity 20% + 오버레이 40%)
- [x] 모바일 카드: mobile-work-card 클래스 추가, 동일 thumbnail 지원, 콘텐츠 z-10
- [x] docs/how-to-add-thumbnails.md 사용 가이드 작성
- [x] npm run build 성공

### STEP 5.2: HorizontalWorks 배지 Quicksand 폰트 적용 ✅
- [x] @fontsource-variable/quicksand 5.3.0 설치
- [x] global.css에 @import 추가
- [x] .hw-badge: font-family "Quicksand Variable" + letter-spacing: 0
- [x] 스택 태그(.hw-stack-tag)는 Geist Mono 유지
- [x] ImpactNumbers 배지 등 다른 곳 영향 없음 (Astro 컴포넌트 스코프)
- [x] npm run build 성공 (1.55s)

---

## STEP 6: 섹션 4 — BentoGrid (전체 작업물 필터링) ✅

- [x] `src/components/sections/BentoGrid.astro` (신규)
- [x] 전체 16개 works fetch + 정렬 (Featured 우선 → order → date desc)
- [x] Content Layer API: work.id → toSlug() 함수로 slug 구성
- [x] Bento 그리드: Featured 2x2 (sm:col-span-2 sm:row-span-2), 일반 1x1
- [x] 카테고리 순서 유지: Software / Automation / Websites / VBA & Macros / Others
- [x] 가로 칩 필터 (카운트 표시, 모바일 가로 스크롤)
- [x] GSAP Flip 애니메이션 (0.55s power2.inOut, absolute+scale)
- [x] onEnter: opacity 0→1 + scale 0.85→1 / onLeave: opacity→0 + scale→0.85
- [x] 카테고리별 그라디언트 배경 (HorizontalWorks 톤 통일)
- [x] thumbnail 조건부 배경 이미지 (opacity 20% + overlay 40%)
- [x] bento-badge (Quicksand) + bento-stack-tag (Geist Mono)
- [x] Featured 별 배지 + hover 화살표 아이콘
- [x] reduced-motion: 즉시 필터 전환 (Flip 없음)
- [x] focus-visible 스타일 (접근성)
- [x] npm run build 성공 (2.83s)

**완료 조건**: 필터 클릭 시 카드들이 사라지고 재배치되는 흐름이 부드럽다. ✅

### STEP 6.1: BentoGrid 3종 버그픽스 ✅
- [x] Fix 1: Flip 끊김 해결 — `display:none` 폐기 → `.is-filtered-out` CSS 클래스 전환 + `absolute:true` 제거
- [x] Fix 2: 카테고리 색상 대비 강화 — 5가지 hue 확실히 분리 (Cyan/Emerald/Purple/Amber/Rose, 다크 톤 유지)
- [x] Fix 3: Featured 이미지 하이브리드 레이아웃 — 상단 60% 이미지 슬롯 + 하단 40% 다크 패널 (thumbnail 있을 때만)
- [x] docs/how-to-add-thumbnails.md BentoGrid 섹션 추가
- [x] npm run build 성공 (1.96s)

### STEP 6.2: BentoGrid F+디테일 방식 완전 재작성 ✅
- [x] 카드 배경 매트 다크 통일 (#12121A, 그라디언트 완전 제거)
- [x] 좌측 accent 라인 (카테고리 색상 2px, 평상시 30% → 호버 90%)
- [x] 번호 표시 "01 / 16" (Geist Mono, 35% opacity)
- [x] Featured 별 마크 (accent 색상 border + blur 배경)
- [x] 카테고리 라벨 accent 색상으로 카드 하단 표시
- [x] 호버 인터랙션: 배경 밝아짐 + accent 라인 확장 + 이미지 슬라이드 인 + 화살표 fade in
- [x] 이미지 슬라이드 인: translateY(-100%) → translateY(0), 500ms cubic-bezier
- [x] 필터 로직 유지 (STEP 6.1 .is-filtered-out + Flip)
- [x] Reduced motion: 이미지 상시 표시, 전환 없음
- [x] npm run build 성공 (1.62s)

### STEP 6.3: BentoGrid 서브 텍스트 가독성 + PC 최적화 ✅ (→ STEP 6.4에서 폐기됨)
- [x] 가독성: 요약 white/60→80, 년도 white/70, 번호 60%, 슬래시 40%, 카테고리 font-medium
- [x] 컨테이너: xl:max-w-[1600px] + xl:px-20
- [x] 그리드: xl:auto-rows-[280px] / 2xl:auto-rows-[320px] / xl:gap-6
- [x] Featured 타이틀: xl:text-5xl / 2xl:text-6xl
- [x] 일반 타이틀: xl:text-2xl / 2xl:text-3xl
- [x] 요약: xl:text-lg / 2xl:text-xl + xl:max-w-lg
- [x] 카테고리/년도: xl:text-base
- [x] 번호: 13px 기본 / 15px xl+ (@media)
- [x] Featured padding: xl:p-10 / 2xl:p-12
- [x] 일반 padding: xl:p-6 / 2xl:p-7
- [x] 섹션 헤더: xl:text-6xl / 2xl:text-7xl + xl:max-w-4xl
- [x] npm run build 성공 (1.57s)

### STEP 6.4: BentoGrid 완전 폐기 + InfiniteWorksList 신규 ✅
- [x] BentoGrid.astro 완전 삭제 (STEP 6/6.1/6.2/6.3 폐기)
- [x] InfiniteWorksList.astro 신규 생성 (큰 타이포 무한 마퀴)
- [x] CSS marquee 60s loop (모바일 30s), translateX(-50%) seamless
- [x] 초대형 반응형 타이포 (64→96→128→160→192px)
- [x] 호버: 마퀴 정지 + accent 색상 + :has() 나머지 흐림
- [x] 이미지 팝업: RAF lerp 커서 tracking (thumbnail 있을 때만)
- [x] 스크롤 velocity 반응 (ScrollTrigger getVelocity, max 6x)
- [x] 모바일: 팝업 없음, 자동 재생만
- [x] Reduced motion: flex-wrap 정적 나열
- [x] index.astro import/usage 교체
- [x] grep BentoGrid: 0건
- [x] npm run build 성공 (1.59s)

### STEP 6.5: Content Collection 정리 + WorksGallery 완성 ✅
- [x] tcg-live-opening-shop.md 삭제 (TCG 커머스 통합)
- [x] tcg-commerce-platform.md 제목·요약 업데이트 (라이브 개봉 포함)
- [x] emission-allowance-adjustment-excel-macro.md Featured 승급 (order 5)
- [x] integrated-erp-system.md order 3→2
- [x] nongshim-event-content-summary.md order 4→3
- [x] company-ai-assistant-rag.md order 5→4
- [x] HorizontalWorks.astro CARD_METRICS 재매핑 (5개 새 순서)
- [x] HorizontalWorks.astro CARD_WATERMARKS 업데이트
- [x] ImpactNumbers.astro data-target 16→15
- [x] WorksGallery.astro tcg-live-opening-shop 항목 제거
- [x] WorksGallery.astro Multi-source → Multi-source Sync
- [x] 총 15개 프로젝트 (동적 반영)
- [x] npm run build 성공 (3.14s)

---

## STEP 7: 섹션 5 — PlatformsShowcase (자체 플랫폼 마퀴) ✅

- [x] content.config.ts 스키마 수정 (url optional, status enum 확장, thumbnail 추가)
- [x] platforms 파일 정리: demandproof·nexus-erp 삭제, portpick·promptforge 신규
- [x] code-battle.md order 3→4
- [x] `src/components/sections/PlatformsShowcase.astro` 신규 생성
- [x] CSS 마퀴 60s (모바일 40s), :has() 흐림, 상태 뱃지 4종
- [x] URL 있는 카드 전면 링크 (z-50 overlay, 새 탭)
- [x] PromptForge 클릭 비활성화 (URL 없음)
- [x] 방문 화살표 호버 인터랙션
- [x] Reduced motion: 정적 flex-wrap
- [x] index.astro import + 섹션 5 추가, STEP 8 placeholder
- [x] npm run build 성공 (2.54s)

---

## STEP 8: 섹션 6 — ReviewsMarquee (숨고 리뷰 무한 스크롤) ✅

- [x] `src/components/sections/ReviewsMarquee.astro` 신규 생성
- [x] 리뷰 13건 Content Collection에서 로드 (featured 우선 → order 순)
- [x] 상단 줄 (홀수 idx): 좌→우 흐름 (translateX 0 → -50%)
- [x] 하단 줄 (짝수 idx): 우→좌 흐름 (animation-direction: reverse)
- [x] 호버 시 해당 줄만 정지 (`animation-play-state: paused`)
- [x] 카드: 이니셜 아바타 + 별점(★ 5개) + 리뷰 본문 4줄 클램프 + 태그 최대 3개
- [x] 카테고리별 accent 색상 6종 (좌측 accent 라인 2px + 아바타 border)
- [x] verified 뱃지 (✓ emerald) 조건부 표시
- [x] Reduced motion: 정적 flex-wrap 레이아웃
- [x] index.astro import + 섹션 6 추가, STEP 9 placeholder 갱신
- [x] npm run build 성공 (3.71s)
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 양방향 마르케 부드럽게 흐르고, 호버 시 정지. ✅

### STEP 8.1: ReviewsMarquee 텍스트 가독성 fix ✅
- [x] 리뷰 본문: text-white/85 → text-white/95 + font-normal
- [x] 이니셜 이름: text-white/70 → text-white/90 (font-medium 유지)
- [x] 날짜: text-white/40 → text-white/60
- [x] 인용 마크(") : 흰색 22% → 앰버 60% + 크기 1.4em→1.8em + weight 700
- [x] 이니셜 아바타: font-size 1.0625rem→1.125rem, background 4%→8%
- [x] 태그 pill: padding 확대, font-size 0.6875rem→0.75rem, weight 500→600, bg 검정30%→흰색5%
- [x] npm run build 성공 (1.54s)

### STEP 8.2: ReviewsMarquee 텍스트 강제 CSS override ✅
- [x] 근본 원인 파악: Astro scoped style이 `.review-body[data-astro-cid-xxx]`로 변환돼 specificity 0-2-0이 됨 → Tailwind 유틸(0-1-0)보다 높아져 color 클래스가 덮힘
- [x] `.review-card { color: rgba(255,255,255,0.88) }` — 자식 요소 color 상속 기반값 강제
- [x] `.review-body { color: rgb(255,255,255) !important }` — 본문 순수 흰색 강제
- [x] `.review-quote-mark { color: rgba(255,184,0,0.75) !important }` — 앰버 재확인
- [x] `.star-filled / .star-empty !important` 재선언 (별점 색상 보호)
- [x] npm run build 성공 (1.51s)

---

## STEP 9: 섹션 7 — ContactCTA (배경 전환 + 자석 버튼) ✅

- [x] `src/components/sections/ContactCTA.astro` 신규 생성
- [x] 다크 + 중앙 시안 radial 발광 배경 (1100px, blur 18px, 7s pulse 애니)
- [x] 보조 보라(우상단) + 시안(좌하단) 발광 div
- [x] 초대형 헤드라인: "Let's build" + "something together." (그라디언트 텍스트)
- [x] 응답 시간 뱃지 (초록 dot 2.5s pulse + "Fast response · avg 2 hours")
- [x] 카톡 버튼 (시안 filled) → https://open.kakao.com/o/sEe0gGwi 새 탭
- [x] 이메일 버튼 (outline) → mailto:yc.company12@gmail.com
- [x] 자석 인터랙션: mousemove 22% 이동, mouseleave 원위치 (터치 비활성화)
- [x] data-lang-en/data-lang-ko 속성 준비 (STEP 9.5+ 스위처 활용)
- [x] Reduced motion: 모든 애니메이션 disable
- [x] index.astro import + 섹션 7 교체
- [x] npm run build 성공 (3.40s)
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 마지막 섹션 진입 시 배경이 극적으로 전환, 버튼이 살아있는 느낌. ✅

---

## STEP 10: /works 개별 상세 페이지 ✅

- [x] `src/pages/works/[slug].astro` 신규 동적 라우트 생성
- [x] `getStaticPaths` + `render()` (Astro 5+ Content Layer API)
- [x] WORK_METRICS: WorksGallery와 동일한 실제 파일명 기준 9개 슬러그
- [x] Hero 섹션: 카테고리별 다크 그라디언트 배경 + 큰 타이틀 + Client/Date/Type/FEATURED 메타
- [x] Overview: 요약 대형 타이포
- [x] Key Metric/Highlight: WORK_METRICS + schema.metrics 모두 표시
- [x] Tech Stack: 태그 그리드 (accent border color)
- [x] Screenshot: thumbnail 있을 때만 (box-shadow glow)
- [x] Gallery: images[] 있을 때만 2열 그리드
- [x] MD 본문: `.work-prose` 커스텀 prose 스타일
- [x] Related Works: 같은 카테고리 최대 3개, 상단 accent 라인 hover 확장
- [x] Back to Home CTA: Contact Me + View All Works
- [x] SEO: 페이지별 title + description (summary)
- [x] HorizontalWorks 데스크톱 카드에 전체 링크 오버레이 z-30 추가
- [x] HorizontalWorks 모바일 카드에 전체 링크 추가
- [x] WorksGallery 링크 확인 (이미 href={`/works/${slug}`} 존재)
- [x] npm run build 성공 — 16 page(s) built (홈 1 + works 15) ✅
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 15개 프로젝트 모두 개별 URL에서 정상 렌더링. ✅

---

## STEP 10.5: 상세 페이지 완전 재설계 (Basement Studio 스타일) ✅

- [x] `src/content.config.ts` — works 스키마 8개 필드 추가 (challenge/approach/impact/duration/role/year/gallery/testimonial), client optional로 변경
- [x] 15개 works MD 파일 frontmatter 업데이트 (year/role/challenge/approach/impact)
- [x] fox-alba-jump-automation.md — title + summary 완곡 표현, body 텍스트 정화
- [x] `src/pages/works/[slug].astro` 완전 재설계 (Basement Studio 에디토리얼 스타일)
  - Hero: 12-column grid (좌 7 타이틀/서브텍스트 + 우 5 이미지/placeholder)
  - Meta Bar: Client · Year · Duration · Role · Category · Featured 얇은 스트립
  - The Challenge (01): 4+8 grid
  - The Approach (02): 4+8 grid (배경 교대)
  - The Impact (03): 4+8 grid + Key Metric 초대형 숫자
  - Tech Stack (04): 4+8 grid, 큰 태그
  - Gallery: 조건부 (gallery[] 있을 때만)
  - Testimonial: 조건부, 중앙 정렬 큰 인용문
  - MD 본문: .work-prose, 비어있으면 자동 숨김
  - Related Works: 같은 카테고리 order 정렬 최대 3개
  - Contact CTA: accent 색상 버튼
- [x] 섹션 번호 자동 계산 (조건부 렌더링 반영)
- [x] 카테고리별 accent 색상 (Software 시안 / Automation 에메랄드 / VBA 앰버 / Websites 보라 / Others 핑크)
- [x] thumbnail 없으면 카테고리 그래픽 placeholder (노이즈 + 큰 카테고리 텍스트)
- [x] reduced-motion CSS 처리
- [x] npm run build 성공 — 16 page(s) built ✅
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 15개 프로젝트 상세 페이지가 Basement Studio급 에디토리얼 레이아웃으로 렌더링. ✅

---

## STEP 11.1: WorksGallery 라벨 텍스트 색상 fix ✅

- [x] `WorksGallery.astro` metric 카드 label: `text-white/60` 제거 → `style="color: rgba(255,255,255,0.7) !important;"` 강제
- [x] `WorksGallery.astro` highlight 카드 label: 동일 처리
- [x] `[slug].astro` Key Metric label: `text-white/55` 제거 → 동일 처리
- [x] HorizontalWorks 카드 인덱스 번호 `text-white/40` — 디자인 의도 유지 (변경 안 함)
- [x] npm run build 성공 — 16 page(s) in 1.95s (에러 0건)
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: WorksGallery 지표/특성 카드 라벨 및 상세 페이지 Key Metric 라벨 가시성 확보. ✅

---

## STEP 10.8: Navbar 링크 fix (앵커 방식) ✅

- [x] `Header.astro` navItems: Works `/#works-gallery`, Platforms `/#platforms-showcase`, Contact `/#contact-cta`
- [x] MobileMenu.tsx 별도 수정 불필요 (props 그대로 사용)
- [x] `global.css`: `section[id]` 등에 `scroll-margin-top: 80px` 추가
- [x] scroll-behavior: smooth는 BaseLayout `<html class="scroll-smooth">`로 이미 적용 중 확인
- [x] npm run build 성공 — 16 page(s) in 3.12s (에러 0건)
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: Navbar Works/Platforms/Contact 클릭 시 404 없이 해당 섹션으로 부드럽게 스크롤. ✅

---

## STEP 10.7: 두 버그 fix (색상 + 한글 줄바꿈) ✅

- [x] `[slug].astro` View All Works 버튼: `style="color: #FFFFFF !important;"` 추가
- [x] `global.css`: `word-break: keep-all; overflow-wrap: break-word;` 전역 규칙 추가
- [x] `pre, code, kbd` 예외 처리 (word-break: normal)
- [x] npm run build 성공 — 16 page(s) in 1.89s (에러 0건)
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: View All Works 흰색 텍스트 표시 + 한글 어절 단위 자연스러운 줄바꿈. ✅

---

## STEP 10.6: Pretendard 도입 + AI 티 제거 ✅

- [x] `@fontsource/pretendard` 시도 → Latin subset만 확인 → 제거
- [x] jsDelivr CDN `pretendardvariable-dynamic-subset.css` 도입
- [x] `BaseLayout.astro`: preconnect + stylesheet 링크 추가
- [x] `global.css`: 3개 font-family 스택에 "Pretendard Variable" 삽입
- [x] `[slug].astro` 레이블: `tracking-[0.22em]` → `tracking-[0.25em] block`
- [x] 레이블 포맷: `&middot; The X` → `&mdash; X` (5곳 전체)
- [x] 서브 h2 제거: "What needed solving." 외 4개
- [x] MD body 섹션: 4+8 grid + "Notes" 레이블로 통합
- [x] npm run build 성공 — 16 page(s) in 2.22s (에러 0건)
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 한국어가 Pretendard로, 레이블이 `01 — Challenge` 형태로 렌더링. ✅

---

## STEP 11: 성능 최적화 + SEO ✅

- [x] `@astrojs/sitemap` 3.7.4 설치
- [x] `astro.config.mjs`: `site` URL + sitemap integration 추가
- [x] `BaseLayout.astro`: meta tags 전면 개선 (author, keywords, robots, OG 확장, JSON-LD)
- [x] `BaseLayout.astro`: `Astro.site` 기반 canonicalUrl 계산 전환
- [x] `BaseLayout.astro`: Person + WebSite JSON-LD Structured Data 추가
- [x] `BaseLayout.astro`: dns-prefetch, sitemap link, favicon.ico link 추가
- [x] `public/robots.txt` 신규 생성
- [x] 접근성 감사: 모든 img에 alt/aria-hidden 올바르게 적용 확인 → 추가 수정 불필요
- [x] npm run build 성공 — 16 page(s) + sitemap-index.xml + sitemap-0.xml
- [x] docs 3파일 갱신 + 형님 보고

**미처리 (형님 액션)**: og-image.jpg 준비 / robots.txt Sitemap URL STEP 12 후 확정

**완료 조건**: 빌드 시 sitemap 자동 생성, meta tags + JSON-LD 정상 렌더링. ✅

---

## STEP 12: Vercel 배포 (GitHub 연결) 🔄

- [x] `astro.config.mjs` site URL 확인 (https://yc-works.vercel.app)
- [x] `public/robots.txt` 확인 (Sitemap URL 포함)
- [x] `.gitignore` 확인 (dist/.astro/node_modules/.env* 포함)
- [x] `package.json` engines.node 완화: >=22.12.0 → >=20.0.0 (Vercel 호환)
- [x] `README.md` Vercel 배포 내용으로 업데이트
- [x] 최종 `npm run build` 성공 — 16 page(s) + sitemap in 1.99s
- [x] **STEP 12.1**: 모바일 5가지 fix (Hero 중앙 정렬 / WorksGallery Featured 정규화 / 상세 페이지 Hero 순서+크기 / PlatformsShowcase 줄바꿈 / ReviewsMarquee 카드 축소)
- [x] **STEP 12.2**: review-13.md (정**, 5.0★, '상위 3%') tags 5개 완성 + date "1달 전" 업데이트
- [ ] **형님 PART 2**: GitHub repo 생성 → git push → Vercel import → Deploy
- [ ] 배포 URL 확인 → 실제 URL이 다르면 astro.config.mjs + robots.txt 수정 후 재push
- [ ] docs 3파일 갱신 (배포 URL 확정 후)

**완료 조건**: `https://yc-works.vercel.app` (또는 실제 URL) 에서 사이트 정상 접속.

**형님 PART 2 순서**:
```
git init
git add .
git commit -m "Initial commit: YC Works portfolio site"
git branch -M main
git remote add origin https://github.com/[유저명]/yc-works.git
git push -u origin main
```
→ vercel.com → GitHub 로그인 → Import yc-works → Deploy

---

## 완료 후 (추가 계획, 형님 결정 대기)

- 커스텀 도메인 연결 (예: ycworks.co.kr)
- Google Analytics 또는 Umami 연동
- OG 이미지 자동 생성 (Satori)
- Sitemap.xml, robots.txt
- 다국어 지원 (한/영)

---

## STEP 13: 전면 리디자인 (데이터 익명화 + 컴포넌트 재작성) ✅

- [x] Phase A — 데이터 재정리/익명화 (works 15 / platforms 6 / reviews 17, 농심·TCGdo·육** 등 제거)
- [x] Phase B — 컴포넌트/페이지 전면 재작성 + 한글화 (Manrope / Header / Hero / Services / Impact / Featured / Platforms / Reviews / Process / FAQ / /works / 상세 라벨), `npm run build` ✓ 17 pages

**남은 확인 (형님)**: 로컬 `npm run dev` 수동 체크리스트 → git add/commit/push → Vercel/Cloudflare 재배포
**형님 결정 대기**: ① ProcessSteps에 대표 실명("손영창") 노출 여부 ② review-11 `육**`(커머스 후기) 유지/삭제/재마스킹

---

## STEP 14: 가독성 수정 + 금색 톤 전환 + 명함 섹션 ✅

- [x] 사전 확인: `public/images/business-card-{front,back}.png` 2장 존재(Test-Path True)
- [x] Part 1 — `global.css` 전역 가독성 안전망(opacity 최소 밝기 + text-black 금지 + .cta-primary 예외)
- [x] Part 1 — 각 섹션 핵심 텍스트 인라인 style 이중 보강(Services/Featured/Platforms/Reviews/Process/FAQ/works)
- [x] Part 2 — accent-cyan/purple 토큰값 금색 교체 + :root 금색 토큰 신규
- [x] Part 2 — 전 섹션 시안 #00D4FF→#D4AF37 / 보라 #9D5CFF→#FFD700 / 그라디언트 #FFD700→#B8860B
- [x] Part 2 — 카테고리 색상·별점 노랑·운영중 녹색·본문 흰색 유지
- [x] Part 3 — `BusinessCard.astro` 신규 + `index.astro` ContactCTA 뒤 배치
- [x] `npm run build` ✓ 17 pages, 에러 0건
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 전 섹션 텍스트 가독성 확보 + 금색 톤 통일(시안/보라 소멸, 카테고리 색 제외) + 명함 섹션 노출. ✅
**남은 확인 (형님)**: 로컬 `npm run dev` 수동 체크리스트(가독성/금색/명함) → git add/commit/push → 재배포

---

## STEP 14.1: Software 금색 통일 + JetBrains Mono + 섹션 라벨 ✅

- [x] Software 카테고리 색 #00D4FF → #D4AF37 (FeaturedWorksGrid / works/index / works/[slug])
- [x] `@fontsource-variable/jetbrains-mono` 설치 + global.css @import
- [x] global.css `--font-mono-tech` 토큰 + `.section-label` 공통 클래스(모노·대문자·금색 좌측 라인)
- [x] 8개 섹션 상단 모노 라벨(SERVICES/BY THE NUMBERS/WORKS/PLATFORMS/REVIEWS/PROCESS/FAQ/CONTACT/BUSINESS CARD)
- [x] HeroBrand 뱃지 + ProcessSteps 번호 JetBrains Mono 적용 (ImpactNumbers 큰 숫자는 Manrope 유지)
- [x] `npm run build` ✓ 17 pages, 에러 0건
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 상세 페이지 Software 라벨 금색 + 전 섹션 모노 라벨 + 명함 뒷면 톤 통일감. ✅
**남은 확인 (형님)**: 로컬 `npm run dev` 수동 체크 → git add/commit/push → 재배포

---

## STEP 14.2: 고급 세리프 폰트 전환 (명함 톤) ✅

- [x] 설치 fraunces + noto-serif-kr(400/500/700), 제거 jetbrains-mono
- [x] global.css @import 정리(space-grotesk 로드 제거, 세리프 추가) + `--font-mono-tech` 삭제
- [x] `@theme` 토큰 재정의(sans→Pretendard / display→Fraunces·Noto Serif KR) + `:root` --font-display-kr·--font-label
- [x] 전역 h1~h4 세리프 + `.section-label` 세리프 italic 금색
- [x] 섹션 라벨 9개 Title Case 재작성
- [x] HeroBrand 뱃지 Pretendard 복귀 + h1 세리프, ProcessSteps 번호 Fraunces italic, works/[slug] work-prose 제목 세리프
- [x] 본문 Pretendard / 숫자 Manrope 유지, 각진 폰트(JetBrains·Space Grotesk) 완전 제거
- [x] `npm run build` ✓ 17 pages, 에러 0건
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 제목·라벨 세리프(명함 고급 전통 톤) + 본문 Pretendard 가독성 + 각진 느낌 소멸. ✅
**남은 확인 (형님)**: 로컬 `npm run dev`에서 세리프 렌더링/폰트 로딩(DevTools Network에 fraunces·noto-serif-kr, jetbrains 없음) 확인 → push

---

## STEP 14.3: Hero 배경 영상 풀블리드 + 투명화 ✅

- [x] HeroBrand.astro 완전 재구성 (우측 영상 카드 제거 → 단일 max-w-4xl 레이아웃)
- [x] 배경 풀블리드 영상(opacity 0.22, 모바일 0.18) + 다크 그라디언트 오버레이
- [x] 금색 radial 글로우 + 미세 그리드 + text-shadow(가독성)
- [x] 상단 뱃지·보조 CTA backdrop-blur 글래스 + 하단 scroll 유도(세리프 italic)
- [x] reduced-motion 시 영상 숨김 / 모바일 패딩 축소
- [x] `npm run build` ✓ 17 pages, 에러 0건
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: 우측 영상 카드 소멸 + 배경 풀블리드 영상 시네마틱 통일감 + 영상 위 텍스트 가독성. ✅
**남은 확인 (형님)**: 로컬 `npm run dev` 데스크톱/모바일 가독성 체크(영상 밝기 조정 필요 시 opacity/brightness 튜닝) → push

---

## STEP 15: 썸네일 6장 적용 + 리뷰 마퀴 전환 ✅

- [x] 사전 확인: public/images/works/ 6장 PNG 존재
- [x] Part 1 — 6개 works MD에 thumbnail 필드 추가 (스키마는 이미 지원)
- [x] Part 1 — FeaturedWorksGrid 자동 노출 확인 / works/index 카드 16:9 썸네일 영역 신설
- [x] Part 1 — 상세 페이지는 기존 Hero hasThumbnail 로직 활용(중복 섹션 미추가)
- [x] Part 2 — ReviewsGrid 대표 1건 + 16건 가로 마퀴(2배 복제 32카드, 60s/모바일 45s)
- [x] Part 2 — 호버·터치 정지 + 좌우 페이드 마스크 + reduced-motion 수동 스크롤
- [x] Part 2 — review.body 기반으로 보정(스키마에 quote 없음), 복제 카드 aria-hidden
- [x] `npm run build` ✓ 17 pages, 에러 0건
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: Featured·리스트 썸네일 노출 + 리뷰 16건 마퀴(호버 정지). ✅
**남은 확인 (형님)**: 로컬 `npm run dev`에서 썸네일 6장/상세 썸네일/리뷰 마퀴 흐름·호버정지 확인 → push

---

## STEP 15.1: Hero 영상 가시성 + 리뷰 마퀴 즉시 수정 ✅

- [x] 진단: 영상 파일명 일치·재생 정상이나 오버레이 밑 opacity 0.22라 안 보임 / 마퀴 요소 정상
- [x] Hero: video opacity 0.22→0.4(모바일 0.28) + preload auto + filter 밝기 상향
- [x] ReviewsGrid: `<style>`→`<style is:global>` + wrapper overflow:hidden (cta hover 보존)
- [x] `npm run build` ✓ 17 pages, 번들 CSS에 reviews-scroll·max-content 확인
- [x] docs 3파일 갱신 + 형님 보고

**완료 조건**: Hero 영상이 또렷이 보이고 리뷰 마퀴가 자동 흐름(호버 정지). ✅
**남은 확인 (형님)**: 시크릿 모드 + Ctrl+Shift+R로 영상 재생/마퀴 흐름 재확인 → push

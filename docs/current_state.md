# current_state.md — YC Works

> 이 파일은 프로젝트가 지금 어디까지 왔는지 한눈에 보여주는 스냅샷이다.
> 매 작업 완료 시 최신 상태로 덮어쓴다.

**마지막 업데이트**: 2026-12-18
**현재 STEP**: STEP 15.1 완료 — Hero 영상 가시성 + 리뷰 마퀴 즉시 수정

> STEP 15.1: ① Hero 영상(yc-hero.mp4, 오늘 교체됨)이 다크 오버레이(0.75~0.82) 밑 opacity 0.22라 거의 안 보이던 문제 → video opacity 0.22→0.4(모바일 0.18→0.28) + preload metadata→auto + filter 밝기 소폭 상향. ② ReviewsGrid 마퀴 CSS는 요소(max-content·@keyframes·2배 복제) 모두 정상이었으나 안정성 위해 `<style>`→`<style is:global>` 전환 + wrapper overflow:hidden 명시(.reviews-cta hover 규칙 보존). `npm run build` ✓ 17 pages.
>
> STEP 15 Part 1(썸네일): 6개 works MD에 `thumbnail` 필드 추가(tcg/construction-site-erp/food-company-event-summary/nz-souvenir-pos/company-ai-assistant-rag/emission) → FeaturedWorksGrid·상세 Hero·/works 리스트 자동 노출. `/works` 카드 상단에 16:9 썸네일 영역 신설(없는 9건은 카테고리 placeholder). 상세 페이지는 기존 Hero hasThumbnail 로직 그대로 활용(중복 섹션 미추가).
> STEP 15 Part 2(리뷰 마퀴): ReviewsGrid 대표 1건 + 그리드 6건 → 대표 1건 + 가로 마퀴 16건(2배 복제 32카드, 60s/모바일 45s) 전환. 호버·터치 정지, 좌우 페이드 마스크, reduced-motion 시 수동 가로 스크롤. 리뷰 본문은 `review.body` 기반(스키마에 quote 필드 없음). `npm run build` ✓ 17 pages.
>
> STEP 14.3: HeroBrand.astro 완전 재구성. 우측 5칸 영상 카드 제거 → 섹션 배경 전체 풀블리드 영상(opacity 0.22, 모바일 0.18) + 다크 그라디언트 오버레이(텍스트 가독성) + 금색 radial 글로우(우측) + 미세 그리드. 좌측 텍스트 단일 레이아웃(max-w-4xl), h1·p에 text-shadow, 상단 뱃지·보조 CTA backdrop-blur 글래스, 하단 중앙 scroll 유도(세리프 italic). reduced-motion 시 영상 숨김. `npm run build` ✓ 17 pages.
>
> STEP 14.2: 폰트 시스템 세리프 중심 재설계. ① 설치 `@fontsource-variable/fraunces` + `@fontsource/noto-serif-kr`(400/500/700), 제거 `@fontsource-variable/jetbrains-mono`. ② `@theme` 폰트 토큰 재정의: `--font-sans`→Pretendard 우선, `--font-display`→"Fraunces Variable","Noto Serif KR",serif, `--font-numeric`→Manrope 유지. `:root`에 `--font-display-kr`(Noto Serif KR 우선)·`--font-label` 추가, `--font-mono-tech` 제거. ③ 전역 h1~h4 세리프(`--font-display-kr`). ④ `.section-label` 모노 대문자 → 세리프 italic 소문자 금색, 라벨 9개 Title Case 재작성(Services/By the Numbers/Selected Works/Our Platforms/Client Reviews/Our Process/Frequently Asked/Get in Touch/Business Card). ⑤ HeroBrand 뱃지 Pretendard 복귀 + h1 세리프 명시, ProcessSteps 번호 Fraunces italic, works/[slug] work-prose 제목 세리프. 본문 Pretendard·숫자 Manrope 유지. `npm run build` ✓ 17 pages.
>
> STEP 14.1: ① CATEGORY 맵 Software #00D4FF→#D4AF37 (FeaturedWorksGrid / works 리스트 / 상세 [slug]) → 상세 페이지도 금색 통일, ② `@fontsource-variable/jetbrains-mono` 설치 + `--font-mono-tech` 토큰 + `.section-label` 공통 클래스(모노·대문자·금색 좌측 라인), ③ 8개 섹션 상단 모노 라벨(SERVICES/BY THE NUMBERS/WORKS/PLATFORMS/REVIEWS/PROCESS/FAQ/CONTACT/BUSINESS CARD), ④ Hero 뱃지 + ProcessSteps 번호 JetBrains Mono. `npm run build` ✓ 17 pages.
>
> STEP 14 Part 1(가독성): global.css 전역 안전망(opacity 최소 밝기 보장 + text-black 금지) + 각 섹션 중요 텍스트 인라인 style 이중 보강(ServicesIntro/FeaturedWorksGrid/PlatformsShowcase/ReviewsGrid/ProcessSteps/FAQ/works 리스트).
> STEP 14 Part 2(톤): 시안 #00D4FF → 앤틱 골드 #D4AF37, 보라 #9D5CFF → 밝은 골드 #FFD700, 그라디언트 #FFD700→#B8860B. accent-cyan/purple 토큰값만 금색으로 교체(변수명 유지) → Header/MobileMenu/ContactCTA 라벨 자동 반영. 카테고리 색상·별점 노랑·"운영 중" 녹색·본문 흰색은 유지.
> STEP 14 Part 3(명함): BusinessCard.astro 신규(앞/뒤 2장 + 사업자 정보), index.astro ContactCTA 뒤 배치. `npm run build` ✓ 17 pages.
>
> STEP 13 Phase A: 고객사·고객명·금액·과장 표현 제거(익명화), works 재정리(최종 15건=주요 14+묶음 1), 자체 플랫폼 6건(PromptForge 삭제 + 정선잇다·DemandProof 신규), 리뷰 17건(신규 4건 + 농*→파** 익명화).
> STEP 13 Phase B: Manrope 숫자 폰트 추가 / Header 한글화+카톡 CTA / HeroBrand·ImpactNumbers·PlatformsShowcase·ContactCTA 재작성 / ServicesIntro·FeaturedWorksGrid·ProcessSteps·FAQ 신규 / ReviewsMarquee→ReviewsGrid / /works 전체 리스트 페이지 신규 / HorizontalWorks·WorksGallery 폐기 / 상세 페이지 라벨 전면 한글화. `npm run build` ✓ 17 pages.

---

## 프로젝트 개요

- **이름**: YC Works 포트폴리오 리디자인
- **버전**: v2.0 (기존 Next.js → Astro 7 완전 리빌드)
- **저장소**: (형님이 새로 파고 여기 URL 채워둘 것)
- **배포**: (아직 없음, 목표: Cloudflare Pages)
- **로컬 개발 서버**: `npm run dev` → localhost:4321

---

## 현재 상태

### ✅ 완료
- STEP 0 — 프로젝트 초기 세팅 (2026-09-01)
- STEP 1 — 콘텐츠 컬렉션 스키마 정의 및 데이터 배치 (2026-09-01)
- STEP 2 — BaseLayout + 헤더/푸터 + Lenis 스무스 스크롤 (2026-09-01)
- STEP 3 — HeroTerminal 섹션 (타이핑 + ScrollTrigger pin) (2026-09-01)
- STEP 3.1 — HeroTerminal YC 브랜드 로고 DrawSVG 애니메이션 추가 (2026-09-01)
- STEP 3.2 — HeroBrand로 리네이밍 + Kling 영상 배경 적용 (2026-09-04)
- STEP 4 — ImpactNumbers 섹션 (슬롯머신 + Editorial 비대칭 배치) (2026-09-04)
- STEP 4.1 — ImpactNumbers 개선 (정보 밀도 + 배경 워터마크 + 43 그라디언트 fix) (2026-09-04)
- STEP 4.2 — ImpactNumbers 완전 재작성 (카운트업 방식, 완전 영문화, 워터마크 삭제) (2026-09-04)
- STEP 4.3 — ImpactNumbers 서브텍스트 3종 튜닝 (설명 p, 부설명 p, .badge CSS) (2026-09-04)
- STEP 5 — HorizontalWorks 섹션 (가로 pin + 5개 Layout variant A~E) (2026-09-04)
- STEP 5.1 — HorizontalWorks 배지 확대 (18px) + thumbnail 배경 이미지 지원 (2026-09-04)
- STEP 5.2 — HorizontalWorks 배지 Quicksand Variable 폰트 적용 (2026-09-04)
- STEP 6 — BentoGrid (16개 필터 갤러리, GSAP Flip 재배치 애니메이션) (2026-09-05)
- STEP 6.1 — BentoGrid 3종 버그픽스 (Flip 끊김 / 색상 대비 / 이미지 레이아웃) (2026-09-05)
- STEP 6.2 — BentoGrid F+디테일 방식 완전 재작성 (Editorial Minimalism) (2026-09-05)
- STEP 6.3 — BentoGrid 서브 텍스트 가독성 + PC 최적화 (2026-09-05)
- STEP 6.4 — BentoGrid 완전 폐기 + InfiniteWorksList 신규 (큰 타이포 무한 마퀴) (2026-09-05)
- STEP 6.5 — Content Collection 정리 + WorksGallery 신규 (TCG 통합, 배출허용량 Featured 승급) (2026-09-05)
- STEP 7 — PlatformsShowcase 신규 (자체 플랫폼 5개 CSS 마퀴 카드) (2026-09-05)
- STEP 8 — ReviewsMarquee 신규 (숨고 리뷰 13건 양방향 CSS 마퀴) (2026-09-05)
- STEP 8.1 — ReviewsMarquee 텍스트 가독성 fix (본문 95%, 이름 90%, 날짜 60%, 인용마크 앰버) (2026-09-05)
- STEP 8.2 — ReviewsMarquee 텍스트 강제 override (!important, Astro scoped 특이성 문제 해결) (2026-09-05)
- STEP 9 — ContactCTA 신규 (다크+시안 발광 배경, 그라디언트 헤드라인, 자석 버튼 2개) (2026-09-07)
- STEP 10 — /works/[slug].astro 동적 라우트 (15개 정적 페이지 자동 생성) (2026-09-07)
- STEP 10.5 — 상세 페이지 완전 재설계 (Basement Studio 에디토리얼, 12-column grid, schema 8개 필드 확장) (2026-09-07)
- STEP 10.6 — Pretendard 한국어 폰트 도입 + AI 티 제거 (레이블 미니멀화) (2026-09-07)
- STEP 10.7 — 두 버그 fix (View All Works 버튼 색상 + 전역 한글 줄바꿈) (2026-09-07)
- STEP 10.8 — Navbar 링크 fix (앵커 방식 + scroll-margin-top) (2026-09-07)
- STEP 11 — 성능 최적화 + SEO (sitemap, meta, structured data, robots.txt) (2026-09-07)
- STEP 11.1 — WorksGallery + 상세 페이지 라벨 텍스트 색상 fix (2026-09-07)
- STEP 12 PART 1 — 배포 코드 확정 (package.json Node 버전 완화, README 업데이트) (2026-09-07)

### 🔄 진행 중
- STEP 12 PART 2 — 형님이 GitHub repo 생성 + Vercel 연결 중

### ⏳ 대기 중
- STEP 9.5+ ~ STEP 12 (next_tasks.md 참조)

---

## 스택 상태

| 항목 | 상태 | 버전 |
|-----|------|------|
| Astro | ✅ 설치됨 | 7.2.10 |
| Tailwind CSS | ✅ 설치됨 | 4.3.3 (`@tailwindcss/vite`) |
| GSAP | ✅ 설치됨 | 3.15.0 |
| @gsap/react | ✅ 설치됨 | 2.1.2 |
| React | ✅ 설치됨 | 19.2.8 |
| Lenis | ✅ 설치됨 | 1.3.26 |
| TypeScript | ✅ 설정됨 | strict (Astro 내장) |
| Cloudflare 어댑터 | ✅ 설치됨 | @astrojs/cloudflare 14.2.6 |
| wrangler | ✅ 설치됨 | 4.127.1 |
| Geist Variable | ✅ self-hosted | @fontsource-variable/geist |
| Geist Mono Variable | ✅ self-hosted | @fontsource-variable/geist-mono |
| Space Grotesk Variable | ✅ self-hosted | @fontsource-variable/space-grotesk |
| Quicksand Variable | ✅ self-hosted | @fontsource-variable/quicksand 5.3.0 |
| Pretendard Variable | ✅ CDN (jsDelivr dynamic subset) | cdn.jsdelivr.net (Korean unicode-range split) |
| @astrojs/sitemap | ✅ 설치됨 | 3.7.4 |

---

## 콘텐츠 자산 (로드 완료)

| 컬렉션 | 파일 수 | 상태 |
|--------|---------|------|
| works (클라이언트 프로젝트) | 15개 (TCG 통합, -1) | ✅ 로드 확인 |
| platforms (자체 플랫폼) | 5개 (demandproof·nexus-erp 삭제, portpick·promptforge 신규) | ✅ 로드 확인 |
| reviews (숨고 리뷰) | 13개 (review-13 정** 태그 5개 완성) | ✅ 로드 확인 |

---

## 정적 자산

| 파일 | 크기 | 용도 |
|------|------|------|
| public/videos/yc-hero.mp4 | 7.08MB | Kling AI 브랜드 영상 배경 |
| public/videos/yc-hero-poster.jpg | 52KB | 영상 poster (마지막 프레임) |
| public/favicon.svg | - | YC 로고 플레이스홀더 |

---

## 파일 구조 (현재)

```
yc-works/
├── CLAUDE.md
├── README.md
├── docs/ (3파일 + how-to-add-thumbnails.md)
├── src/
│   ├── content.config.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── works/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.astro
│   │   │   ├── Footer.astro
│   │   │   └── MobileMenu.tsx
│   │   ├── sections/
│   │   │   ├── HeroBrand.astro       ← ✅ STEP 3.2
│   │   │   ├── ImpactNumbers.astro   ← ✅ STEP 4.3
│   │   │   ├── HorizontalWorks.astro ← ✅ STEP 5.2
│   │   │   ├── WorksGallery.astro    ← ✅ STEP 6.5
│   │   │   ├── PlatformsShowcase.astro ← ✅ STEP 7
│   │   │   └── ReviewsMarquee.astro  ← ✅ STEP 8 (양방향 마퀴)
│   │   ├── ui/
│   │   └── react/
│   ├── content/
│   │   ├── works/ (15개 MD)
│   │   ├── platforms/ (5개 MD)
│   │   └── reviews/ (13개 MD)
│   ├── styles/
│   │   └── global.css
│   └── scripts/
├── public/
│   ├── favicon.svg
│   └── videos/
├── astro.config.mjs
└── yc-works-content/
```

---

## ReviewsMarquee 현재 구현 상태 (STEP 8)

**양방향 CSS 마퀴**
- 윗줄 (홀수 인덱스 7개): 좌→우 흐름 (`translateX(0)` → `translateX(-50%)`, 45s)
- 아랫줄 (짝수 인덱스 6개): 우→좌 흐름 (`animation-direction: reverse`)
- 호버 시 해당 줄만 정지 (`animation-play-state: paused`)
- 2× 아이템 반복으로 seamless loop

**카드 구성**
- 이니셜 아바타 (카테고리 accent 색상, 원형)
- 별점 ★×5 (채워진 별 #FFB800, 빈 별 15% white)
- reviewerFull 이름 + date 문자열 + verified(✓) 배지
- 리뷰 본문 4줄 line-clamp (review.body 사용)
- 태그 pill 최대 3개

**카테고리 accent 색상 6종**
- 매크로/VBA: #FFB800 / 소프트웨어·AI개발: #00D4FF / 웹유지보수·챗봇: #9D5CFF / 커머스: #00E5A0

**접근성**
- 중복 카드 `aria-hidden="true"`
- 별점 `aria-label`
- Reduced motion: 정적 flex-wrap 카드 나열

---

## 빌드/개발 상태

- `npm run build`: ✅ 성공 (1.99s) — STEP 12 최종 확정, 16 page(s) + sitemap-index.xml + sitemap-0.xml
- **배포**: Vercel (형님 GitHub 연결 후 자동 배포 예정)
- 에러 0건

---

## ContactCTA 현재 구현 상태 (STEP 9)

**배경**
- `#0A0A0F` 베이스 다크
- `.cta-glow-main`: 1100px 원형 시안 radial gradient + `blur(18px)` + 7s pulse 애니메이션
- 보조 보라(우상단) / 시안(좌하단) 발광 div
- 미묘한 그리드 3.5% opacity

**헤드라인**
- 2줄: "Let's build" (흰색 font-light) + "something together." (시안→보라 그라디언트 텍스트)
- `.cta-gradient-text`: -webkit-text-fill-color + background-clip: text

**응답 시간 뱃지**
- `.response-dot`: emerald #00E5A0 + 2.5s pulse + glow shadow

**자석 버튼 2개**
- `.magnetic-btn-kakao`: filled 시안 그라디언트, target="_blank", 카톡 아이콘 SVG
- `.magnetic-btn-email`: outline 스타일, mailto: 링크
- JS: mousemove → 버튼 22% + inner 10% 반대방향 이동, mouseleave → 원위치
- `(hover: none)` 미디어쿼리로 터치 디바이스에서 자석 비활성화

**다국어 준비**
- `data-lang-en` / `data-lang-ko` JSON 속성으로 텍스트 저장
- STEP 9.5+에서 언어 스위처 붙이면 즉시 활용 가능

## 다음 STEP

**STEP 9.5+: 다국어 스위처 / STEP 10: works 상세 페이지 / STEP 11-12: 최적화 + 배포**

상세는 `docs/next_tasks.md` 참조.

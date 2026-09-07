# CLAUDE.md — YC Works 포트폴리오 리디자인

> 이 파일은 매 작업 시작 전 반드시 읽는다.
> 규칙 하나라도 어기면 즉시 중단하고 사장(형님)에게 보고한다.

---

## 프로젝트 정의

**이름**: YC Works (와이씨컴퍼니 포트폴리오)
**목적**: 기존 yc-works.vercel.app (Next.js) 을 Astro 7 + GSAP 기반으로 완전 리빌드
**타깃**: 숨고/이메일로 문의 오는 잠재 클라이언트
**핵심 메시지**: "결과물로 증명하는 소프트웨어 개발" — 스크롤로 실제 결과물을 체험하게 한다
**톤**: Cyber Tech (다크 + 시안/보라 네온, Linear/Vercel 스타일)
**배포**: Cloudflare Pages
**저장소**: (형님이 새로 파고 여기 URL 채워둘 것)

---

## 확정 스택 (2026-09 사실 확인 완료)

| 항목 | 버전 | 근거 |
|-----|------|------|
| **Astro** | 7.2.x (최소 7.2.1, 2026-08-11 릴리즈) | 현재 stable, Cloudflare 소유 |
| **Tailwind CSS** | v4.x (반드시 `@tailwindcss/vite` 플러그인으로) | Astro 5.2부터 `@astrojs/tailwind` deprecated |
| **GSAP** | 3.x (최신) | Webflow 인수 후 2025-04부터 **상업용 100% 무료** (모든 플러그인 포함) |
| **@gsap/react** | 2.1.x | React 아일랜드에서 useGSAP 훅 사용 시 |
| **React** | 19.x | 인터랙션 필요한 컴포넌트만 부분 하이드레이션 |
| **Lenis** | 최신 | 스무스 스크롤 |
| **TypeScript** | 5.x | 필수 |
| **Node.js** | 20 LTS 이상 | Astro 7 요구사항 |
| **배포** | Cloudflare Pages | Astro 공식 권장 (2025 Cloudflare 인수) |

### 절대 하지 말 것 (스택 관련)
- ❌ `@astrojs/tailwind` 설치 (deprecated) → 반드시 `@tailwindcss/vite` 플러그인
- ❌ Next.js 코드 재사용 (완전 리빌드)
- ❌ Framer Motion 사용 (GSAP만)
- ❌ `tailwind.config.js` 방식 (v4는 CSS-first, `@theme` 블록 사용)
- ❌ `output: 'hybrid'` 설정 (Astro 5부터 제거됨, 그냥 static + 필요시 라우트별 `prerender = false`)

### 라이브러리 설치 전 규칙
- **모든 npm 패키지는 설치 전 최신 안정 버전을 웹에서 확인한다.** 기억에 의존 금지.
- 특히 GSAP, Astro, Tailwind는 breaking change 자주 있음. package.json에 정확한 버전 명시.
- 새 라이브러리 추가 시 이 CLAUDE.md 스택 표를 함께 업데이트한다.

---

## 디자인 시스템 (필수 준수)

### 색상 팔레트 (globals.css `@theme`에 정의)
```css
@theme {
  /* 배경 계층 */
  --color-base: #0A0A0F;
  --color-surface: #12121A;
  --color-elevated: #1A1A26;
  --color-border: #2A2A3A;

  /* 텍스트 */
  --color-text-primary: #F5F5FA;
  --color-text-secondary: #A0A0B8;
  --color-text-muted: #6B6B85;

  /* 액센트 (Cyber Neon) */
  --color-accent-cyan: #00D4FF;
  --color-accent-purple: #9D5CFF;
}
```

### 그라디언트 & 글로우
- 주 그라디언트: `linear-gradient(135deg, #00D4FF 0%, #9D5CFF 100%)`
- 글로우 shadow: `0 0 40px rgba(0, 212, 255, 0.4)`
- 이 두 개는 재사용 유틸 클래스로 등록 (`.gradient-cyber`, `.glow-cyan`)

### 폰트
- Sans: `"Geist Sans"` fallback `"Inter"`, system-ui
- Mono: `"Geist Mono"` fallback `"JetBrains Mono"`, monospace
- Display (Hero용): `"Space Grotesk"`
- **모든 폰트는 self-host** (Google Fonts CDN 로드 금지, 성능/개인정보 이슈)

### 반응형 브레이크포인트 (Tailwind v4 기본 + 커스텀 3xl)
- sm: 640px / md: 768px / lg: 1024px / xl: 1280px / 2xl: 1536px / 3xl: 1920px

---

## 페이지 구조 (7섹션 랜딩)

```
1. HeroTerminal        (pinned, 2배 스크롤, 터미널 부팅 애니메이션)
2. ImpactNumbers       (숫자 4개 카운트업 + SplitText)
3. HorizontalWorks     (Featured 5개 프로젝트 가로 스크롤)
4. BentoGrid           (전체 작업물 13개+, 필터 시 FLIP 애니메이션)
5. Platforms3D         (자체 플랫폼 5개 3D 카드 스택)
6. ReviewsMarquee      (숨고 리뷰 양방향 무한 스크롤)
7. ContactCTA          (배경 다크→시안 페이드, 자석 버튼)
```

별도 페이지:
- `/works` — 전체 작업물 갤러리 (Bento Grid 확장판)
- `/works/[slug]` — 개별 프로젝트 상세

---

## 작업 원칙 (형님 운영 원칙 강제)

### 코드 작성
1. **한 번에 한 STEP만 진행한다.** 여러 STEP 묶어서 실행 금지.
2. **추측 0.** 라이브러리 API, 버전, 사용법 확실치 않으면 웹 검색으로 확인 후 코드 작성.
3. **짜잘한 건 한꺼번에 고친다.** 작은 PR 여러 개 X, 관련된 것들 묶어서 처리.
4. **바이브코딩 표현 절대 금지.** "AI로 생성", "Claude로 만든" 등 사이트 콘텐츠에 노출 금지.

### 파일/디렉토리
- 컴포넌트는 `src/components/sections/` (섹션) / `src/components/ui/` (재사용) / `src/components/react/` (React 아일랜드) 분리
- 작업물/플랫폼/리뷰 데이터는 반드시 **Astro Content Collections** (`src/content/`)로 관리, MD/MDX
- 이미지는 `src/assets/`에 두고 `astro:assets`의 `<Image>` 컴포넌트로 로드 (WebP/AVIF 자동 최적화)
- **하드코딩된 콘텐츠 금지.** 모든 작업물 텍스트는 Content Collection에서 불러온다.

### GSAP 사용 규칙
- `.astro` 컴포넌트 내부 script 태그에서 사용 시 `gsap.registerPlugin(ScrollTrigger)` 잊지 말 것
- React 아일랜드에서는 반드시 `useGSAP` 훅 사용 (cleanup 자동 처리)
- ScrollTrigger는 컴포넌트 언마운트 시 반드시 `.kill()` (useGSAP가 자동 처리하지만 non-React는 수동)
- **prefers-reduced-motion 미디어 쿼리 존중.** 모든 애니메이션은 이 조건에서 비활성화되어야 함.

### 성능 목표 (검수 통과 기준)
- Lighthouse Performance: **95+**
- LCP (Largest Contentful Paint): **1.5s 이하**
- CLS (Cumulative Layout Shift): **0.05 이하**
- 총 JS 페이로드: **< 200KB (gzip)**
- 이미지는 반드시 WebP 또는 AVIF, lazy loading 기본

---

## 커밋 & 배포 규칙

### 절대 금지
- ❌ **자동 git commit 금지.** commit 메시지만 제안하고 형님이 직접 실행.
- ❌ **자동 git push 금지.**
- ❌ **자동 배포 금지.**
- ❌ **`.env` 파일 커밋 금지.** (Cloudflare Pages 환경변수로 관리)

### 허용
- ✅ commit 메시지 초안 제안 (형식: `type: short description`, 예: `feat: HeroTerminal 섹션 추가`)
- ✅ `.gitignore` 자동 관리
- ✅ 로컬에서 `npm run build` 자동 실행 (배포 없이 빌드만 검증)

---

## 작업 후 강제 사항

**매 작업 완료 시 반드시 아래 3가지를 수행한 뒤 종료:**

### 1. docs/ 3파일 자동 갱신
- `docs/current_state.md` — 지금 어디까지 됐는지 (최신 상태 덮어쓰기)
- `docs/work_log.md` — 방금 한 작업을 시간순으로 append
- `docs/next_tasks.md` — 완료한 STEP 체크박스 [x] 표시

### 2. 형님(Claude AI)에게 보고용 요약 출력
아래 형식을 정확히 따를 것:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 Claude AI 보고용 요약
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ 요청한 작업: (한 줄 요약)
📝 수정된 파일: (파일 경로 목록)
✔ 성공: (무엇을 완료했는지 bullet)
⚠️ 실패/주의: (있으면 명시, 없으면 "없음")
🧪 테스트 결과: (npm run build 결과, 스크린샷 필요 시 언급)
▶ 다음 STEP: STEP N 진행해도 OK / 형님 확인 필요
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### 3. 형님이 다음 STEP 프롬프트를 PromptForge에서 뽑기 전까지 대기
- 스스로 다음 STEP으로 넘어가지 않는다.
- "다음 STEP 진행할까요?" 같은 질문 금지. 위 보고 후 종료.

---

## 특수 상황 처리

### 모바일 대응
- Horizontal pin 스크롤 (Featured Works)과 3D 카드 스택 (Platforms)은 **모바일에서는 세로 스크롤 + fade-in으로 대체**
- `matchMedia('(min-width: 1024px)')` 조건 분기 필수
- 모바일 성능 저하 우려 애니메이션은 `matchMedia('(prefers-reduced-motion: no-preference)')` 조건도 함께 검사

### 접근성 (필수)
- 모든 인터랙티브 요소에 focus-visible 스타일
- 색상 대비 WCAG AA 이상 (배경 #0A0A0F + 텍스트 #F5F5FA는 통과)
- 스크린 리더용 aria-label
- `<h1>` ~ `<h6>` 위계 정확히
- 애니메이션은 `prefers-reduced-motion: reduce` 존중

### 콘텐츠 마이그레이션
- 기존 사이트 (https://yc-works.vercel.app)의 작업물 13개, 플랫폼 5개, 리뷰 20건+ 텍스트를 그대로 Content Collections로 이관
- 이미지는 기존 사이트에서 다운로드 후 `src/assets/`에 재배치
- URL 슬러그는 기존 유지 (SEO 관점)

---

## 문제 발생 시

- 스택 관련 문서를 못 찾겠다 → **웹 검색 필수**, 기억 의존 금지
- 애니메이션이 예상과 다르게 동작 → 스크린샷 첨부해서 형님에게 보고
- 빌드 실패 → 에러 전문을 보고용 요약의 "실패/주의"에 담아 전달, 스스로 여러 시도로 우회하지 말 것
- 명세가 애매하다 → 진행 전 형님에게 확인 요청

---

## 마지막 원칙

> **"이 사이트는 형님의 신뢰 자산이다."**
>
> 클라이언트가 이 사이트를 보고 "이 사람 뭔가 다르네" 라고 느끼게 하는 게 목표.
> 그러려면 코드도 깔끔, 성능도 최상, 디테일도 완벽해야 한다.
> 대충 넘어가지 말고, 애매하면 물어보고, 확실하면 밀어붙일 것.

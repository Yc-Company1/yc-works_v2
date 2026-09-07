# How to add thumbnail images to featured works

Featured 5개 프로젝트 카드에 배경 이미지를 넣는 방법.
이미지가 없으면 그라디언트만 표시됨 (추가 처리 불필요).

## 순서

### 1. 이미지 파일 준비
- 권장 크기: 1920 × 1080 (16:9)
- 형식: JPG 또는 WebP
- 파일 크기: 500KB 이하 권장 (배경 opacity 20%라 고해상도 불필요)

### 2. 파일 배치
`public/images/works/` 폴더에 파일 배치:

```
public/
└── images/
    └── works/
        ├── tcg-commerce.jpg
        ├── tcg-live-opening.jpg
        ├── integrated-erp.jpg
        ├── nongshim-event.jpg
        └── rag-ai-assistant.jpg
```

### 3. 각 프로젝트 MD 파일 수정
`src/content/works/{slug}.md` 파일 열어서 frontmatter에 `thumbnail` 필드 추가:

```yaml
---
title: "TCG 카드 커머스 플랫폼 구축·운영"
category: "소프트웨어 개발"
date: 2026-08-01
featured: true
order: 1
summary: "..."
stack: [...]
client: "육** 고객"
thumbnail: "/images/works/tcg-commerce.jpg"   # ← 이 줄 추가
---
```

### 4. 개발 서버 재시작
- `npm run dev` 재시작 (Content Collection 재빌드 필요)
- 브라우저 강력 새로고침 (Ctrl+Shift+R)

### 5. 결과
- 이미지가 카드 배경으로 opacity 20%로 깔림
- 어두운 오버레이 (rgba(0,0,0,0.4)) 가 추가되어 텍스트 가독성 유지
- 그라디언트는 이미지 뒤에서 그대로 유지됨 (배경 레이어: 그라디언트 → 이미지 → 오버레이 → 콘텐츠)

## 대상 5개 프로젝트 (Featured, order 1~5)

| order | slug | 권장 파일명 |
|-------|------|-------------|
| 1 | tcg-commerce-platform | tcg-commerce.jpg |
| 2 | tcg-live-opening-shop | tcg-live-opening.jpg |
| 3 | integrated-erp-system | integrated-erp.jpg |
| 4 | nongshim-event-content-summary | nongshim-event.jpg |
| 5 | company-ai-assistant-rag | rag-ai-assistant.jpg |

## 이미지 없이 진행하고 싶은 경우
`thumbnail` 필드를 넣지 않으면 그라디언트만 표시. 추가 처리 없음.

---

## BentoGrid 섹션 (STEP 6.2 — 최신)

STEP 6.2에서 카드 방식이 **매트 다크 + 호버 이미지 슬라이드 인**으로 완전 재설계됨.

### 동작 방식

- **평상시**: 매트 다크 카드 + 좌측 accent 라인 + 번호 + 제목
- **호버 시**: 이미지가 위에서 아래로 슬라이드 인 (500ms cubic-bezier)
- 이미지 위에 다크 그라디언트 오버레이 (텍스트 영역 가독성 유지)
- **이미지 없는 카드**: 호버 시 배경 살짝 밝아짐 + accent 라인 늘어남만

### 카드 레이아웃 구조 (이미지 있을 때)

```
평상시:
┌────────────────────────┐
│ 01 / 16          [★]  │  ← 번호 + Featured 별
│                        │  ← 매트 다크 (#12121A)
│                        │
│ 제목                   │
│ Software · 2026        │  ← accent 색상 카테고리
└────────────────────────┘

호버 시:
┌────────────────────────┐
│ 01 / 16          [★]  │  ← 이미지 위에도 번호 보임
│   [이미지 슬라이드인]  │
│                        │
│ 제목                   │  ← 다크 그라디언트로 가독성 유지
│ Software · 2026    [↗] │  ← 우측 화살표 등장
└────────────────────────┘
```

### 권장 이미지 스펙

| 카드 유형 | 권장 크기 | 비율 |
|-----------|-----------|------|
| Featured (2x2) | 800 × 480px 이상 | 5:3 |
| 일반 (1x1) | 400 × 300px 이상 | 4:3 |

- 형식: JPG 또는 WebP
- 파일 크기: 300KB 이하 권장
- object-fit: cover로 자동 크롭

### 추가 우선순위

1. **Featured 5개** — 호버 시 큰 이미지가 인상적 (우선 추가)
2. **일반 11개** — 선택 사항, 없어도 카드 자체가 예쁨

### 파일 경로 (HorizontalWorks와 동일)

`public/images/works/` — Featured 카드는 두 섹션에서 동일 이미지 사용 가능

---

## BentoGrid 섹션 (STEP 6.1 이후)

BentoGrid에서 Featured 카드(2×2)는 **하이브리드 레이아웃**이다.

### Featured + thumbnail 있음 → 상단 60% 이미지 슬롯
- 상단 60%: 이미지 `object-cover` (full color, not faded)
- 하단 40%: 다크 패널 (`rgba(0,0,0,0.75)` + `backdrop-blur`) — 제목/요약/스택 표시
- 이미지-텍스트 경계에 `from-transparent to-black/80` 그라디언트 오버레이 자동 추가

```
┌────────────────────────┐
│                        │  ← 60% 이미지 full-color
│      [이미지]          │
│                        │
├────────────────────────┤  ← 그라디언트 페이드
│ [배지]          [★]   │  ← 하단 40% 다크 패널
│ 제목                   │
│ 요약 (2줄)             │
│ [스택] [태그] [...]    │
└────────────────────────┘
```

### Featured + thumbnail 없음 → 기존 그라디언트 방식
- 배지 상단, 제목/요약/스택 하단 — 변경 없음

### 일반 카드 (1×1) + thumbnail 있음 → opacity 20% 배경
- HorizontalWorks와 동일한 방식 (배경 흐리게)

### 이미지 권장 규격 (BentoGrid Featured)
- 크기: 1200 × 800 이상
- 비율: 3:2 또는 16:9 모두 OK (object-cover로 자동 크롭)
- 형식: JPG 또는 WebP
- 파일 위치: `public/images/works/` (HorizontalWorks와 동일 경로 재사용)
- thumbnail 필드: HorizontalWorks MD와 동일 값 사용 — Featured 작업물은 두 섹션에서 모두 표시됨

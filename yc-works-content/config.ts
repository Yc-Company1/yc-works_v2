// src/content/config.ts
// Astro Content Collections 스키마 정의
// 이 파일을 프로젝트에 배치한 후 npm run astro sync 실행하면 타입 자동 생성됨

import { defineCollection, z } from "astro:content";

// ===============================================
// works — 클라이언트 외주 프로젝트
// ===============================================
const works = defineCollection({
  type: "content", // MD/MDX 지원
  schema: z.object({
    // 기본 정보
    title: z.string(),
    slug: z.string().optional(), // 없으면 파일명 사용
    category: z.enum([
      "웹사이트",
      "소프트웨어 개발",
      "VBA / 매크로",
      "자동화",
      "기타",
    ]),
    date: z.date(), // YYYY-MM-DD

    // 표시 옵션
    featured: z.boolean().default(false), // Hero 프리뷰 및 HorizontalWorks 대상
    order: z.number().optional(), // Featured 순서 (낮을수록 먼저)

    // 카드 콘텐츠
    summary: z.string(), // 카드 본문 (2~3줄)
    stack: z.array(z.string()), // 기술 스택 태그

    // 클라이언트 정보 (익명 처리)
    client: z.string(), // 예: "육** 고객", "농심"

    // 상세 페이지용 (STEP 10 이후 채움)
    description: z.string().optional(), // 상세 설명 (긴 본문은 MD 본문에서)
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).optional(), // 성과 지표 (예: [{label: "무중단 마이그레이션", value: "43회"}])
    thumbnail: z.string().optional(), // 카드 썸네일 (public/ 또는 assets/ 경로)
    images: z.array(z.string()).optional(), // 상세 페이지 갤러리
  }),
});

// ===============================================
// platforms — 자체 운영 플랫폼
// ===============================================
const platforms = defineCollection({
  type: "content",
  schema: z.object({
    name: z.string(),
    url: z.string().url(),
    displayUrl: z.string(), // 예: "haejukke.kr" (프로토콜 제거)
    status: z.enum(["운영 중", "베타 운영", "데모 · 둘러보기 가능"]),
    category: z.string(), // 예: "매칭 플랫폼", "자동화 도구"
    tagline: z.string(), // 짧은 슬로건
    description: z.string(), // 2~3줄 설명
    features: z.array(z.string()), // 핵심 기능 3~4개
    stack: z.array(z.string()),
    order: z.number().default(0), // 표시 순서
  }),
});

// ===============================================
// reviews — 숨고 실제 거래 후기
// ===============================================
const reviews = defineCollection({
  type: "content",
  schema: z.object({
    reviewerInitial: z.string(), // "이", "최", "육" 등
    reviewerFull: z.string(), // "이**", "육**인증" 등
    verified: z.boolean().default(false), // "인증" 여부
    date: z.string(), // 원본 표기 유지: "2달 전", "6일 전"
    rating: z.number().min(0).max(5).default(5),
    category: z.enum([
      "매크로 / VBA 개발",
      "인공지능 (AI) 개발",
      "웹 / 앱 유지보수",
      "소프트웨어 개발",
      "커머스/쇼핑몰 개발",
      "챗봇 개발",
    ]),
    tags: z.array(z.string()), // 예: ["A/S를 잘해줘요", "응답이 빨라요"]
    order: z.number().default(0), // 표시 순서 (낮을수록 먼저)
    featured: z.boolean().default(false), // 특별히 강조할 리뷰
  }),
});

// 모든 컬렉션 export
export const collections = {
  works,
  platforms,
  reviews,
};

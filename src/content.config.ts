import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// ===============================================
// works — 클라이언트 외주 프로젝트
// ===============================================
const works = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/works" }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    category: z.enum([
      "웹사이트",
      "소프트웨어 개발",
      "VBA / 매크로",
      "자동화",
      "기타",
    ]),
    date: z.date(),
    featured: z.boolean().default(false),
    order: z.number().optional(),
    summary: z.string(),
    stack: z.array(z.string()),
    client: z.string().optional(),
    description: z.string().optional(),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).optional(),
    thumbnail: z.string().optional(),
    images: z.array(z.string()).optional(),
    // 신규 필드 (STEP 10.5)
    challenge: z.string().optional(),
    approach: z.string().optional(),
    impact: z.string().optional(),
    duration: z.string().optional(),
    role: z.string().optional(),
    year: z.number().optional(),
    gallery: z.array(z.string()).optional(),
    testimonial: z.object({
      quote: z.string(),
      author: z.string(),
    }).optional(),
  }),
});

// ===============================================
// platforms — 자체 운영 플랫폼
// ===============================================
const platforms = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/platforms" }),
  schema: z.object({
    name: z.string(),
    url: z.string().url().optional(),
    displayUrl: z.string(),
    status: z.enum(["운영 중", "베타 운영", "데모 · 둘러보기 가능", "개발 중", "완성"]),
    category: z.string(),
    tagline: z.string(),
    description: z.string(),
    features: z.array(z.string()),
    stack: z.array(z.string()),
    order: z.number().default(0),
    thumbnail: z.string().optional(),
  }),
});

// ===============================================
// reviews — 숨고 실제 거래 후기
// ===============================================
const reviews = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/reviews" }),
  schema: z.object({
    reviewerInitial: z.string(),
    reviewerFull: z.string(),
    verified: z.boolean().default(false),
    date: z.string(),
    rating: z.number().min(0).max(5).default(5),
    category: z.enum([
      "매크로 / VBA 개발",
      "인공지능 (AI) 개발",
      "웹 / 앱 유지보수",
      "소프트웨어 개발",
      "커머스/쇼핑몰 개발",
      "챗봇 개발",
    ]),
    tags: z.array(z.string()),
    order: z.number().default(0),
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  works,
  platforms,
  reviews,
};

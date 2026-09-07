import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// 플러그인 등록 (React 훅 포함)
gsap.registerPlugin(ScrollTrigger, useGSAP);

// 필요시 여기에 SplitText, TextPlugin 등 추가 등록

export { gsap, ScrollTrigger, useGSAP };

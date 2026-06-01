import heroBride from "@/assets/hero-bride.jpg";
import portfolioSinhala from "@/assets/portfolio-sinhala.jpg";
import portfolioEngagement from "@/assets/portfolio-engagement.jpg";
import portfolioGlam from "@/assets/portfolio-glam.jpg";
import portfolioTamil from "@/assets/portfolio-tamil.jpg";
import portfolioChristian from "@/assets/portfolio-christian.jpg";
import studioFlatlay from "@/assets/studio-flatlay.jpg";

export type Category =
  | "Tamil Bride"
  | "Sinhala Bride"
  | "Christian Bride"
  | "Engagement"
  | "Modern Glam"
  | "Traditional"
  | "Fashion Shoot";

export interface PortfolioItem {
  id: string;
  src: string;
  category: Category;
  title: string;
  span?: "tall" | "wide" | "normal";
}

export const portfolio: PortfolioItem[] = [
  { id: "p1", src: heroBride, category: "Tamil Bride", title: "Crimson Heritage", span: "tall" },
  { id: "p2", src: portfolioEngagement, category: "Engagement", title: "Blush Promise" },
  { id: "p3", src: portfolioSinhala, category: "Sinhala Bride", title: "Ivory Whisper" },
  { id: "p4", src: portfolioGlam, category: "Modern Glam", title: "Bronzed Reverie", span: "wide" },
  { id: "p5", src: portfolioTamil, category: "Tamil Bride", title: "Temple Light", span: "tall" },
  { id: "p6", src: portfolioChristian, category: "Christian Bride", title: "Lace & Light" },
  { id: "p7", src: studioFlatlay, category: "Fashion Shoot", title: "Atelier Stillness", span: "wide" },
  { id: "p8", src: portfolioEngagement, category: "Traditional", title: "Rose Petal" },
  { id: "p9", src: portfolioGlam, category: "Modern Glam", title: "Smoke & Silk" },
  { id: "p10", src: portfolioSinhala, category: "Sinhala Bride", title: "Heirloom Grace", span: "tall" },
  { id: "p11", src: portfolioChristian, category: "Christian Bride", title: "Window Light" },
  { id: "p12", src: portfolioTamil, category: "Traditional", title: "Ruby Embrace" },
];

export const categories: ("All" | Category)[] = [
  "All",
  "Tamil Bride",
  "Sinhala Bride",
  "Christian Bride",
  "Engagement",
  "Modern Glam",
  "Traditional",
  "Fashion Shoot",
];

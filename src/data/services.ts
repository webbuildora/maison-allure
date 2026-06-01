export interface Service {
  slug: string;
  title: string;
  tag: string;
  description: string;
  duration: string;
  price: string;
  includes: string[];
  image: string;
}

import heroBride from "@/assets/hero-bride.jpg";
import portfolioEngagement from "@/assets/portfolio-engagement.jpg";
import portfolioSinhala from "@/assets/portfolio-sinhala.jpg";
import portfolioGlam from "@/assets/portfolio-glam.jpg";
import portfolioChristian from "@/assets/portfolio-christian.jpg";
import portfolioTamil from "@/assets/portfolio-tamil.jpg";
import studioFlatlay from "@/assets/studio-flatlay.jpg";

export const services: Service[] = [
  {
    slug: "bridal",
    title: "Signature Bridal",
    tag: "The Atelier Experience",
    description:
      "An intimate, day-long ritual culminating in a flawless, lasting bridal transformation built around your heritage and complexion.",
    duration: "5 – 6 hours",
    price: "from €1,450",
    includes: ["Pre-bridal trial session", "HD long-wear makeup", "Hair styling & drape", "Lash application", "On-site touch-up artist"],
    image: heroBride,
  },
  {
    slug: "engagement",
    title: "Engagement Glow",
    tag: "Soft Luminous",
    description:
      "A radiant, romantic look designed for the most photographed evening of your courtship.",
    duration: "3 hours",
    price: "from €620",
    includes: ["Skin prep & priming", "Soft glam makeup", "Hair styling", "Premium lashes"],
    image: portfolioEngagement,
  },
  {
    slug: "reception",
    title: "Reception Couture",
    tag: "Editorial Statement",
    description: "A bolder, sculpted evening look — couture-inspired and built to dance through the night.",
    duration: "3 hours",
    price: "from €680",
    includes: ["Sculpted contour", "Statement eye", "Hair restyle", "Long-wear lip"],
    image: portfolioGlam,
  },
  {
    slug: "saree",
    title: "Saree Draping",
    tag: "Heritage Craft",
    description: "Tamil, Sinhalese and contemporary draping styles with pleating that holds throughout the ceremony.",
    duration: "1 hour",
    price: "from €180",
    includes: ["Style consultation", "Pinning & shaping", "Jewellery placement"],
    image: portfolioSinhala,
  },
  {
    slug: "party",
    title: "Soirée Makeup",
    tag: "Effortless Glamour",
    description: "A polished evening look for galas, parties and special occasions.",
    duration: "1.5 hours",
    price: "from €240",
    includes: ["Skin prep", "Custom look", "Lash strip"],
    image: portfolioChristian,
  },
  {
    slug: "photoshoot",
    title: "Editorial Photoshoot",
    tag: "Camera-Ready",
    description: "HD makeup engineered for stills and motion, working closely with your photographer's lighting.",
    duration: "Per shoot day",
    price: "on request",
    includes: ["Concept consultation", "Multiple looks", "On-set touch-ups"],
    image: portfolioTamil,
  },
  {
    slug: "trial",
    title: "Bridal Trial",
    tag: "Discovery Session",
    description: "A relaxed two-hour preview where we craft, photograph and refine your bridal vision together.",
    duration: "2 hours",
    price: "€220",
    includes: ["Mood-board review", "Full trial look", "Photographs", "Notes for the day"],
    image: studioFlatlay,
  },
];

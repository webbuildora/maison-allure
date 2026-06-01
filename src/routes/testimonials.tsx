import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Quote, Play } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/site/Reveal";
import portfolioTamil from "@/assets/portfolio-tamil.jpg";
import portfolioSinhala from "@/assets/portfolio-sinhala.jpg";
import portfolioChristian from "@/assets/portfolio-christian.jpg";
import portfolioEngagement from "@/assets/portfolio-engagement.jpg";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Bride Stories & Testimonials — Maison Aurélie" },
      { name: "description", content: "Real stories from Tamil, Sinhalese and European brides who chose Maison Aurélie for their day." },
      { property: "og:title", content: "Bride Stories — Maison Aurélie" },
      { property: "og:description", content: "What our brides say about their atelier experience." },
      { property: "og:url", content: "/testimonials" },
    ],
    links: [{ rel: "canonical", href: "/testimonials" }],
  }),
  component: Testimonials,
});

const reviews = [
  { name: "Anjali Rajaratnam", role: "Tamil Bride · Paris", img: portfolioTamil,
    quote: "Aurélie understood my mother's vision and my own at the same time. The makeup was the first time I saw myself as a bride and cried. It stayed perfect for 17 hours." },
  { name: "Dilini Senanayake", role: "Sinhala Bride · Brussels", img: portfolioSinhala,
    quote: "The atelier felt like a sanctuary. Every detail — the music, the tea, the careful explanation of every brush — it was an experience, not a service." },
  { name: "Sarah Klein", role: "Engagement · Amsterdam", img: portfolioEngagement,
    quote: "I wanted soft, glowing and undone. She delivered something more beautiful than I could describe. My fiancé still talks about it months later." },
  { name: "Eloise Martin", role: "Christian Bride · Brussels", img: portfolioChristian,
    quote: "I have very fair, reactive skin. Aurélie was the only artist who didn't make me look painted. She made me look like the truest version of myself." },
];

const stats = [
  { v: "850+", l: "Brides" },
  { v: "5.0", l: "Average rating" },
  { v: "98%", l: "Word-of-mouth" },
  { v: "0", l: "Compromise" },
];

function Testimonials() {
  return (
    <>
      <section className="pt-36 md:pt-44 pb-16 bg-gradient-luxe">
        <div className="mx-auto max-w-5xl text-center px-5 md:px-10">
          <Reveal>
            <SectionLabel><span className="mx-auto block">Bride Stories</span></SectionLabel>
            <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-[1]">
              Words that <em className="italic">become</em> heirlooms.
            </h1>
            <p className="mt-6 text-muted-foreground font-light text-lg">
              Each review here was written, unprompted, in the days after a wedding.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12 bg-secondary/40 border-y border-border">
        <div className="mx-auto max-w-5xl px-5 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.08} className="text-center">
              <p className="font-serif text-4xl md:text-5xl shimmer-text">{s.v}</p>
              <p className="tracking-luxe text-[10px] uppercase text-muted-foreground mt-2">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Video placeholder */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-10">
          <Reveal>
            <div className="relative aspect-video rounded-sm overflow-hidden group cursor-pointer shadow-luxe">
              <img src={portfolioTamil} alt="Bride video testimonial" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/30 transition-colors flex items-center justify-center">
                <div className="size-20 md:size-24 rounded-full bg-background/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-gold">
                  <Play className="size-8 text-foreground ml-1" fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 text-background">
                <p className="tracking-luxe text-[10px] text-champagne">VIDEO STORY</p>
                <p className="font-serif text-2xl mt-1">Anjali & Vikram · Paris</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-10 grid md:grid-cols-2 gap-6 md:gap-8">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <article className="bg-background border border-border rounded-sm overflow-hidden h-full flex flex-col md:flex-row hover-lift">
                <img src={r.img} alt={r.name} loading="lazy" className="w-full md:w-2/5 aspect-[4/5] object-cover" />
                <div className="p-8 md:p-10 flex flex-col">
                  <Quote className="size-7 text-gold mb-4" strokeWidth={1} />
                  <p className="font-serif text-lg md:text-xl text-foreground italic leading-relaxed flex-1">"{r.quote}"</p>
                  <div className="flex gap-1 mt-6 text-gold">
                    {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="size-3.5 fill-current" />)}
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="font-medium text-foreground">{r.name}</p>
                    <p className="tracking-luxe text-[10px] uppercase text-gold-deep mt-1">{r.role}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-3xl text-center px-5 md:px-10">
          <Reveal>
            <h2 className="font-serif text-4xl md:text-5xl">Your story could be the next.</h2>
            <Link to="/contact" className="mt-8 inline-flex bg-gold text-primary px-8 py-4 text-[11px] tracking-luxe uppercase hover:bg-background transition-colors">
              Begin Your Inquiry
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

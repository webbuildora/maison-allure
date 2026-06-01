import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import artistPortrait from "@/assets/artist-portrait.jpg";
import studioFlatlay from "@/assets/studio-flatlay.jpg";
import heroBride from "@/assets/hero-bride.jpg";
import { Reveal, SectionLabel } from "@/components/site/Reveal";
import { Award, GraduationCap, Heart, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the Artist — Maison Aurélie" },
      { name: "description", content: "Trained between Paris, Milan and Colombo. A decade of bridal artistry for South Asian and European brides." },
      { property: "og:title", content: "About Aurélie — Bridal Makeup Artist" },
      { property: "og:description", content: "The philosophy, training and devotion behind Maison Aurélie." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const timeline = [
  { year: "2011", title: "Beginnings in Colombo", text: "Studied under master bridal artists during summers in Sri Lanka." },
  { year: "2014", title: "Paris Couture Training", text: "Formal training at L'École des Arts du Maquillage, Paris." },
  { year: "2017", title: "Milan Editorial Years", text: "Assisted on Vogue Italia and bridal couture campaigns." },
  { year: "2019", title: "Maison Aurélie Opens", text: "Atelier doors open in Brussels — a sanctuary for the European South Asian bride." },
  { year: "2024", title: "850+ Brides", text: "Recognised by European bridal press for skin-tone mastery and longevity." },
];

const philosophy = [
  { icon: Heart, title: "Devotion", text: "Every bride receives undivided attention — one wedding per day, always." },
  { icon: Sparkles, title: "Restraint", text: "Beauty revealed, never imposed. Your features are the subject." },
  { icon: Award, title: "Couture Standards", text: "Every product, every brush, sanitised and curated to the highest standard." },
  { icon: GraduationCap, title: "Heritage", text: "Tamil, Sinhalese and South Asian artistry rooted in cultural reverence." },
];

function About() {
  return (
    <>
      <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 md:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <Reveal>
            <SectionLabel>The Artist</SectionLabel>
            <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-[1]">
              A quiet devotion to <em className="italic text-gold-deep">timeless beauty</em>.
            </h1>
            <p className="mt-8 text-muted-foreground font-light leading-relaxed text-lg">
              Maison Aurélie was born of a simple belief: a bride should never feel altered by her makeup —
              only revealed by it. For over a decade, Aurélie has built a private practice for South Asian and
              European brides who want the warmth of heritage paired with the precision of European couture.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="relative">
              <motion.img
                src={artistPortrait}
                alt="Aurélie, founder and lead artist"
                width={1024}
                height={1280}
                className="w-full aspect-[4/5] object-cover rounded-sm shadow-luxe"
                initial={{ scale: 1.08 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6 }}
              />
              <div className="absolute -left-4 md:-left-10 -bottom-8 glass p-5 rounded-sm max-w-[200px]">
                <p className="font-serif text-2xl text-foreground">12+</p>
                <p className="tracking-luxe text-[9px] uppercase text-gold-deep mt-1">Years of artistry</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-24 md:py-32 bg-secondary/50">
        <div className="mx-auto max-w-5xl px-5 md:px-10">
          <Reveal className="text-center mb-16">
            <SectionLabel><span className="block mx-auto">Journey</span></SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl">A life shaped by brides.</h2>
          </Reveal>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gold/40 md:-translate-x-1/2" />
            <div className="space-y-12 md:space-y-16">
              {timeline.map((item, i) => (
                <Reveal key={item.year} delay={i * 0.08}>
                  <div className={`relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"}`}>
                    <div className="absolute left-4 md:left-1/2 size-3 rounded-full bg-gold -translate-x-1/2 mt-2 ring-4 ring-secondary" />
                    <div className={i % 2 === 0 ? "md:text-right md:pr-8" : "md:pl-8"}>
                      <p className="tracking-luxe text-[10px] text-gold-deep uppercase mb-2">{item.year}</p>
                      <h3 className="font-serif text-2xl text-foreground">{item.title}</h3>
                      <p className="mt-2 text-muted-foreground font-light">{item.text}</p>
                    </div>
                    <div />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <img src={studioFlatlay} alt="The Maison Aurélie atelier" loading="lazy" className="w-full aspect-square object-cover rounded-sm shadow-luxe" />
          </Reveal>
          <Reveal delay={0.15}>
            <SectionLabel>Philosophy</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground leading-[1.05]">Four quiet principles, held without compromise.</h2>
            <div className="mt-10 grid sm:grid-cols-2 gap-8">
              {philosophy.map((p) => (
                <div key={p.title}>
                  <p.icon className="size-6 text-gold-deep mb-4" strokeWidth={1.2} />
                  <h3 className="font-serif text-xl text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground font-light leading-relaxed">{p.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* QUOTE */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <img src={heroBride} alt="" aria-hidden loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/70" />
        <div className="relative mx-auto max-w-3xl text-center px-5 md:px-10 text-background">
          <Reveal>
            <p className="font-serif italic text-3xl md:text-5xl leading-tight">
              "I do not paint a face. I listen to a woman and let her become more of herself."
            </p>
            <p className="tracking-luxe text-[10px] text-champagne mt-8">— AURÉLIE, FOUNDER</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}

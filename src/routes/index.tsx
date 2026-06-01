import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Heart, Award, Star } from "lucide-react";
import heroBride from "@/assets/hero-bride.jpg";
import artistPortrait from "@/assets/artist-portrait.jpg";
import studioFlatlay from "@/assets/studio-flatlay.jpg";
import { Reveal, SectionLabel } from "@/components/site/Reveal";
import { services } from "@/data/services";
import { portfolio } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Aurélie — Luxury Bridal Makeup Studio | Europe" },
      { name: "description", content: "European luxury bridal makeup studio specialising in Tamil, Sinhalese, South Asian and contemporary brides. Book your timeless transformation." },
      { property: "og:title", content: "Maison Aurélie — Luxury Bridal Makeup Studio" },
      { property: "og:description", content: "Where beauty meets elegance. Premium bridal artistry across Europe." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const stats = [
  { value: "12+", label: "Years of artistry" },
  { value: "850+", label: "Brides transformed" },
  { value: "5★", label: "Average rating" },
  { value: "EU", label: "On-location service" },
];

const why = [
  { icon: Sparkles, title: "Couture Products", text: "Only luxury, dermatologist-approved formulations from Dior, Chanel, Charlotte Tilbury and Westman Atelier." },
  { icon: Heart, title: "Heritage Expertise", text: "Tamil, Sinhalese and South Asian skin-tone mastery — built over a decade of bridal ateliers." },
  { icon: Award, title: "Long-Wear Finish", text: "HD techniques engineered to last 14+ hours through ceremony, tears and photography." },
  { icon: Star, title: "Private Atelier", text: "An intimate, hygienic studio in Brussels — or we travel to your suite anywhere in Europe." },
];

const testimonials = [
  { name: "Anjali R.", role: "Tamil Bride · Paris", quote: "She didn't just do my makeup — she designed the most cherished memory of my life. Every detail felt sacred." },
  { name: "Dilini S.", role: "Sinhala Bride · Brussels", quote: "I have never felt so myself, and so radiant, at the same time. The studio feels like a sanctuary." },
  { name: "Sarah K.", role: "Engagement · Amsterdam", quote: "Soft, glowing, modern — and it lasted from morning until 3am. Pure couture craft." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <motion.img
          src={heroBride}
          alt="Luxury bridal makeup artistry"
          width={1080}
          height={1920}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: [0.2, 0.8, 0.2, 1] }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/30 via-foreground/10 to-foreground/70" />

        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background/60 to-transparent" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10 pb-20 md:pb-32 pt-32 w-full">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="tracking-luxe text-[10px] uppercase text-champagne mb-6"
          >
            EST. EUROPE · 2013
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1.2 }}
            className="font-serif text-5xl sm:text-6xl md:text-8xl text-background leading-[0.95] max-w-4xl"
          >
            Where beauty <em className="italic text-champagne">meets</em><br />
            timeless elegance.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 1 }}
            className="mt-8 max-w-xl text-background/85 text-base md:text-lg font-light leading-relaxed"
          >
            A European luxury bridal atelier devoted to Tamil, Sinhalese and South Asian brides who refuse to look like anyone else on their day.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-3 bg-background text-foreground px-8 py-4 text-[11px] tracking-luxe uppercase hover:bg-gold transition-colors"
            >
              Book Consultation
              <ArrowRight className="size-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-3 border border-background/40 text-background px-8 py-4 text-[11px] tracking-luxe uppercase hover:bg-background/10 transition-colors"
            >
              View Portfolio
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
        >
          <div className="flex flex-col items-center gap-2 text-background/70">
            <span className="tracking-luxe text-[9px]">SCROLL</span>
            <div className="w-px h-12 bg-background/40 animate-pulse" />
          </div>
        </motion.div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-secondary/60 border-y border-border">
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="text-center md:text-left">
              <p className="font-serif text-4xl md:text-5xl text-foreground shimmer-text">{s.value}</p>
              <p className="tracking-luxe text-[10px] uppercase text-muted-foreground mt-2">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-5 md:px-10 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <div className="relative">
              <img
                src={artistPortrait}
                alt="The artist behind Maison Aurélie"
                loading="lazy"
                width={1024}
                height={1280}
                className="w-full aspect-[4/5] object-cover rounded-sm shadow-luxe"
              />
              <div className="absolute -bottom-8 -right-4 md:-right-12 glass rounded-sm p-6 max-w-[220px] shadow-soft">
                <p className="font-serif italic text-foreground/90 text-lg leading-snug">
                  "Every bride deserves her own masterpiece."
                </p>
                <p className="tracking-luxe text-[9px] text-gold-deep mt-3">— AURÉLIE</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <SectionLabel>The Artist</SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.05]">
              A decade of devotion to the South Asian bride in Europe.
            </h2>
            <p className="mt-8 text-muted-foreground font-light leading-relaxed">
              Trained between Paris, Milan and Colombo, Aurélie has built her reputation as the trusted hand
              for brides who want the warmth of heritage with the precision of European couture.
            </p>
            <p className="mt-4 text-muted-foreground font-light leading-relaxed">
              Her atelier in Brussels welcomes brides from Tamil, Sinhalese, Indian, Pakistani and European
              backgrounds — each look custom-crafted to honour skin, story and silhouette.
            </p>
            <Link to="/about" className="mt-10 inline-flex items-center gap-3 tracking-luxe text-[11px] uppercase text-gold-deep border-b border-gold pb-1 hover:gap-5 transition-all">
              Read Her Story <ArrowRight className="size-3.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 md:py-32 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <SectionLabel>
              <span className="block mx-auto">Services</span>
            </SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">An atelier of bespoke rituals</h2>
            <p className="mt-5 text-muted-foreground font-light">
              Seven signature experiences, each calibrated to the rhythm of your celebration.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {services.slice(0, 6).map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.08}>
                <Link to="/services" className="group block hover-lift bg-background rounded-sm overflow-hidden shadow-soft h-full">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img src={s.image} alt={s.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
                    <p className="absolute top-5 left-5 tracking-luxe text-[9px] text-background uppercase">{s.tag}</p>
                  </div>
                  <div className="p-7">
                    <h3 className="font-serif text-2xl text-foreground">{s.title}</h3>
                    <p className="mt-3 text-sm text-muted-foreground font-light line-clamp-2">{s.description}</p>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-gold-deep text-sm font-medium">{s.price}</span>
                      <ArrowRight className="size-4 text-gold-deep group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link to="/services" className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-[11px] tracking-luxe uppercase hover:bg-gold-deep transition-colors">
              All Services <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <Reveal>
              <SectionLabel>Portfolio</SectionLabel>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground max-w-xl">Brides who became their truest selves.</h2>
            </Reveal>
            <Reveal delay={0.2}>
              <Link to="/portfolio" className="tracking-luxe text-[11px] uppercase text-gold-deep border-b border-gold pb-1 inline-flex items-center gap-2 hover:gap-4 transition-all">
                View Full Gallery <ArrowRight className="size-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
            {portfolio.slice(0, 8).map((p, i) => (
              <Reveal key={p.id} delay={i * 0.05} className={i === 0 ? "col-span-2 row-span-2" : ""}>
                <div className="group relative overflow-hidden rounded-sm aspect-[4/5] h-full">
                  <img src={p.src} alt={p.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-[1600ms] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-700" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="tracking-luxe text-[9px] text-champagne uppercase">{p.category}</p>
                    <p className="font-serif text-background text-lg md:text-xl mt-1">{p.title}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-24 md:py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <img src={studioFlatlay} alt="" aria-hidden loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-10" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-10">
          <Reveal className="max-w-2xl mb-16">
            <div className="flex items-center gap-4 mb-4">
              <span className="block h-px w-10 bg-gold" />
              <span className="tracking-luxe text-[10px] uppercase text-gold">Why Maison Aurélie</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">A philosophy of restraint, warmth and longevity.</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-primary-foreground/10">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.1}>
                <div className="bg-primary p-8 h-full">
                  <w.icon className="size-7 text-gold mb-6" strokeWidth={1.2} />
                  <h3 className="font-serif text-2xl mb-3">{w.title}</h3>
                  <p className="text-primary-foreground/70 text-sm font-light leading-relaxed">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32 bg-blush/30">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center gap-4 mb-4 justify-center">
              <span className="block h-px w-10 bg-gold" />
              <span className="tracking-luxe text-[10px] uppercase text-gold-deep">Brides</span>
              <span className="block h-px w-10 bg-gold" />
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">Words from the women we've adorned.</h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.12}>
                <div className="bg-background p-10 rounded-sm shadow-soft h-full flex flex-col">
                  <div className="flex gap-1 mb-6 text-gold">
                    {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="size-3.5 fill-current" />)}
                  </div>
                  <p className="font-serif text-xl md:text-2xl text-foreground italic leading-relaxed flex-1">"{t.quote}"</p>
                  <div className="mt-8 pt-6 border-t border-border">
                    <p className="font-medium text-foreground">{t.name}</p>
                    <p className="tracking-luxe text-[10px] text-gold-deep uppercase mt-1">{t.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 md:py-36 overflow-hidden">
        <img src={heroBride} alt="" aria-hidden loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/65" />
        <div className="relative mx-auto max-w-3xl px-5 md:px-10 text-center text-background">
          <Reveal>
            <p className="tracking-luxe text-[10px] text-champagne uppercase">YOUR DAY · YOUR LEGACY</p>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-[1.05]">
              Ready for your <em className="italic">dream</em> bridal look?
            </h2>
            <p className="mt-6 text-background/80 font-light max-w-xl mx-auto">
              Spaces are intentionally limited. Reach out and we'll begin designing your day, together.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="bg-background text-foreground px-8 py-4 text-[11px] tracking-luxe uppercase hover:bg-gold transition-colors">
                Book Appointment
              </Link>
              <a href="https://wa.me/32470000000" target="_blank" rel="noopener noreferrer" className="border border-background/50 text-background px-8 py-4 text-[11px] tracking-luxe uppercase hover:bg-background/10 transition-colors">
                WhatsApp Inquiry
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

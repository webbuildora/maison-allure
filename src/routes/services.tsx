import { createFileRoute, Link } from "@tanstack/react-router";
import { services } from "@/data/services";
import { Reveal, SectionLabel } from "@/components/site/Reveal";
import { ArrowRight, Check } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Packages — Maison Aurélie" },
      { name: "description", content: "Signature bridal, engagement, reception, saree draping and editorial makeup packages from Maison Aurélie." },
      { property: "og:title", content: "Services — Maison Aurélie" },
      { property: "og:description", content: "Seven signature experiences for the modern luxury bride." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <section className="pt-36 md:pt-44 pb-16 bg-gradient-luxe">
        <div className="mx-auto max-w-5xl px-5 md:px-10 text-center">
          <Reveal>
            <SectionLabel><span className="block mx-auto">Services</span></SectionLabel>
            <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-[1]">
              A curated <em className="italic">menu</em> of bridal rituals.
            </h1>
            <p className="mt-6 text-muted-foreground font-light text-lg max-w-2xl mx-auto">
              From the intimate bridal trial to the full Signature Bridal day, every package is built around your skin, story and silhouette.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10 space-y-20 md:space-y-28">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <div className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative group overflow-hidden rounded-sm">
                  <img src={s.image} alt={s.title} loading="lazy" className="w-full aspect-[4/5] object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                  <p className="absolute top-6 left-6 tracking-luxe text-[10px] uppercase text-background bg-foreground/40 backdrop-blur-sm px-3 py-1.5">{s.tag}</p>
                </div>
                <div>
                  <p className="tracking-luxe text-[10px] uppercase text-gold-deep mb-3">0{i + 1} · Service</p>
                  <h2 className="font-serif text-4xl md:text-5xl text-foreground">{s.title}</h2>
                  <p className="mt-5 text-muted-foreground font-light leading-relaxed text-lg">{s.description}</p>

                  <div className="mt-8 grid grid-cols-2 gap-6 pb-8 border-b border-border">
                    <div>
                      <p className="tracking-luxe text-[9px] uppercase text-muted-foreground">Duration</p>
                      <p className="font-serif text-2xl text-foreground mt-1">{s.duration}</p>
                    </div>
                    <div>
                      <p className="tracking-luxe text-[9px] uppercase text-muted-foreground">Investment</p>
                      <p className="font-serif text-2xl text-gold-deep mt-1">{s.price}</p>
                    </div>
                  </div>

                  <ul className="mt-8 space-y-3">
                    {s.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-3 text-sm text-foreground/80 font-light">
                        <Check className="size-4 text-gold-deep mt-0.5 shrink-0" />
                        {inc}
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact" className="mt-10 inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-3.5 text-[11px] tracking-luxe uppercase hover:bg-gold-deep transition-colors">
                    Enquire <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-20 bg-blush/30">
        <div className="mx-auto max-w-3xl text-center px-5 md:px-10">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-5xl text-foreground">Travelling for your wedding?</h2>
            <p className="mt-5 text-muted-foreground font-light">
              We travel across Belgium, France, the Netherlands, Germany and Switzerland — and beyond on request.
            </p>
            <Link to="/contact" className="mt-8 inline-flex bg-primary text-primary-foreground px-8 py-4 text-[11px] tracking-luxe uppercase">
              Request a Custom Quote
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { portfolio, categories, type PortfolioItem } from "@/data/portfolio";
import { Reveal, SectionLabel } from "@/components/site/Reveal";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio & Bridal Gallery — Maison Aurélie" },
      { name: "description", content: "An editorial gallery of Tamil, Sinhalese, Christian and contemporary brides transformed at Maison Aurélie." },
      { property: "og:title", content: "Portfolio — Maison Aurélie" },
      { property: "og:description", content: "Tamil, Sinhalese and European bridal artistry." },
      { property: "og:url", content: "/portfolio" },
    ],
    links: [{ rel: "canonical", href: "/portfolio" }],
  }),
  component: Portfolio,
});

function Portfolio() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [open, setOpen] = useState<PortfolioItem | null>(null);

  const items = useMemo(
    () => (active === "All" ? portfolio : portfolio.filter((p) => p.category === active)),
    [active]
  );

  return (
    <>
      <section className="pt-36 md:pt-44 pb-12">
        <div className="mx-auto max-w-7xl px-5 md:px-10 text-center">
          <Reveal>
            <SectionLabel><span className="block mx-auto">Portfolio</span></SectionLabel>
            <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-[1]">
              A gallery of <em className="italic">becoming</em>.
            </h1>
            <p className="mt-5 text-muted-foreground font-light max-w-xl mx-auto">
              Each frame is a private chapter — captured in the atelier or on a bride's most cherished day.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FILTERS */}
      <div className="sticky top-[68px] z-30 glass border-y border-border">
        <div className="mx-auto max-w-7xl px-5 md:px-10 py-4 flex gap-2 md:gap-3 overflow-x-auto scrollbar-none">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`whitespace-nowrap tracking-luxe text-[10px] uppercase px-4 py-2 rounded-full border transition-all ${
                active === c
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-foreground/70 hover:border-gold hover:text-gold-deep"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* MASONRY */}
      <section className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <motion.div layout className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-5 space-y-3 md:space-y-5">
            <AnimatePresence mode="popLayout">
              {items.map((p, i) => (
                <motion.button
                  layout
                  key={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, delay: (i % 8) * 0.04 }}
                  onClick={() => setOpen(p)}
                  className="group relative block w-full break-inside-avoid overflow-hidden rounded-sm cursor-zoom-in"
                >
                  <img
                    src={p.src}
                    alt={p.title}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110 ${
                      p.span === "tall" ? "aspect-[3/4]" : p.span === "wide" ? "aspect-[4/3]" : "aspect-[4/5]"
                    }`}
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-700" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="tracking-luxe text-[9px] text-champagne uppercase">{p.category}</p>
                    <p className="font-serif text-background text-lg mt-1">{p.title}</p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] bg-foreground/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          >
            <button onClick={() => setOpen(null)} className="absolute top-5 right-5 text-background p-2" aria-label="Close">
              <X className="size-7" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full"
            >
              <img src={open.src} alt={open.title} className="w-full max-h-[80vh] object-contain rounded-sm" />
              <div className="text-center mt-6 text-background">
                <p className="tracking-luxe text-[10px] text-champagne uppercase">{open.category}</p>
                <p className="font-serif italic text-2xl mt-2">{open.title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

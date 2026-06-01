import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, ChevronDown, Send } from "lucide-react";
import { Reveal, SectionLabel } from "@/components/site/Reveal";
import { services } from "@/data/services";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book Your Consultation — Maison Aurélie" },
      { name: "description", content: "Begin your bridal inquiry with Maison Aurélie. European luxury bridal makeup atelier — Brussels & on-location." },
      { property: "og:title", content: "Book — Maison Aurélie" },
      { property: "og:description", content: "Reserve your bridal consultation with Aurélie." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const faqs = [
  { q: "How far in advance should I book?", a: "Bridal dates fill 8–12 months ahead. Engagement and party makeup may be booked 2–6 weeks in advance, subject to availability." },
  { q: "Do you travel outside Belgium?", a: "Yes — we regularly serve brides in Paris, Amsterdam, Frankfurt, Geneva, London and beyond. Travel quotes are tailored per destination." },
  { q: "Is a trial included?", a: "A trial is included in the Signature Bridal package and warmly recommended for all other bridal services." },
  { q: "What about Tamil & Sinhalese traditional looks?", a: "These are core specialities of the house. We collaborate with you and your family to honour tradition with a contemporary, luminous finish." },
  { q: "What products do you use?", a: "Dior, Chanel, Charlotte Tilbury, Westman Atelier, Pat McGrath, Hourglass, and a curated set of long-wear professional products." },
];

function Contact() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [sent, setSent] = useState(false);

  // Frontend-only inquiry handler — wire to API later
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    e.currentTarget.reset();
  };

  return (
    <>
      <section className="pt-36 md:pt-44 pb-12 bg-gradient-luxe">
        <div className="mx-auto max-w-5xl text-center px-5 md:px-10">
          <Reveal>
            <SectionLabel><span className="mx-auto block">Book</span></SectionLabel>
            <h1 className="font-serif text-5xl md:text-7xl text-foreground leading-[1]">
              Begin your <em className="italic">inquiry</em>.
            </h1>
            <p className="mt-6 text-muted-foreground font-light text-lg">
              Tell us a little about your day. Aurélie personally responds within 24 hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-10 grid lg:grid-cols-5 gap-12">
          {/* FORM */}
          <Reveal className="lg:col-span-3">
            <form onSubmit={onSubmit} className="bg-background border border-border p-7 md:p-12 rounded-sm shadow-soft">
              <h2 className="font-serif text-3xl text-foreground">Bridal Inquiry</h2>
              <p className="text-sm text-muted-foreground mt-1 font-light">All fields marked * are required.</p>

              <div className="mt-8 grid sm:grid-cols-2 gap-5">
                <Field label="Full name *" name="name" required />
                <Field label="Phone *" name="phone" type="tel" required />
                <Field label="Email *" name="email" type="email" required className="sm:col-span-2" />

                <div>
                  <Label>Event type *</Label>
                  <select required name="eventType" className="w-full bg-transparent border-b border-border focus:border-gold py-3 text-foreground outline-none transition-colors">
                    <option value="">Select…</option>
                    {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
                    <option value="other">Other</option>
                  </select>
                </div>
                <Field label="Event date" name="date" type="date" />
                <Field label="Location / city" name="location" className="sm:col-span-2" />

                <div className="sm:col-span-2">
                  <Label>Tell us about your day</Label>
                  <textarea name="message" rows={5} className="w-full bg-transparent border-b border-border focus:border-gold py-3 text-foreground outline-none transition-colors resize-none" placeholder="Heritage, mood, number of looks, any specific dreams…" />
                </div>
              </div>

              <button type="submit" className="mt-10 inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 text-[11px] tracking-luxe uppercase hover:bg-gold-deep transition-colors">
                Send Inquiry <Send className="size-3.5" />
              </button>

              <AnimatePresence>
                {sent && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 text-sm text-gold-deep font-light"
                  >
                    Thank you. Your inquiry has been received — Aurélie will be in touch shortly.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          {/* SIDEBAR */}
          <Reveal delay={0.15} className="lg:col-span-2 space-y-4">
            <div className="bg-primary text-primary-foreground p-8 rounded-sm">
              <h3 className="font-serif text-2xl">The Atelier</h3>
              <ul className="mt-6 space-y-4 text-sm font-light">
                <li className="flex gap-3"><MapPin className="size-4 text-gold mt-0.5 shrink-0" />Rue de la Beauté 12<br/>1000 Brussels, Belgium</li>
                <li className="flex gap-3"><Phone className="size-4 text-gold mt-0.5 shrink-0" />+32 470 00 00 00</li>
                <li className="flex gap-3"><Mail className="size-4 text-gold mt-0.5 shrink-0" />hello@maisonaurelie.eu</li>
                <li className="flex gap-3"><Clock className="size-4 text-gold mt-0.5 shrink-0" />Tue – Sat · 9:00 – 19:00<br/>By appointment only</li>
              </ul>

              <a href="https://wa.me/32470000000" target="_blank" rel="noopener noreferrer" className="mt-8 flex items-center justify-center gap-3 bg-gold text-primary px-6 py-3.5 text-[11px] tracking-luxe uppercase hover:bg-background transition-colors">
                <MessageCircle className="size-4" /> WhatsApp Aurélie
              </a>
            </div>

            <div className="aspect-[4/3] bg-secondary rounded-sm relative overflow-hidden border border-border">
              <iframe
                title="Atelier location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=4.34%2C50.83%2C4.37%2C50.86&layer=mapnik"
                className="absolute inset-0 w-full h-full grayscale-[0.4] opacity-90"
                loading="lazy"
              />
              <div className="absolute bottom-3 right-3 glass px-3 py-1.5 rounded-sm">
                <p className="tracking-luxe text-[9px] uppercase text-foreground">Brussels Atelier</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-secondary/50">
        <div className="mx-auto max-w-3xl px-5 md:px-10">
          <Reveal className="text-center mb-12">
            <SectionLabel><span className="mx-auto block">Questions</span></SectionLabel>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">Frequently asked.</h2>
          </Reveal>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className="bg-background border border-border rounded-sm overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-6 p-6 text-left"
                  >
                    <span className="font-serif text-lg md:text-xl text-foreground">{f.q}</span>
                    <ChevronDown className={`size-5 text-gold-deep shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-muted-foreground font-light leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block tracking-luxe text-[9px] uppercase text-muted-foreground mb-2">{children}</label>;
}

function Field({
  label, name, type = "text", required, className = "",
}: { label: string; name: string; type?: string; required?: boolean; className?: string }) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full bg-transparent border-b border-border focus:border-gold py-3 text-foreground outline-none transition-colors"
      />
    </div>
  );
}

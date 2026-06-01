import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, Phone, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-24">
      <div className="mx-auto max-w-7xl px-5 md:px-10 py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-serif italic text-3xl">Aurélie</p>
            <p className="tracking-luxe text-[10px] text-gold mt-2">MAISON · EUROPE</p>
            <p className="text-sm text-primary-foreground/70 mt-6 leading-relaxed font-light">
              A luxury bridal atelier where Tamil, Sinhalese and European brides discover their most timeless self.
            </p>
          </div>

          <div>
            <p className="tracking-luxe text-[10px] text-gold uppercase mb-5">Explore</p>
            <ul className="space-y-3 text-sm font-light">
              {[["/", "Home"], ["/about", "The Artist"], ["/services", "Services"], ["/portfolio", "Portfolio"], ["/testimonials", "Brides"], ["/contact", "Contact"]].map(([to, label]) => (
                <li key={to}><Link to={to as string} className="hover:text-gold transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="tracking-luxe text-[10px] text-gold uppercase mb-5">Atelier</p>
            <ul className="space-y-3 text-sm font-light text-primary-foreground/80">
              <li className="flex gap-3"><MapPin className="size-4 mt-0.5 shrink-0 text-gold" /> Rue de la Beauté 12<br/>1000 Brussels, Belgium</li>
              <li className="flex gap-3"><Phone className="size-4 mt-0.5 shrink-0 text-gold" /> +32 470 00 00 00</li>
              <li className="flex gap-3"><Mail className="size-4 mt-0.5 shrink-0 text-gold" /> hello@maisonaurelie.eu</li>
              <li className="flex gap-3"><Clock className="size-4 mt-0.5 shrink-0 text-gold" /> Tue – Sat · 9:00 – 19:00<br/>By appointment</li>
            </ul>
          </div>

          <div>
            <p className="tracking-luxe text-[10px] text-gold uppercase mb-5">Follow</p>
            <a href="#" className="inline-flex items-center gap-2 text-sm hover:text-gold transition-colors">
              <Instagram className="size-4" /> @maison.aurelie
            </a>
            <p className="text-xs text-primary-foreground/60 mt-6 font-light leading-relaxed">
              Serving brides across Belgium, France, Netherlands, Germany and Switzerland.
            </p>
          </div>
        </div>

        <div className="gold-line my-12 opacity-30" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/50 font-light">
          <p>© {new Date().getFullYear()} Maison Aurélie. All rights reserved.</p>
          <p className="tracking-luxe">CRAFTED WITH DEVOTION</p>
        </div>
      </div>
    </footer>
  );
}

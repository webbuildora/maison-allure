import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/testimonials", label: "Brides" },
  { to: "/contact", label: "Book" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "glass shadow-soft" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-10 py-4 md:py-5">
          <Link to="/" className="flex flex-col leading-none">
            <span className="font-serif text-2xl md:text-[26px] text-foreground italic">Aurélie</span>
            <span className="tracking-luxe text-[9px] text-gold-deep mt-1">MAISON · EU</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-9">
            {links.slice(0, -1).map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="tracking-luxe text-[11px] uppercase text-foreground/80 hover:text-gold-deep transition-colors relative group"
                  activeProps={{ className: "text-gold-deep" }}
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-500 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="rounded-sm bg-primary px-6 py-3 text-[11px] tracking-luxe uppercase text-primary-foreground hover:bg-gold-deep transition-colors"
            >
              Book Consultation
            </Link>
          </div>

          <button
            className="lg:hidden text-foreground p-2"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-6" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div className="absolute inset-0 bg-foreground/40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-background p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <span className="font-serif italic text-2xl">Aurélie</span>
                <button onClick={() => setOpen(false)} aria-label="Close menu"><X className="size-6" /></button>
              </div>
              <ul className="flex flex-col gap-1">
                {links.map((l, i) => (
                  <motion.li
                    key={l.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="block py-4 font-serif text-3xl text-foreground border-b border-border/50"
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="block text-center w-full rounded-sm bg-primary px-6 py-4 text-xs tracking-luxe uppercase text-primary-foreground"
                >
                  Book Consultation
                </Link>
                <p className="text-center text-[10px] tracking-luxe text-muted-foreground mt-6">
                  MAISON AURÉLIE · EUROPE
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

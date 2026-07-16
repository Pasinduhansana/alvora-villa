"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, villa } from "@/data/villaData";
import { useCurrency } from "@/context/CurrencyContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 delay-100 ${
        scrolled ? "py-3 md:py-4" : "bg-transparent py-7"
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 delay-100 flex items-center justify-between ${
          scrolled
            ? "max-w-5xl bg-charcoal-950/90 backdrop-blur-md shadow-2xl rounded-full px-6 md:px-10 py-2 md:py-3"
            : "max-w-[1600px] px-6 md:px-12"
        }`}
      >
        <a
          href="#hero"
          className="font-serif italic text-xl md:text-2xl tracking-wide text-sand-100"
        >
          {villa.name}
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[11px] tracking-widest2 uppercase text-sand-300/80 hover:text-ember-500 transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center border border-sand-400/25 rounded-full overflow-hidden text-[11px] tracking-widest2">
            {["USD", "LKR"].map((c) => (
              <button
                key={c}
                onClick={() => setCurrency(c)}
                className={`px-3.5 py-1.5 uppercase transition-all duration-300 ${
                  currency === c
                    ? "bg-sand-100 text-charcoal-950"
                    : "text-sand-300/70 hover:text-sand-100"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden md:inline-block text-[11px] tracking-widest2 uppercase border border-sand-400/30 px-5 py-2.5 rounded-full text-sand-100 hover:bg-sand-100 hover:text-charcoal-950 transition-all duration-300"
          >
            Reserve
          </a>

          <button
            onClick={() => setOpen(true)}
            className="lg:hidden text-sand-100"
            aria-label="Open menu"
          >
            <Menu size={26} strokeWidth={1.2} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal-950 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-7">
              <span className="font-serif italic text-xl text-sand-100">
                {villa.name}
              </span>
              <button onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={26} className="text-sand-100" strokeWidth={1.2} />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center px-8 gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="font-serif text-4xl italic text-sand-100/90"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex items-center gap-3 mt-8">
                {["USD", "LKR"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={`px-4 py-2 text-xs tracking-widest2 uppercase rounded-full border border-sand-400/30 ${
                      currency === c
                        ? "bg-sand-100 text-charcoal-950"
                        : "text-sand-300"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

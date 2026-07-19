"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, villa } from "@/data/villaData";
import { useCurrency } from "@/context/CurrencyContext";

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export default function Navbar() {
  const [rawProgress, setRawProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const rafRef = useRef(null);
  const { currency, setCurrency } = useCurrency();

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        const p = Math.min(Math.max((window.scrollY - 0) / 300, 0), 1);
        setRawProgress(p);
        rafRef.current = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const progress = easeOutCubic(rawProgress);

  const ip = (a, b) => lerp(a, b, progress);

  const maxW = ip(1920, 1024);
  const headerPy = ip(0, 22);
  const bgOpacity = progress * 0.92;
  const blurPx = progress * 16;
  const borderRadius = ip(0, 48);
  const shadowAlpha = progress * 0.2;

  const textDelay = Math.max(0, Math.min(1, (progress - 0.55) / 0.45));
  const navShift = ip(0, 60);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ paddingTop: headerPy, paddingBottom: headerPy }}
    >
      <div
        className="mx-auto flex items-center justify-between px-6 md:px-10 relative"
        style={{
          maxWidth: maxW,
          backgroundColor: `rgba(10,10,10,${bgOpacity})`,
          backdropFilter: `blur(${blurPx}px)`,
          WebkitBackdropFilter: `blur(${blurPx}px)`,
          borderRadius,
          boxShadow: `0 4px 30px rgba(0,0,0,${shadowAlpha})`,
          paddingTop: ip(30, 10),
          paddingBottom: ip(0, 10),
          paddingLeft: ip(24, 32),
          paddingRight: ip(24, 32),
        }}
      >
        <a
          href="#hero"
          className="relative font-serif italic text-xl md:text-2xl tracking-wide text-sand-100 whitespace-nowrap"
        >
          <span
            className="block"
            style={{
              opacity: 1 - textDelay,
              transform: `scaleX(${1 - textDelay * 0.35}) translateX(${-textDelay * 6}px)`,
              transformOrigin: "right center",
              transition: "opacity 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.5s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            {villa.name}
          </span>
          <span
            className="absolute inset-0 flex items-center"
            style={{
              opacity: textDelay,
              transform: `scaleX(${0.65 + textDelay * 0.35}) translateX(${(1 - textDelay) * 6}px)`,
              transformOrigin: "left center",
              transition: "opacity 0.5s cubic-bezier(0.22,1,0.36,1), transform 0.5s cubic-bezier(0.22,1,0.36,1)",
            }}
          >
            AV
          </span>
        </a>

        <nav
          className="hidden lg:flex items-center gap-10 absolute top-1/2"
          style={{
            left: '50%',
            transform: `translate(calc(-50% - ${navShift}px), -50%)`,
          }}
        >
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

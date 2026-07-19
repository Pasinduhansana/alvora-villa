"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, X, Check } from "lucide-react";
import { packages } from "@/data/villaData";
import { useCurrency } from "@/context/CurrencyContext";

gsap.registerPlugin(ScrollTrigger);

function PackageCard({ pkg, index, onOpen }) {
  const { format } = useCurrency();
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 88%",
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <motion.div
      ref={cardRef}
      layoutId={`card-${pkg.id}`}
      onClick={() => onOpen(pkg)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4 }}
      className="group cursor-pointer relative overflow-hidden border border-sand-400/12 hover:border-sand-400/30 transition-colors duration-500"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <motion.img
          layoutId={`img-${pkg.id}`}
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.4s] ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/10 to-transparent" />

        <div
          className="absolute inset-0 transition-opacity duration-700 ease-out"
          style={{ opacity: hovered ? 1 : 0 }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/85 to-charcoal-950/60" />
          <div className="absolute inset-0 backdrop-blur-[2px]" />
        </div>

        <span className="absolute top-5 left-5 text-[10px] tracking-widest2 uppercase text-sand-300/80 border border-sand-100/25 px-3 py-1.5 rounded-full backdrop-blur-sm z-10">
          {pkg.code}
        </span>

        <div
          className="absolute top-5 right-5 z-10 transition-all duration-500 ease-out"
          style={{ opacity: hovered ? 0 : 1 }}
        >
          <span className="w-9 h-9 rounded-full bg-sand-100/10 backdrop-blur-md flex items-center justify-center border border-sand-100/25">
            <Plus size={16} strokeWidth={1.4} className="text-sand-100" />
          </span>
        </div>

        <div
          className="absolute inset-0 flex flex-col justify-end p-6 z-10 transition-all duration-700 ease-out"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0)" : "translateY(12px)" }}
        >
          <p className="text-[11px] tracking-widest2 uppercase text-sand-400/70 mb-2">
            {pkg.duration}
          </p>
          <h3 className="font-serif italic text-2xl md:text-[28px] text-sand-100 leading-tight mb-3">
            {pkg.name}
          </h3>
          <p className="text-sand-300/85 font-light text-sm leading-relaxed mb-4 line-clamp-3">
            {pkg.summary}
          </p>
          <ul className="space-y-1.5 mb-5">
            {pkg.includes.slice(0, 3).map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-sand-300/70">
                <Check size={12} className="text-ember-500 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <span className="text-[10px] tracking-widest2 uppercase border border-sand-100/25 px-4 py-2 rounded-full text-sand-100 inline-block w-fit backdrop-blur-sm hover:bg-sand-100 hover:text-charcoal-950 transition-colors duration-300">
            View Details
          </span>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 p-6 transition-all duration-500 ease-out"
          style={{ opacity: hovered ? 0 : 1, transform: hovered ? "translateY(10px)" : "translateY(0)" }}
        >
          <p className="text-[11px] tracking-widest2 uppercase text-sand-400/80 mb-2">
            {pkg.duration}
          </p>
          <h3 className="font-serif italic text-2xl md:text-[28px] text-sand-100 leading-tight mb-3">
            {pkg.name}
          </h3>
          <p className="font-sans text-sand-100 text-lg">{format(pkg.priceLKR)}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Packages() {
  const [active, setActive] = useState(null);
  const { format } = useCurrency();
  const headerRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [active]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pkg-heading",
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 1, stagger: 0.1,
          scrollTrigger: { trigger: headerRef.current, start: "top 85%" },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="rooms" className="relative py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto">
        <div ref={headerRef} className="max-w-2xl mb-16 md:mb-20">
          <p className="pkg-heading text-[11px] tracking-widest2 uppercase text-ember-500 mb-5">
            Accommodation & Packages
          </p>
          <h2 className="pkg-heading font-serif italic text-4xl md:text-6xl leading-[1.05] text-sand-100">
            Choose your stay
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} onOpen={setActive} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 z-[60] bg-charcoal-950/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
            onClick={() => setActive(null)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="relative w-full max-w-4xl max-h-[85vh] bg-charcoal-900 border border-sand-400/15 grid md:grid-cols-2 overflow-y-auto"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              <div className="[&::-webkit-scrollbar]:hidden">
                <button
                  onClick={() => setActive(null)}
                  className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-charcoal-950/70 backdrop-blur flex items-center justify-center border border-sand-100/20 text-sand-100 hover:bg-sand-100 hover:text-charcoal-950 transition-colors duration-300"
                >
                  <X size={18} strokeWidth={1.4} />
                </button>

                <motion.img
                  layoutId={`img-${active.id}`}
                  src={active.image}
                  alt={active.name}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>

              <div className="[&::-webkit-scrollbar]:hidden overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                  className="p-8 md:p-10 flex flex-col min-h-full"
                >
                  <span className="text-[10px] tracking-widest2 uppercase text-ember-500 mb-3">
                    {active.code} · {active.duration}
                  </span>
                  <h3 className="font-serif italic text-3xl md:text-4xl text-sand-100 mb-4 leading-tight">
                    {active.name}
                  </h3>
                  <p className="text-sand-300/75 font-light leading-relaxed mb-8">
                    {active.summary}
                  </p>

                  <div className="mb-8">
                    <p className="text-[11px] tracking-widest2 uppercase text-sand-400/70 mb-4">
                      Facilities Included
                    </p>
                    <ul className="space-y-3">
                      {active.includes.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-sm text-sand-200/85 font-light">
                          <Check size={14} className="text-ember-500 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-6 border-t border-sand-400/15 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] tracking-widest2 uppercase text-sand-400/60 mb-1">
                        Total Price
                      </p>
                      <p className="font-serif italic text-2xl text-sand-100">
                        {format(active.priceLKR)}
                      </p>
                    </div>
                    <a
                      href="#contact"
                      onClick={() => setActive(null)}
                      className="text-[11px] tracking-widest2 uppercase bg-sand-100 text-charcoal-950 px-7 py-3.5 rounded-full hover:bg-ember-500 hover:text-sand-100 transition-all duration-400"
                    >
                      Book This Stay
                    </a>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

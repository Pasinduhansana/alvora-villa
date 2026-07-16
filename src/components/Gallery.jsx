"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery } from "@/data/villaData";

gsap.registerPlugin(ScrollTrigger);

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-item",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.06,
          scrollTrigger: { trigger: ref.current, start: "top 82%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((i) => (i + 1) % gallery.length),
    []
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + gallery.length) % gallery.length),
    []
  );

  useEffect(() => {
    if (index === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, next, prev]);

  return (
    <section id="gallery" ref={ref} className="relative py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto">
        <div className="max-w-2xl mb-16 md:mb-20">
          <p className="text-[11px] tracking-widest2 uppercase text-ember-500 mb-5">
            Gallery
          </p>
          <h2 className="font-serif italic text-4xl md:text-6xl leading-[1.05] text-sand-100">
            A closer look inside
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[240px] gap-3 md:gap-4">
          {gallery.map((img, i) => (
            <button
              key={img + i}
              onClick={() => setIndex(i)}
              className={`gallery-item relative overflow-hidden group ${
                i === 0 ? "col-span-2 row-span-2" : ""
              } ${i === 5 ? "row-span-2" : ""}`}
            >
              <img
                src={img}
                alt={`Alvora Villa gallery image ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/25 transition-colors duration-500" />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-charcoal-950/97 backdrop-blur-md flex items-center justify-center"
          >
            <button
              onClick={close}
              className="absolute top-6 right-6 md:top-8 md:right-10 text-sand-100 hover:text-ember-500 transition-colors z-10"
            >
              <X size={28} strokeWidth={1.2} />
            </button>

            <button
              onClick={prev}
              className="absolute left-3 md:left-8 text-sand-100/70 hover:text-sand-100 transition-colors z-10"
            >
              <ChevronLeft size={36} strokeWidth={1} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 md:right-8 text-sand-100/70 hover:text-sand-100 transition-colors z-10"
            >
              <ChevronRight size={36} strokeWidth={1} />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={gallery[index]}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="max-h-[80vh] max-w-[88vw] object-contain"
                alt=""
              />
            </AnimatePresence>

            <span className="absolute bottom-8 text-[11px] tracking-widest2 uppercase text-sand-400/70">
              {index + 1} / {gallery.length}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

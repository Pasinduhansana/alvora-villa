"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { villa } from "@/data/villaData";
import { ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const imgRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        imgRef.current,
        { scale: 1.25, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2.2 }
      )
        .fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 1 },
          "-=1.4"
        )
        .fromTo(
          ".hero-title-line",
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.2, stagger: 0.15 },
          "-=0.7"
        )
        .fromTo(
          ".hero-tagline",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1 },
          "-=0.6"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 },
          "-=0.6"
        )
        .fromTo(
          ".hero-scroll",
          { opacity: 0 },
          { opacity: 1, duration: 1 },
          "-=0.3"
        );

      gsap.to(imgRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[100svh] w-full overflow-hidden flex flex-col justify-end"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          src={villa.heroImage}
          alt={villa.name}
          className="absolute inset-0 -top-[10%] h-[120%] w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/30 to-charcoal-950/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/60 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto w-full px-6 md:px-12 pb-20 md:pb-28">
        <p className="hero-eyebrow text-[11px] md:text-xs tracking-widest2 uppercase text-sand-300/80 mb-6">
          {villa.location}
        </p>

        <h1 className="font-serif italic text-[15vw] leading-[0.95] md:text-[8.5vw] md:leading-[0.92] text-sand-100 overflow-hidden">
          <span className="hero-title-line block">{villa.name}</span>
        </h1>

        <p className="hero-tagline mt-8 max-w-md text-sand-300/85 text-base md:text-lg font-light leading-relaxed">
          {villa.tagline}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="hero-cta text-[11px] tracking-widest2 uppercase bg-sand-100 text-charcoal-950 px-8 py-4 rounded-full hover:bg-ember-500 hover:text-sand-100 transition-all duration-500"
          >
            Check Availability
          </a>
          <a
            href="#villa"
            className="hero-cta text-[11px] tracking-widest2 uppercase border border-sand-400/40 text-sand-100 px-8 py-4 rounded-full hover:border-sand-100 transition-all duration-500"
          >
            Explore Villa
          </a>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-8 right-6 md:right-12 z-10 flex flex-col items-center gap-2 text-sand-300/60">
        <span className="text-[10px] tracking-widest2 uppercase [writing-mode:vertical-rl]">
          Scroll
        </span>
        <ChevronDown size={16} className="animate-bounce" />
      </div>
    </section>
  );
}

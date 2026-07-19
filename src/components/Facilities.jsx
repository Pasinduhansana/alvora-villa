"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import {
  Waves,
  Wifi,
  Snowflake,
  CircleParking,
  UtensilsCrossed,
  Trees,
  ShieldCheck,
  BellRing,
} from "lucide-react";
import { facilities } from "@/data/villaData";

const iconMap = {
  Waves,
  Wifi,
  Snowflake,
  CircleParking,
  UtensilsCrossed,
  Trees,
  ShieldCheck,
  BellRing,
};

function FacilitySlide({ facility, index, isReversed, Icon }) {
  return (
    <div className="absolute inset-0 flex flex-col md:flex-row items-stretch bg-charcoal-950">
      <div
        className={`relative md:w-1/2 h-1/3 md:h-full overflow-hidden ${
          isReversed ? "md:order-2" : ""
        }`}
      >
        <div className="absolute inset-0 bg-charcoal-950/5 z-10" />
        <img
          src={facility.image}
          alt={facility.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="md:w-1/2 h-2/3 md:h-full flex items-center px-6 md:px-14 py-10 md:py-0">
        <div className="w-full max-w-lg">
          <div className="flex items-center gap-4 mb-6">
            <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-sand-100/5 border border-sand-100/10 backdrop-blur-sm shrink-0">
              <Icon size={22} strokeWidth={1.2} className="text-ember-500" />
            </span>
            <span className="text-[11px] tracking-widest2 uppercase text-sand-500/50">
              {"0" + (index + 1)}
            </span>
          </div>

          <h3 className="font-serif italic text-3xl md:text-4xl lg:text-5xl text-sand-100 leading-[1.08] mb-6">
            {facility.name}
          </h3>

          <p className="text-sand-300/75 font-light leading-relaxed text-base md:text-lg mb-8 md:mb-10">
            {facility.description}
          </p>

          <div className="flex flex-wrap gap-2.5">
            {facility.features.map((feat) => (
              <span
                key={feat}
                className="text-[11px] tracking-widest2 uppercase px-4 py-2 rounded-full border border-sand-100/10 bg-sand-100/[0.04] backdrop-blur-sm text-sand-300/80"
              >
                {feat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const TOTAL = 1 + facilities.length;

export default function Facilities() {
  const sectionRef = useRef(null);
  const slidesRef = useRef([]);
  const isAnimating = useRef(false);
  const currentRef = useRef(0);
  const [active, setActive] = useState(false);
  const [slide, setSlide] = useState(0);
  const releasedRef = useRef(false);

  const goTo = useCallback((index) => {
    if (isAnimating.current) return;
    isAnimating.current = true;

    const cur = currentRef.current;
    const dir = index > cur ? 1 : -1;
    const outgoing = cur;
    const incoming = index;

    gsap.set(slidesRef.current[incoming], { x: dir * 100 + "%", opacity: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        currentRef.current = incoming;
        setSlide(incoming);
        isAnimating.current = false;
      },
      defaults: { duration: 0.7, ease: "power3.inOut" },
    });

    tl.to(slidesRef.current[outgoing], { x: -dir * 100 + "%" }, 0).to(
      slidesRef.current[incoming],
      { x: "0%" },
      0
    );
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          releasedRef.current = false;
          currentRef.current = 0;
          setSlide(0);
          setActive(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;

    const onWheel = (e) => {
      if (isAnimating.current || releasedRef.current) return;
      const cur = currentRef.current;
      const dir = e.deltaY > 0 ? 1 : -1;
      const next = cur + dir;

      if (next < 0 || next >= TOTAL) {
        releasedRef.current = true;
        setActive(false);
        return;
      }

      e.preventDefault();
      goTo(next);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [active, goTo]);

  useEffect(() => {
    if (active && slidesRef.current.length) {
      slidesRef.current.forEach((el, i) => {
        gsap.set(el, { x: i === 0 ? "0%" : "100%", opacity: 1 });
      });
    }
  }, [active]);

  return (
    <section ref={sectionRef} className="relative">
      <div className="h-screen" />

      {active && (
        <div className="fixed inset-0 z-10 bg-charcoal-950">
          <div className="relative w-full h-full">
            <div
              ref={(el) => {
                slidesRef.current[0] = el;
              }}
              className="absolute inset-0 flex items-end px-6 md:px-12 pb-16 md:pb-24"
            >
              <div className="max-w-[1600px] mx-auto w-full">
                <div className="max-w-lg">
                  <p className="text-[11px] tracking-widest2 uppercase text-ember-500 mb-5">
                    Facilities
                  </p>
                  <h2 className="font-serif italic text-4xl md:text-6xl leading-[1.05] text-sand-100">
                    Everything, quietly provided
                  </h2>
                  <p className="text-sand-300/60 font-light mt-6 text-sm md:text-base leading-relaxed">
                    Scroll to explore each amenity
                  </p>
                </div>
              </div>
            </div>

            {facilities.map((facility, i) => {
              const Icon = iconMap[facility.icon];
              return (
                <div key={facility.name} ref={(el) => { slidesRef.current[i + 1] = el; }}>
                  <FacilitySlide
                    facility={facility}
                    index={i}
                    isReversed={i % 2 === 1}
                    Icon={Icon}
                  />
                </div>
              );
            })}
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
            {Array.from({ length: TOTAL }).map((_, i) => (
              <span
                key={i}
                className={`block h-1 rounded-full transition-all duration-500 ${
                  i === slide ? "w-8 bg-sand-100/80" : "w-2 bg-sand-400/30"
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

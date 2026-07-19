"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";
import { location } from "@/data/villaData";

gsap.registerPlugin(ScrollTrigger);

export default function Location() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".loc-fade").forEach((el) => {
        const rect = el.getBoundingClientRect();
        const mid = ref.current.getBoundingClientRect().left + ref.current.offsetWidth / 2;
        const fromLeft = rect.left + rect.width / 2 < mid;
        gsap.fromTo(
          el,
          { opacity: 0, y: 24, x: fromLeft ? -28 : 28 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: ref.current, start: "top 80%" },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="location" ref={ref} className="relative py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto grid md:grid-cols-2 gap-14 md:gap-20 items-start">
        <div>
          <p className="loc-fade text-[11px] tracking-widest2 uppercase text-ember-500 mb-5">
            Location
          </p>
          <h2 className="loc-fade font-serif italic text-4xl md:text-5xl leading-[1.05] text-sand-100 mb-6">
            Set beside Kalutara's coast
          </h2>
          <p className="loc-fade text-sand-300/80 font-light leading-relaxed mb-10 max-w-md">
            {location.address}
          </p>

          <div className="loc-fade space-y-0 border-t border-sand-400/15">
            {location.nearby.map((place) => (
              <div
                key={place.name}
                className="flex items-center justify-between py-5 border-b border-sand-400/15"
              >
                <div className="flex items-center gap-3">
                  <MapPin size={16} strokeWidth={1.2} className="text-ember-500" />
                  <span className="text-sand-200/90 font-light">{place.name}</span>
                </div>
                <span className="text-sand-400/70 text-sm">{place.distance}</span>
              </div>
            ))}
          </div>
        </div>

        <a
          href={location.mapEmbedPlaceholder}
          target="_blank"
          rel="noreferrer"
          className="loc-fade relative aspect-[4/5] md:aspect-auto md:h-[560px] overflow-hidden block group border border-sand-400/15"
        >
          <div className="absolute inset-0 bg-charcoal-800 flex items-center justify-center">
            <div className="text-center">
              <MapPin
                size={40}
                strokeWidth={1}
                className="text-ember-500 mx-auto mb-4 group-hover:scale-110 transition-transform duration-500"
              />
              <p className="text-[11px] tracking-widest2 uppercase text-sand-300/70">
                View on Google Maps
              </p>
            </div>
          </div>
          <div className="absolute inset-0 opacity-[0.15] bg-[linear-gradient(rgba(233,226,211,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(233,226,211,0.4)_1px,transparent_1px)] bg-[size:40px_40px]" />
        </a>
      </div>
    </section>
  );
}

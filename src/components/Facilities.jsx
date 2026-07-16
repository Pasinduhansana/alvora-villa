"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

gsap.registerPlugin(ScrollTrigger);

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

export default function Facilities() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".facility-item",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative py-28 md:py-36 px-6 md:px-12 border-y border-sand-400/10">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 md:mb-16 gap-6">
          <div>
            <p className="text-[11px] tracking-widest2 uppercase text-ember-500 mb-5">
              Facilities
            </p>
            <h2 className="font-serif italic text-4xl md:text-5xl text-sand-100">
              Everything, quietly provided
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-sand-400/10">
          {facilities.map((f) => {
            const Icon = iconMap[f.icon];
            return (
              <div
                key={f.name}
                className="facility-item bg-charcoal-950 p-8 md:p-10 flex flex-col gap-6 hover:bg-charcoal-900 transition-colors duration-500"
              >
                <Icon size={26} strokeWidth={1} className="text-ember-500" />
                <p className="text-sm md:text-[15px] font-light text-sand-200/85">
                  {f.name}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

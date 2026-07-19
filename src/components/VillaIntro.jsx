"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { villa, stats } from "@/data/villaData";

gsap.registerPlugin(ScrollTrigger);

function Counter({ value, isText, text, suffix }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(isText ? "" : 0);

  useEffect(() => {
    const el = ref.current;
    const obj = { val: 0 };
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        if (isText) {
          setDisplay(text);
          return;
        }
        gsap.to(obj, {
          val: value,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => setDisplay(Math.round(obj.val)),
        });
      },
    });
    return () => st.kill();
  }, [value, isText, text]);

  return (
    <span ref={ref} className="font-serif italic text-5xl md:text-6xl text-sand-100">
      {display}
      {suffix}
    </span>
  );
}

export default function VillaIntro() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: {
            trigger: imgRef.current,
            start: "top 80%",
          },
        }
      );

      gsap.utils.toArray(".intro-fade").forEach((el) => {
        const rect = el.getBoundingClientRect();
        const mid = sectionRef.current.getBoundingClientRect().left + sectionRef.current.offsetWidth / 2;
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
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="villa" ref={sectionRef} className="relative py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto grid md:grid-cols-2 gap-14 md:gap-20 items-center">
        <div
          ref={imgRef}
          className="relative aspect-[4/5] overflow-hidden order-2 md:order-1"
        >
          <img
            src="https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop"
            alt="Alvora Villa exterior"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="order-1 md:order-2">
          <p className="intro-fade text-[11px] tracking-widest2 uppercase text-ember-500 mb-5">
            About the Villa
          </p>
          <h2 className="intro-fade font-serif italic text-4xl md:text-5xl leading-[1.05] text-sand-100 mb-8">
            A private world,
            <br /> quietly held.
          </h2>
          <p className="intro-fade text-sand-300/80 font-light leading-relaxed mb-6 max-w-md">
            {villa.description}
          </p>
          <ul className="intro-fade grid grid-cols-2 gap-3 text-sm text-sand-300/70 font-light mb-12 max-w-md">
            <li>— Private luxury stay</li>
            <li>— Peaceful environment</li>
            <li>— Swimming pool</li>
            <li>— Tropical garden</li>
            <li>— Comfortable rooms</li>
            <li>— Sri Lankan hospitality</li>
          </ul>

          <div className="intro-fade grid grid-cols-4 gap-4 md:gap-6 border-t border-sand-400/15 pt-8">
            {stats.map((s) => (
              <div key={s.label}>
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  isText={s.isText}
                  text={s.text}
                />
                <p className="text-[10px] md:text-[11px] tracking-widest2 uppercase text-sand-400/70 mt-2">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

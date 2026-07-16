"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experiences } from "@/data/villaData";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".exp-heading",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: { trigger: ".exp-heading", start: "top 85%" },
        }
      );

      const cards = gsap.utils.toArray(".exp-card");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
            },
          }
        );
        gsap.to(card.querySelector(".exp-img"), {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-28 md:py-40 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        <div className="exp-heading max-w-2xl mb-16 md:mb-20">
          <p className="text-[11px] tracking-widest2 uppercase text-ember-500 mb-5">
            The Villa Experience
          </p>
          <h2 className="font-serif italic text-4xl md:text-6xl leading-[1.05] text-sand-100">
            Moments made to be remembered
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {experiences.map((exp, i) => (
            <div
              key={exp.title}
              className={`exp-card relative overflow-hidden ${
                i === 0 ? "md:col-span-2 aspect-[16/8]" : "aspect-[4/3.2]"
              }`}
            >
              <div className="exp-img absolute inset-0 -top-[8%] h-[116%]">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/85 via-charcoal-950/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-7 md:p-9">
                <h3 className="font-serif italic text-2xl md:text-3xl text-sand-100 mb-2">
                  {exp.title}
                </h3>
                <p className="text-sand-300/75 font-light text-sm max-w-xs">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

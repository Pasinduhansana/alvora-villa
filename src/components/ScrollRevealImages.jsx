"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const images = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
    alt: "Alvora Villa exterior",
  },
  {
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop",
    alt: "Alvora Villa interior",
  },
];

export default function ScrollRevealImages() {
  const sectionRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "center center",
          scrub: 1.2,
        },
      });

      tl.fromTo(
        row1Ref.current,
        { x: "-120vw" },
        { x: "0vw", ease: "power2.out" }
      ).fromTo(
        row2Ref.current,
        { x: "120vw" },
        { x: "0vw", ease: "power2.out" },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="scroll-reveal-section relative py-16 md:py-24 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        <div className="space-y-6 md:space-y-8">
          {images.map((img, i) => (
            <div
              key={i}
              ref={i === 0 ? row1Ref : row2Ref}
              className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-sm"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

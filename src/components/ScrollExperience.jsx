"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollExperience() {
  const inited = useRef(false);

  useEffect(() => {
    if (inited.current) return;
    inited.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // === PARALLAX: gradient overlays inside exp-cards ===
      document
        .querySelectorAll(".exp-card > .absolute.inset-0")
        .forEach((el) => {
          gsap.to(el, {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest(".exp-card"),
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          });
        });

      // === PARALLAX: hero gradient overlay ===
      const heroGrad = document.querySelector(
        "#hero .bg-gradient-to-t.from-charcoal-950"
      );
      if (heroGrad) {
        gsap.to(heroGrad, {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      // === PARALLAX: villa-intro image ===
      const introImg = document.querySelector(
        "#villa .aspect-\\[4\\/5\\] img"
      );
      if (introImg) {
        gsap.to(introImg, {
          yPercent: -5,
          ease: "none",
          scrollTrigger: {
            trigger: "#villa",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }

      // === PARALLAX: location map placeholder ===
      const mapEl = document.querySelector("#location a[target]");
      if (mapEl) {
        gsap.to(mapEl, {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: "#location",
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}

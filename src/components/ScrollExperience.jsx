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
      // === PARALLAX: hero background image (in Hero.jsx) ===
      const heroImg = document.querySelector("#hero .absolute.inset-0.overflow-hidden img");
      if (heroImg) {
        gsap.to(heroImg, {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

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

      // === PARALLAX: experience card images ===
      document.querySelectorAll(".exp-card img").forEach((el) => {
        gsap.to(el, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest(".exp-card"),
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });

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

      // === PARALLAX: scroll-reveal images ===
      document.querySelectorAll(".scroll-reveal-section img").forEach((el) => {
        gsap.to(el, {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest(".scroll-reveal-section"),
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });

      // === PARALLAX: gallery images ===
      document.querySelectorAll(".gallery-item img").forEach((el) => {
        gsap.to(el, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: el.closest(".gallery-item"),
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });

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

      // === PARALLAX: contact section background ===
      const contactSection = document.querySelector("#contact");
      if (contactSection) {
        gsap.fromTo(
          contactSection,
          { backgroundPosition: "50% 0%" },
          {
            backgroundPosition: "50% 100%",
            ease: "none",
            scrollTrigger: {
              trigger: contactSection,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      }

      // === REVEAL: section headings on scroll ===
      gsap.utils.toArray(".section-heading").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return null;
}

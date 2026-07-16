"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function OpenAnimation({ children }) {
  const [mounted, setMounted] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const overlayRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const textRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    setMounted(true);
    const played = sessionStorage.getItem("alvora-intro-played");
    if (played) {
      setShowOverlay(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem("alvora-intro-played", "true");
        setShowOverlay(false);
      },
    });

    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    )
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      )
      .to({}, { duration: 1 })
      .to(
        leftRef.current,
        { x: "-100%", duration: 1.4, ease: "power4.inOut" },
        "-=0.3"
      )
      .to(
        rightRef.current,
        { x: "100%", duration: 1.4, ease: "power4.inOut" },
        "-=1.7"
      )
      .to(overlayRef.current, { autoAlpha: 0, duration: 0.3 }, "-=0.3");

    return () => tl.kill();
  }, []);

  return (
    <div className="relative">
      <div className="relative">{children}</div>

      {mounted && showOverlay && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden pointer-events-none"
        >
          <div
            ref={leftRef}
            className="absolute top-0 left-0 w-1/2 h-full bg-charcoal-950"
          />
          <div
            ref={rightRef}
            className="absolute top-0 right-0 w-1/2 h-full bg-charcoal-950"
          />

          <div
            ref={textRef}
            className="relative z-10 text-center opacity-0"
          >
            <p className="text-[11px] tracking-[0.25em] uppercase text-sand-400/50 mb-5">
              Welcome to
            </p>
            <h1 className="font-serif italic text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-sand-100 leading-none">
              Alvora Villa
            </h1>
            <div
              ref={lineRef}
              className="h-px w-24 bg-ember-500/50 mx-auto mt-7 origin-center"
            />
          </div>
        </div>
      )}
    </div>
  );
}

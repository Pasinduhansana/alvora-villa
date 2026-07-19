"use client";

import { useEffect } from "react";
import gsap from "gsap";

export default function ReducedMotionHandler() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.defaults({ duration: 0.01 });
    }
  }, []);

  return null;
}

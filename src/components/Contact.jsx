"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { packages, contact } from "@/data/villaData";

gsap.registerPlugin(ScrollTrigger);

const inputClasses =
  "w-full bg-transparent border-b border-sand-400/25 py-3 text-sand-100 font-light placeholder:text-sand-400/50 focus:outline-none focus:border-ember-500 transition-colors duration-300";

export default function Contact() {
  const ref = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".contact-fade").forEach((el) => {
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

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} className="relative py-28 md:py-40 px-6 md:px-12">
      <div className="max-w-[1600px] mx-auto grid md:grid-cols-2 gap-14 md:gap-24">
        <div>
          <p className="contact-fade text-[11px] tracking-widest2 uppercase text-ember-500 mb-5">
            Booking
          </p>
          <h2 className="contact-fade font-serif italic text-4xl md:text-6xl leading-[1.05] text-sand-100 mb-8">
            Reserve your stay
          </h2>
          <p className="contact-fade text-sand-300/80 font-light leading-relaxed max-w-md mb-10">
            Tell us your dates and preferred package, and our villa host will
            confirm availability within a few hours.
          </p>
          <div className="contact-fade text-sm text-sand-400/70 font-light space-y-2">
            <p>{contact.email}</p>
            <p>{contact.whatsappDisplay}</p>
          </div>
        </div>

        <div className="contact-fade">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-sand-400/20 p-10 text-center"
            >
              <p className="font-serif italic text-2xl text-sand-100 mb-3">
                Thank you.
              </p>
              <p className="text-sand-300/75 font-light">
                We have received your request and will be in touch shortly to
                confirm your stay.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid sm:grid-cols-2 gap-7">
                <input required placeholder="Full Name" className={inputClasses} />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className={inputClasses}
                />
              </div>
              <input placeholder="Phone Number" className={inputClasses} />

              <div className="grid sm:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[10px] tracking-widest2 uppercase text-sand-400/60 mb-2">
                    Check-in
                  </label>
                  <input type="date" className={inputClasses} />
                </div>
                <div>
                  <label className="block text-[10px] tracking-widest2 uppercase text-sand-400/60 mb-2">
                    Check-out
                  </label>
                  <input type="date" className={inputClasses} />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[10px] tracking-widest2 uppercase text-sand-400/60 mb-2">
                    Guests
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="8"
                    defaultValue={2}
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-widest2 uppercase text-sand-400/60 mb-2">
                    Package
                  </label>
                  <select className={`${inputClasses} appearance-none`}>
                    {packages.map((p) => (
                      <option
                        key={p.id}
                        value={p.id}
                        className="bg-charcoal-900"
                      >
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="mt-4 w-full sm:w-auto text-[11px] tracking-widest2 uppercase bg-sand-100 text-charcoal-950 px-9 py-4 rounded-full hover:bg-ember-500 hover:text-sand-100 transition-colors duration-400"
              >
                Reserve Your Stay
              </motion.button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

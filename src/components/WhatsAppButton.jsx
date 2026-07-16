"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { contact } from "@/data/villaData";

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  const send = (text) => {
    const url = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank");
    setOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute bottom-16 right-0 w-72 bg-charcoal-900 border border-sand-400/20 shadow-2xl p-5 rounded-2xl"
          >
            <p className="text-[11px] tracking-widest2 uppercase text-sand-400/70 mb-4">
              Message Alvora Villa
            </p>
            <div className="space-y-2">
              {contact.whatsappTemplates.map((t) => (
                <button
                  key={t}
                  onClick={() => send(t)}
                  className="w-full text-left text-sm font-light text-sand-200/90 border border-sand-400/15 hover:border-ember-500 hover:bg-charcoal-800 rounded-lg px-4 py-3 transition-colors duration-300"
                >
                  {t}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((o) => !o)}
        className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-xl"
        aria-label="Contact via WhatsApp"
      >
        {open ? (
          <X size={22} className="text-charcoal-950" />
        ) : (
          <MessageCircle size={24} className="text-charcoal-950" fill="#0a0a0a" />
        )}
      </motion.button>
    </div>
  );
}

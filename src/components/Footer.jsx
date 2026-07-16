import { villa, navLinks, contact } from "@/data/villaData";

export default function Footer() {
  return (
    <footer className="relative border-t border-sand-400/10 px-6 md:px-12 py-16">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-10">
        <div>
          <p className="font-serif italic text-3xl text-sand-100 mb-3">
            {villa.name}
          </p>
          <p className="text-sand-400/70 font-light text-sm max-w-xs">
            {villa.location} — a private retreat, quietly held.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[11px] tracking-widest2 uppercase text-sand-400/70 hover:text-ember-500 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="text-sand-400/60 text-xs font-light">
          <p>{contact.email}</p>
          <p>{contact.whatsappDisplay}</p>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto mt-14 pt-6 border-t border-sand-400/10 flex flex-col sm:flex-row justify-between gap-3 text-[11px] text-sand-400/50">
        <p>© {new Date().getFullYear()} {villa.name}. All rights reserved.</p>
        <p>Kalutara, Sri Lanka</p>
      </div>
    </footer>
  );
}

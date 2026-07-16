// ============================================================
// ALVORA VILLA — CENTRAL CONTENT FILE
// Edit everything here. No content is hardcoded in components.
// Prices are stored in LKR (base currency). USD is derived via exchangeRate.
// ============================================================

export const exchangeRate = 300; // 1 USD = 300 LKR (adjust as needed)

export const villa = {
  name: "Alvora Villa",
  tagline: "Experience peaceful coastal luxury in Sri Lanka",
  location: "Kalutara, Sri Lanka",
  description:
    "Tucked behind swaying palms a few minutes from the shoreline of Kalutara, Alvora Villa is a private sanctuary where warm Sri Lankan hospitality meets refined, unhurried living. Every room opens toward light and garden air; every evening ends beside still water.",
  longDescription:
    "Alvora Villa was built for slow mornings and long evenings — a private four-bedroom retreat set within a walled tropical garden, minutes from Kalutara's shoreline. Inside, natural stone, dark timber and soft linen create a calm that never feels staged. Outside, a private pool catches the last light of day. This is not a hotel. It is a home, held for you alone.",
  heroImage:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop",
  heroVideo: "", // optional mp4 url placeholder
};

export const stats = [
  { label: "Bedrooms", value: 4, suffix: "" },
  { label: "Guests", value: 8, suffix: "" },
  { label: "Private Pool", value: 1, suffix: "", isText: true, text: "Yes" },
  { label: "Beach Access", value: 5, suffix: " min" },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  // { label: "Villa", href: "#villa" },
  { label: "Rooms", href: "#rooms" },
  { label: "Packages", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  // { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

// ------------------------------------------------------------
// PACKAGES — extend or edit freely. priceLKR is the base price.
// ------------------------------------------------------------
export const packages = [
  {
    id: "double-room-escape",
    code: "Package 01",
    name: "Double Room Escape",
    duration: "2 Nights / 2 Days",
    priceLKR: 45000,
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1600&auto=format&fit=crop",
    summary: "A quiet coastal pause for two, in a serene double room.",
    includes: [
      "Double bedroom",
      "Breakfast included",
      "Swimming pool access",
      "Garden access",
      "Free WiFi",
    ],
  },
  {
    id: "family-triple-room",
    code: "Package 02",
    name: "Family Triple Room Package",
    duration: "2 Nights / 2 Days",
    priceLKR: 65000,
    image:
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1600&auto=format&fit=crop",
    summary: "Room for the whole family, with dinner under the stars.",
    includes: [
      "Triple bedroom",
      "Breakfast included",
      "Dinner included",
      "Pool access",
      "Private parking",
      "Garden access",
    ],
  },
  {
    id: "deluxe-suite-retreat",
    code: "Package 03",
    name: "Deluxe Suite Retreat",
    duration: "3 Nights / 3 Days",
    priceLKR: 98000,
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop",
    summary: "Our largest suite, with a private terrace and pool view.",
    includes: [
      "Deluxe suite with terrace",
      "Breakfast & dinner included",
      "Private pool access",
      "Airport pickup",
      "Free WiFi",
      "Daily housekeeping",
    ],
  },
  {
    id: "honeymoon-hideaway",
    code: "Package 04",
    name: "Honeymoon Hideaway",
    duration: "3 Nights / 4 Days",
    priceLKR: 120000,
    image:
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=1600&auto=format&fit=crop",
    summary: "Candlelit dinners, sunset swims, and total privacy for two.",
    includes: [
      "Master bedroom, private wing",
      "Candlelight dinner by the pool",
      "Full board (breakfast, lunch, dinner)",
      "Complimentary sunset cruise",
      "Couple's spa session",
      "Free WiFi",
    ],
  },
  {
    id: "whole-villa-buyout",
    code: "Package 05",
    name: "Whole Villa Buyout",
    duration: "2 Nights / 2 Days",
    priceLKR: 180000,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
    summary: "The entire villa, exclusively yours — all four bedrooms.",
    includes: [
      "All 4 bedrooms (8 guests)",
      "Full board included",
      "Private chef on request",
      "Full pool & garden access",
      "Dedicated villa host",
      "Private parking for 3 vehicles",
    ],
  },
  {
    id: "extended-stay",
    code: "Package 06",
    name: "Extended Coastal Stay",
    duration: "7 Nights / 8 Days",
    priceLKR: 260000,
    image:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1600&auto=format&fit=crop",
    summary: "A slower week by the coast, for those who linger longest.",
    includes: [
      "Double or triple bedroom",
      "Breakfast included daily",
      "2 dinners included",
      "Pool & garden access",
      "One guided beach excursion",
      "Free WiFi & laundry service",
    ],
  },
];

// ------------------------------------------------------------
export const experiences = [
  {
    title: "Private Pool Relaxation",
    description:
      "Slip into still water framed by palms, with no one else in sight.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Sri Lankan Breakfast",
    description:
      "Hoppers, sambol and fresh king coconut, served on the veranda.",
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Sunset Evenings",
    description:
      "Golden light over the garden, cocktails poured slow.",
    image:
      "https://images.unsplash.com/photo-1512100356356-de1b84283e18?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Beach Visits",
    description:
      "Kalutara's shoreline is a five-minute drive from your door.",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1600&auto=format&fit=crop",
  },
  {
    title: "Family Vacations",
    description:
      "Space enough for everyone to gather, and quiet enough to rest.",
    image:
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?q=80&w=1600&auto=format&fit=crop",
  },
];

// ------------------------------------------------------------
export const facilities = [
  { name: "Swimming Pool", icon: "Waves" },
  { name: "Free WiFi", icon: "Wifi" },
  { name: "Air Conditioning", icon: "Snowflake" },
  { name: "Private Parking", icon: "CircleParking" },
  { name: "Restaurant / Dining", icon: "UtensilsCrossed" },
  { name: "Garden", icon: "Trees" },
  { name: "24/7 Security", icon: "ShieldCheck" },
  { name: "Room Service", icon: "BellRing" },
];

// ------------------------------------------------------------
export const gallery = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1512100356356-de1b84283e18?q=80&w=1600&auto=format&fit=crop",
];

// ------------------------------------------------------------
export const location = {
  address: "Alvora Villa, Off Galle Road, Kalutara, Sri Lanka",
  mapEmbedPlaceholder: "https://maps.google.com/?q=Kalutara,Sri+Lanka",
  nearby: [
    { name: "Kalutara Beach", distance: "5 min drive" },
    { name: "Richmond Castle", distance: "15 min drive" },
    { name: "Brief Garden", distance: "20 min drive" },
    { name: "Bentota", distance: "25 min drive" },
  ],
};

// ------------------------------------------------------------
export const contact = {
  whatsappNumber: "94771234567",
  whatsappDisplay: "+94 77 123 4567",
  email: "stay@alvoravilla.com",
  whatsappTemplates: [
    "Hello Alvora Villa, I would like to check availability.",
    "Hello, I am interested in the Double Room Package.",
    "Hello, I would like to know more about your villa.",
  ],
};

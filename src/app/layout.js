import "./globals.css";
import { CurrencyProvider } from "@/context/CurrencyContext";
import OpenAnimation from "@/components/OpenAnimation";
import ReducedMotionHandler from "@/components/ReducedMotionHandler";

// Fonts (Cormorant Garamond + Jost) are loaded via @font-face in
// globals.css using the Google Fonts CDN, rather than next/font, so the
// production build does not require fetching fonts at build time.

export const metadata = {
  title: "Alvora Villa — Private Luxury Villa in Kalutara, Sri Lanka",
  description:
    "Alvora Villa is a private four-bedroom luxury villa near Kalutara, Sri Lanka — featuring a private pool, tropical garden, and five-minute beach access. Reserve your stay.",
  keywords: [
    "Alvora Villa",
    "Kalutara villa",
    "Sri Lanka luxury villa",
    "private pool villa Sri Lanka",
    "boutique villa Kalutara",
  ],
  openGraph: {
    title: "Alvora Villa — Private Coastal Luxury in Sri Lanka",
    description:
      "A private four-bedroom villa near Kalutara, Sri Lanka. Pool, garden, and five-minute beach access.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-charcoal-950 text-sand-100 font-sans antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll("[fdprocessedid]").forEach(function(e){e.removeAttribute("fdprocessedid")})})`,
          }}
          suppressHydrationWarning
        />
        <CurrencyProvider>
          <OpenAnimation>{children}</OpenAnimation>
          <ReducedMotionHandler />
        </CurrencyProvider>
      </body>
    </html>
  );
}

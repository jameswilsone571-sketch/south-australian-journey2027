import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BRAND } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://south-australian-journey2027.vercel.app"),
  title: {
    default: "Eyes Wide Open Touring | South Australia Tours",
    template: "%s | Eyes Wide Open Touring",
  },
  description:
    "Discover South Australia with Eyes Wide Open Touring. Explore the Clare Valley, Port Augusta, Eyre Peninsula, Port Lincoln, Coffin Bay and Whyalla on a thoughtfully curated touring experience.",
  keywords: [
    "Eyes Wide Open Touring",
    "South Australia tours",
    "boutique South Australia tours",
    "Eyre Peninsula touring",
    "Port Lincoln travel experiences",
    "Coffin Bay tours",
    "Clare Valley experiences",
    "regional South Australia tours",
  ],
  icons: { icon: "/logo/eyes-wide-open-touring.svg", shortcut: "/logo/eyes-wide-open-touring.svg" },
  openGraph: {
    title: "Eyes Wide Open Touring | Discover South Australia",
    description:
      "A thoughtfully curated journey through Clare Valley, the Eyre Peninsula, Port Lincoln, Coffin Bay and Whyalla.",
    type: "website",
    locale: "en_AU",
    siteName: BRAND.shortName,
    images: [{ url: "/images/eyre-coastline-2.jpg", width: 1200, height: 675, alt: "Eyre Peninsula coastline, South Australia" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eyes Wide Open Touring",
    description: "Discover South Australia with Eyes Wide Open Touring.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#173D35",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body className="bg-ivory text-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-gold focus:text-forest focus:px-5 focus:py-3 focus:font-sans focus:uppercase focus:tracking-widest"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

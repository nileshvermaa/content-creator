import type { Metadata } from "next";
import { Bodoni_Moda, Fraunces, Manrope, Pinyon_Script } from "next/font/google";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

// Denim Blue type: Bodoni (display), Fraunces (editorial), Manrope (interface), Pinyon (one script word)
const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
});
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const pinyon = Pinyon_Script({ variable: "--font-pinyon", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Pragati Srivastava — Content Creator, UGC & Social Media Manager",
  description:
    "Portfolio and résumé of Pragati Srivastava — content creator, UGC creator, social media manager and marketing specialist from Lucknow. 60+ brand collaborations and a state-level gold medal.",
  keywords: [
    "Pragati Srivastava",
    "Content Creator",
    "Digital Marketing",
    "UGC Creator",
    "Social Media Manager",
    "Marketing Specialist",
    "Social Media Marketing",
    "Lucknow",
    "pragspov",
  ],
  openGraph: {
    title: "Pragati Srivastava — Content Creator, UGC & Social Media Manager",
    description:
      "Scroll-stopping content, built on strategy. Content creation, UGC, social media management and marketing.",
    type: "website",
    images: [{ url: "/pragati.jpg", width: 720, height: 960, alt: "Pragati Srivastava" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pragati Srivastava — Content Creator, UGC & Social Media Manager",
    description: "Scroll-stopping content, built on strategy.",
    images: ["/pragati.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodoni.variable} ${fraunces.variable} ${manrope.variable} ${pinyon.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}

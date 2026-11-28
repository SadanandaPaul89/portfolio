import type { Metadata, Viewport } from "next";
import { Poppins, DM_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F2E7DA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Sadananda Paul — Backend Developer, Cybersecurity & Product Builder",
    template: "%s | Sadananda Paul",
  },
  description: site.description,
  keywords: [
    "Sadananda Paul",
    "Max",
    "Backend Developer Chennai",
    "Go developer",
    "Node.js developer",
    "Cybersecurity SRM",
    "SRM Ramapuram",
    "Algorand Blockchain Club",
    "Mashup Verge",
    "Web3 developer India",
    "Product Builder",
  ],
  authors: [{ name: "Sadananda Paul", url: site.url }],
  creator: "Sadananda Paul",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    firstName: "Sadananda",
    lastName: "Paul",
    username: "SadanandaPaul89",
    title: "Sadananda Paul — Backend Developer & Product Builder",
    description: site.description,
    url: "/",
    siteName: "Sadananda Paul — Portfolio",
    locale: "en_IN",
    images: [{ url: "/assets/sunflower.png", width: 1200, height: 630, alt: "Sadananda Paul — Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sadananda Paul — Backend Developer & Product Builder",
    description: site.description,
    images: ["/assets/sunflower.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  category: "portfolio",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sadananda Paul",
  alternateName: "Max",
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Backend Developer & Product Builder",
  description: site.description,
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "SRM Institute of Science and Technology, Ramapuram",
  },
  knowsAbout: [
    "Go", "Node.js", "TypeScript", "REST APIs", "Cybersecurity",
    "Vulnerability Research", "Blockchain", "Algorand", "AWS", "Docker", "Music Production",
  ],
  award: [
    "First Prize — Numero Hack, Texus 2025",
    "Special Mention — Avalanche Team1 Hackathon",
    "Indian Patent IN202641112818 A — first-named inventor",
  ],
  sameAs: [site.github, site.linkedin, site.instagram, "https://www.instagram.com/mashup_verge"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

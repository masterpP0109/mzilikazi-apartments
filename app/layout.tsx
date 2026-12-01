import TripProvider from "@/components/trip/TripProvider";
import type { Metadata } from "next";
import { Newsreader, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingStayCTA from "@/components/layout/FloatingStayCTA";
import {
  SITE_NAME,
  SITE_URL,
  SITE_TAGLINE,
  SITE_OG_IMAGE,
  NIGHTLY_RATE_LABEL,
  CONTACT_EMAIL,
  CONTACT_PHONE,
} from "@/lib/constants";
import { publishedAccommodations } from "@/lib/property";
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-manrope",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: `${SITE_NAME}, Victoria Falls, Zimbabwe. ${SITE_TAGLINE}`,
  openGraph: {
    type: "website",
    locale: "en_ZW",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_TAGLINE,
    images: [{
      url: new URL(SITE_OG_IMAGE.src, SITE_URL).href,
      width: SITE_OG_IMAGE.width,
      height: SITE_OG_IMAGE.height,
      alt: SITE_NAME,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_TAGLINE,
    images: [{
      url: new URL(SITE_OG_IMAGE.src, SITE_URL).href,
      width: SITE_OG_IMAGE.width,
      height: SITE_OG_IMAGE.height,
      alt: SITE_NAME,
    }],
  },
  icons: {
    icon: [
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: { index: true, follow: true },
};
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  logo: new URL(SITE_OG_IMAGE.src, SITE_URL).href,
  image: new URL(SITE_OG_IMAGE.src, SITE_URL).href,
  name: SITE_NAME,
  description:
    "Private two-bedroom self-catering apartments in Victoria Falls, Zimbabwe for families, couples, and small groups of up to four guests.",
  url: SITE_URL,
  priceRange: `${NIGHTLY_RATE_LABEL} per night`,
  currenciesAccepted: "USD",
  paymentAccepted: "Mastercard, EcoCash, Cash",
  checkinTime: "14:00",
  checkoutTime: "11:00",
  numberOfRooms: publishedAccommodations.length,
  email: CONTACT_EMAIL,
  ...(CONTACT_PHONE ? { telephone: CONTACT_PHONE } : {}),
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
    {
      "@type": "LocationFeatureSpecification",
      name: "Air conditioning",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Self-catering kitchen",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Washing machine",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "On-site parking",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Electric fence and dura wall security",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Cleaner provided",
      value: true,
    },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Victoria Falls",
    addressCountry: "ZW",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-NL9CM7LP";

  return (
    <html lang="en" className={`${newsreader.variable} ${manrope.variable}`}>
      <head>
        {/* Google tag (gtag.js) */}
        <script
          async
          src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <TripProvider>
          <Header />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer />
          <FloatingStayCTA />
        </TripProvider>
        <Analytics />
      </body>
    </html>
  );
}

import Navbar from "@/components/Navbaar";
import { AuthProvider } from "./context/AuthContext";
import "./globals.css";

import { Urbanist, Work_Sans } from "next/font/google";
import Script from "next/script";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import LenisScroll from "@/components/Smooth";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata = {
  title: "Inflatable Packaging Manufacturer & Importer | D Pack",
  description:
    "D Pack is a trusted manufacturer and importer of Air Cushion Bags, Dunnage Air Bags, Air Column Bags and inflatable packaging solutions.",
  alternates: {
    canonical: "https://www.dpackshop.com",
  },
  verification: {
    google: "HVXcRkauSMMisCiVEB1UOgYhrw-j8-i71zh5zOc4pNI",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://dpackshop.com/#organization",
      name: "Dpack",
      url: "https://dpackshop.com/",
      description:
        "Dpack offers protective packaging, cargo securing and industrial packaging solutions for businesses, logistics, warehousing and e-commerce.",
      email: "info@dpacksolutions.com",
      knowsAbout: [
        "Protective Packaging",
        "Air Column Bags",
        "Air Cushion Packaging",
        "Dunnage Bags",
        "Honeycomb Paper Packaging",
        "Cargo Securing Products",
        "Packaging Machines",
        "Lashing Belts",
        "Packaging Tapes",
        "Industrial Packaging",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://dpackshop.com/#website",
      url: "https://dpackshop.com/",
      name: "Dpack Shop",
      publisher: {
        "@id": "https://dpackshop.com/#organization",
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "WebPage",
      "@id": "https://dpackshop.com/#webpage",
      url: "https://dpackshop.com/",
      name: "Dpack - Protective Packaging Solutions",
      description:
        "Shop protective packaging products, air bags, air column rolls, gap fillers, cargo securing products and industrial packaging solutions.",
      isPartOf: {
        "@id": "https://dpackshop.com/#website",
      },
      about: {
        "@id": "https://dpackshop.com/#organization",
      },
    },
  ],
};

/* =========================================================
   META PIXEL
========================================================= */
const META_PIXEL_ID = "1809647086802408";

const metaPixelScript = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');
`;

/* =========================================================
   ROOT LAYOUT
========================================================= */

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${workSans.variable}`}
    >
      <head>
        {/* Structured Data – this one is fine as a normal script */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>

      <body className="min-h-screen flex flex-col">
        {/* ===== Google Tag Manager ===== */}
        <Script
          id="gtm"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-K3JBLV4T"
        />

        {/* ===== Google Ads (AW) ===== */}
        <Script
          id="gtag-aw"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=AW-18166665273"
        />
        <Script id="gtag-aw-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18166665273');
          `}
        </Script>

        {/* ===== Google Analytics (GA4) ===== */}
        <Script
          id="gtag-ga4"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-SNGVTX6F4H"
        />
        <Script id="gtag-ga4-config" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-SNGVTX6F4H');
          `}
        </Script>

        {/* ===== Meta Pixel ===== */}
        <Script
          id="meta-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{ __html: metaPixelScript }}
        />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>

        <AuthProvider>
          <Navbar />
          <LenisScroll>
            <main className="flex-1">{children}</main>
          </LenisScroll>
          <Footer />
          <CartDrawer />
        </AuthProvider>
      </body>
    </html>
  );
}
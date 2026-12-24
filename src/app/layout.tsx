import type { Metadata } from "next";
import localFont from "next/font/local";
import { Cormorant_Garamond, Amiri, IBM_Plex_Sans_Arabic } from "next/font/google";
import { headers } from "next/headers";
import Script from "next/script";
import "./globals.css";
import favicon from "./Favicon.png";
import WhatsappBottomChat from "@/components/WhatsappBottomChat";
import AnalyticsClickTracking from "@/components/AnalyticsClickTracking";
import { Locale } from "@/lib/translations";
import { PAGE_SEO, getSiteUrl } from "@/lib/site-metadata";
import { getLocaleDirection, isValidLocale } from "@/lib/utils";

const gtmId = "GTM-M72VD7D9";

const montserrat = localFont({
  variable: "--font-montserrat",
  display: "swap",
  src: [
    { path: "./fonts/montserrat-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/montserrat-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/montserrat-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/montserrat-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/montserrat-800.woff2", weight: "800", style: "normal" },
  ],
});

// Editorial display serif (EN) + Arabic display/body faces for the international redesign.
const displaySerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const arabicDisplay = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-display-ar",
  display: "swap",
});

const arabicSans = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-ar",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: PAGE_SEO.home.en.title,
  description: PAGE_SEO.home.en.description,
  icons: {
    icon: favicon.src,
    shortcut: favicon.src,
    apple: favicon.src,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = await headers();
  const localeHeader = headersList.get("x-locale");
  const locale: Locale =
    localeHeader && isValidLocale(localeHeader) ? localeHeader : "en";
  const dir = getLocaleDirection(locale);

  return (
    <html
      lang={locale}
      dir={dir}
      translate="no"
      className={`notranslate ${montserrat.variable} ${displaySerif.variable} ${arabicDisplay.variable} ${arabicSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="google" content="notranslate" />
        <meta name="google-site-verification" content="av7Wi4C2qtMEgtF_mxjtKr_ZYQc2WF7c27YwM2pxstc" />
        <script
          id="gtm-script"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());`,
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18519940451"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`gtag('config', 'AW-18519940451');`}
        </Script>
      </head>
      <body
        className="antialiased"
        suppressHydrationWarning
      >
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        <AnalyticsClickTracking />
        <WhatsappBottomChat />
      </body>
    </html>
  );
}

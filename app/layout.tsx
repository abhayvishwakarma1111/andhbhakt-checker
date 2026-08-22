import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://andhbhaktchecker.vercel.app"
  ),

  title: {
    default: "Andhbhakt Checker — Are You Andhbhakt?",
    template: "%s | Andhbhakt Checker",
  },

  description:
    "Are you an Andhbhakt? Take the completely unscientific Andhbhakt Checker and discover your political devotion level.",

  applicationName: "Andhbhakt Checker",

  authors: [
    {
      name: "Andhbhakt Checker",
    },
  ],

  creator: "Andhbhakt Checker",

  keywords: [
    "Andhbhakt Checker",
    "Andhbhakt Calculator",
    "Andhbhakt Test",
    "political quiz",
    "Indian political quiz",
    "political satire",
    "fun quiz",
    "Indian satire",
    "WhatsApp University",
  ],

  openGraph: {
    title: "Andhbhakt Checker — Are You Andhbhakt?",
    description:
      "Scientifically questionable. Emotionally accurate. Take the test and discover your political devotion level.",
    type: "website",
    siteName: "Andhbhakt Checker",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "Andhbhakt Checker — Are You Andhbhakt?",
    description:
      "Scientifically questionable. Emotionally accurate. Take the test.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        
        
        
        
      </head>
      <body>
        <Script
  async
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7292621289646718"
  crossOrigin="anonymous"
  strategy="afterInteractive"
/>
     <Script
  src="https://www.googletagmanager.com/gtag/js?id=G-GWSWVGSJYY"
  strategy="afterInteractive"
/>

<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', 'G-GWSWVGSJYY');
  `}
</Script>
        
        {children}
        <Analytics />
      </body>
    </html>
  );
}
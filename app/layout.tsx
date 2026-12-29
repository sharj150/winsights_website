import type { Metadata } from "next";
import { leagueSpartan } from "./brand-fonts";
import "./globals.css";
import { IS_PREVIEW } from "@/lib/preview";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.winsightsmarkets.com"),
  title: {
    default: "Markets made easy: UK investing and trading education",
    template: "%s | Winsights",
  },
  description: "Jargon-free market research and education for UK investors and traders. Daily briefings, trade ideas, live news and 1:1 support on WhatsApp. Try 30 days free.",
  applicationName: "Winsights",
  authors: [{ name: "Winsights" }],
  creator: "Winsights",
  publisher: "Winsights Group Limited",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "Winsights",
    title: "Markets made easy: UK investing and trading education",
    description: "Jargon-free market research and education for UK investors and traders. Daily briefings, trade ideas, live news and 1:1 support on WhatsApp. Try 30 days free.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Winsights: understand the market before you invest in it",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@joinwinsights",
    title: "Markets made easy: UK investing and trading education",
    description: "Jargon-free market research and education for UK investors and traders. Daily briefings, trade ideas, live news and 1:1 support on WhatsApp. Try 30 days free.",
    images: ["/og-image.png"],
  },
  robots: IS_PREVIEW ? { index: false, follow: false } : {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  } : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#001470" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Winsights",
              legalName: "Winsights Group Limited",
              identifier: {
                "@type": "PropertyValue",
                propertyID: "Companies House company number",
                value: "16813424",
              },
              description: "Market research and education for UK investors and traders.",
              url: "https://www.winsightsmarkets.com",
              logo: "https://www.winsightsmarkets.com/icon-512.png",
              email: "winsights@winsightsmarkets.com",
              founder: {
                "@type": "Person",
                name: "Sharjeel Khatri",
                jobTitle: "Founder",
              },
              sameAs: [
                "https://instagram.com/joinwinsights/",
                "https://x.com/joinwinsights",
                "https://www.tiktok.com/@joinwinsights",
                "https://uk.trustpilot.com/review/winsightsmarkets.com",
                "https://find-and-update.company-information.service.gov.uk/company/16813424",
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Winsights",
              alternateName: ["Winsights Markets", "WINSIGHTS"],
              url: "https://www.winsightsmarkets.com/",
            }),
          }}
        />
      </head>
      <body className={`${leagueSpartan.variable} font-sans antialiased`}>
        {IS_PREVIEW && <div className="preview-bar">PREVIEW · not the live site · checkout is switched off</div>}
        {children}
        {IS_PREVIEW && (
          <div id="checkout-preview" className="preview-checkout" role="dialog" aria-label="Checkout preview">
            <div>
              <strong>This is where the secure Stripe checkout opens.</strong>
              <p>You’ve reached the end of the test. Nothing has been paid and no details were taken.</p>
              <a href="#membership">Back to the page</a>
            </div>
          </div>
        )}
      </body>
    </html>
  );
}


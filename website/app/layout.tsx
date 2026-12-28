import { getT } from "@/lib/text";
import T from "@/components/T";
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import GoogleAdsScript from "@/components/analytics/GoogleAdsScript";
import AnalyticsScripts from "@/components/analytics/AnalyticsScripts";
import Header from "@/components/sections/Header";
import CustomBlocks from "@/components/CustomBlocks";
import Footer from "@/components/sections/Footer";
import FloatingActions from "@/components/sections/FloatingActions";
import { Toaster } from "@/components/ui/sonner";
import { absoluteUrl } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";
import { SiteContentProvider } from "@/components/SiteContent";
import { getBusiness } from "@/lib/business";
import { getContent } from "@/lib/content";
import "./globals.css";

// Re-read admin panel content at most once a minute.
export const revalidate = 60;

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingSiteVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
  weight: ["400", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f59e0b",
};

export async function generateMetadata(): Promise<Metadata> {
  const tx = await getT();
  return {
  metadataBase: new URL(SITE_URL),
  title: tx("Cash for Gold in Lajpat Nagar, Delhi | Viraj Jewellers"),
  description:
    tx("Learn how Viraj Jewellers evaluates gold in Lajpat Nagar, Delhi, including purity testing, rate estimates, documents, and ways to contact the store."),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  verification: {
    google: googleSiteVerification || undefined,
    other: bingSiteVerification ? { "msvalidate.01": bingSiteVerification } : undefined,
  },
  icons: { icon: "/favicon.ico" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: tx("Cash for Gold in Lajpat Nagar, Delhi | Viraj Jewellers"),
    description:
      tx("Learn how Viraj Jewellers evaluates gold in Lajpat Nagar, Delhi, including purity testing, rate estimates, documents, and ways to contact the store."),
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    images: [
      {
        url: absoluteUrl("/images/cash-for-gold-lajpat-nagar.jpg"),
        width: 1200,
        height: 630,
        alt: tx("Viraj Jewellers gold evaluation service"),
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: tx("Cash for Gold in Lajpat Nagar, Delhi | Viraj Jewellers"),
    description:
      tx("Learn how Viraj Jewellers evaluates gold in Lajpat Nagar, Delhi."),
    images: [absoluteUrl("/images/cash-for-gold-lajpat-nagar.jpg")],
  },
};
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const tx = await getT();
  const [business, banners, services, about, homeChecklist, pages, custom] = await Promise.all([
    getBusiness(),
    getContent("banners"),
    getContent("services"),
    getContent("about"),
    getContent("homeChecklist"),
    getContent("pages"),
    getContent("custom"),
  ]);
  // A page of its own is rendered on the server, so only its menu entry is sent to every page.
  const shared = custom.items.filter((i) => i.published).map((i) => (i.place === "own" ? { ...i, body: "" } : i));

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: absoluteUrl("/images/viraj-jewellers-wordmark.jpg"),
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#primaryimage`,
        contentUrl: absoluteUrl("/images/cash-for-gold-lajpat-nagar.jpg"),
        name: "Gold evaluation in Lajpat Nagar",
        caption: "Gold jewellery evaluation service in Lajpat Nagar, Delhi",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <html lang="en-IN" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} bg-gradient-to-br from-amber-50 to-yellow-50 font-sans antialiased`}
      >
        <GoogleAdsScript />
        <AnalyticsScripts />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData, (_, v) => tx(v)) }}
        />
        <SiteContentProvider value={{ business, banners, services, about, homeChecklist, pages: { text: pages.text.filter((e) => e.to !== e.from) }, custom: { items: shared } }}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-yellow-600 focus:px-4 focus:py-2 focus:text-white"
          ><T>{"Skip to main content"}</T></a>
          <Header />
          <ErrorBoundary>
            <main id="main-content">{children}<CustomBlocks /></main>
          </ErrorBoundary>
          <Footer />
          <FloatingActions />
        </SiteContentProvider>
        <Toaster />
      </body>
    </html>
  );
}

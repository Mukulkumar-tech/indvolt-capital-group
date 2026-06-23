import type { Metadata } from "next";
import "./globals.css";
import { CursorGlow } from "@/components/site/cursor-glow";
import { FloatingActions } from "@/components/site/floating-actions";
import { Footer } from "@/components/site/footer";
import { LoadingScreen } from "@/components/site/loading-screen";
import { Navbar } from "@/components/site/navbar";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";

export const metadata: Metadata = {
  title: "IndVolt Capital Group | Premium Real Estate Investment",
  description:
    "Build wealth through curated premium real estate investments with institutional diligence, transparent advisory, and portfolio intelligence.",
  keywords: [
    "IndVolt Capital Group",
    "real estate investment",
    "luxury real estate",
    "commercial property investment",
    "premium property advisory",
    "India real estate"
  ],
  metadataBase: new URL("https://indvoltcapitalgroup.com"),
  openGraph: {
    title: "IndVolt Capital Group",
    description: "Invest in premium properties with confidence.",
    url: "https://indvoltcapitalgroup.com",
    siteName: "IndVolt Capital Group",
    images: [
      {
        url: "/images/hero-skyline.jpg",
        width: 2400,
        height: 1600,
        alt: "Luxury city skyline representing premium real estate investment"
      }
    ],
    locale: "en_IN",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "IndVolt Capital Group",
    description: "Building Wealth Through Real Estate",
    images: ["/images/hero-skyline.jpg"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SmoothScrollProvider>
          <LoadingScreen />
          <CursorGlow />
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
          <FloatingActions />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

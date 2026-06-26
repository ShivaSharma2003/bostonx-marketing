import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://bostonxmarketing.com"),
  title: {
    default: "BostonX Marketing | Digital Growth Agency for Ads, SEO, Websites & Social Media",
    template: "%s | BostonX Marketing",
  },
  description:
    "BostonX Marketing helps businesses grow with Google Ads, Meta Ads, social media management, commercial video, website deployment, landing page optimization, SEO and AEO.",
  openGraph: {
    title: "BostonX Marketing",
    description:
      "Performance ads, social media, websites, landing pages, SEO, AEO, and commercial video for ambitious businesses.",
    url: "https://bostonxmarketing.com",
    siteName: "BostonX Marketing",
    images: [{ url: "/logo-bxm.png", width: 1200, height: 630, alt: "BostonX Marketing logo" }],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "512x512" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

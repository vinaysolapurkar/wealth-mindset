import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "WealthMindset — Master the Principles of Wealth",
    template: "%s | WealthMindset",
  },
  description:
    "Transform your financial destiny with timeless wealth principles inspired by Think and Grow Rich. Courses, articles, and a community for serious wealth builders.",
  keywords: [
    "wealth mindset",
    "financial freedom",
    "Think and Grow Rich",
    "success principles",
    "wealth building",
    "financial education",
    "Napoleon Hill",
  ],
  authors: [{ name: "WealthMindset" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://wealthmindset.com",
    siteName: "WealthMindset",
    title: "WealthMindset — Master the Principles of Wealth",
    description:
      "Transform your financial destiny with timeless wealth principles. Join 50,000+ wealth builders.",
  },
  twitter: {
    card: "summary_large_image",
    title: "WealthMindset — Master the Principles of Wealth",
    description:
      "Transform your financial destiny with timeless wealth principles.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}

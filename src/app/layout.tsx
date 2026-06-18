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
    default: "YogaFlowGuide — Your Complete Path to Yoga Mastery",
    template: "%s | YogaFlowGuide",
  },
  description:
    "Transform your yoga practice with comprehensive guides, sequences, and philosophy inspired by Christina Brown's The Yoga Bible. Courses, articles, and community for every practitioner.",
  keywords: [
    "yoga",
    "yoga poses",
    "yoga sequences",
    "meditation",
    "breathwork",
    "yoga philosophy",
    "yoga for beginners",
    "advanced yoga",
    "pranayama",
    "yoga lifestyle",
  ],
  authors: [{ name: "YogaFlowGuide" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yogaflowguide.com",
    siteName: "YogaFlowGuide",
    title: "YogaFlowGuide — Your Complete Path to Yoga Mastery",
    description:
      "Transform your yoga practice with timeless wisdom and modern guidance. Join thousands of practitioners.",
  },
  twitter: {
    card: "summary_large_image",
    title: "YogaFlowGuide — Your Complete Path to Yoga Mastery",
    description:
      "Discover your practice. Transform your life. Join YogaFlowGuide.",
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

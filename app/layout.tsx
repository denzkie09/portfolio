import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "John Denlie Pahang | Developer Portfolio",
    template: "%s | John Denlie Pahang",
  },
  description:
    "Interactive portfolio of John Denlie Pahang, a web developer building modern full-stack applications.",
  openGraph: {
    title: "John Denlie Pahang | Developer Portfolio",
    description:
      "Interactive portfolio with a live sandbox, in-browser terminal, and project case studies.",
    type: "website",
    siteName: "John Denlie Pahang",
  },
  twitter: {
    card: "summary_large_image",
    title: "John Denlie Pahang | Developer Portfolio",
    description:
      "Interactive portfolio with a live sandbox, in-browser terminal, and project case studies.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main" tabIndex={-1} className="flex-1 pt-16 outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
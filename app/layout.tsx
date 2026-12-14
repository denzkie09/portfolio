import type { Metadata } from "next";
import { Archivo, JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import { SITE_URL } from "@/lib/site";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "John Denlie Pahang | Web Developer in Cebu",
    template: "%s | John Denlie Pahang",
  },
  description:
    "John Denlie Pahang is a web developer in Cebu, Philippines. From the repair bench to the browser: Next.js, TypeScript, Supabase, and some smart contracts.",
  openGraph: {
    title: "John Denlie Pahang | Web Developer in Cebu",
    description:
      "From the repair bench to the browser. Web developer in Cebu, Philippines.",
    type: "website",
    siteName: "John Denlie Pahang",
  },
  twitter: {
    card: "summary_large_image",
    title: "John Denlie Pahang | Web Developer in Cebu",
    description:
      "From the repair bench to the browser. Web developer in Cebu, Philippines.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}
    >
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
import { Session } from "@/components/Session";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const revalidate = 900;
export const metadata: Metadata = {
  title: "Hassaan Editions · Muhammad Hassaan Khan",
  description:
    "Digital workbooks, templates and developer guides by Muhammad Hassaan Khan.",
  metadataBase: new URL("https://store.muhammadhassaankhan.com"),
  openGraph: {
    title: "Hassaan Editions · Muhammad Hassaan Khan",
    description:
      "Digital workbooks, templates and developer guides by Muhammad Hassaan Khan.",
    url: "https://store.muhammadhassaankhan.com",
    siteName: "Muhammad Hassaan Khan Store",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassaan Editions · Muhammad Hassaan Khan",
    description:
      "Digital workbooks, templates and developer guides by Muhammad Hassaan Khan.",
    creator: "@HassaanInspires",
  },
  robots: {
    index: false,
    follow: false,
  },
};

import { Header } from "@/components/Shop";

import Link from "next/link";

import { getItems } from "@/lib/shop";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = await getItems();
  return (
    <html lang="en" data-font="geist">
      <body
        data-theme="a"
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} font-sans antialiased min-h-screen bg-zinc-50 text-zinc-950 selection:bg-zinc-200 selection:text-zinc-900`}
      >
        <Session>
          <Header
            items={products}
            preview={process.env.VERCEL_ENV !== "production"}
          />
          {children}
        </Session>
        <footer className="hk-wrap hk-foot">
          <strong>
            © {new Date().getFullYear()} Hassaan Editions · Operated by Muhammad
            Hassaan Khan
          </strong>
          <Link href="/pricing">Pricing</Link>
          <Link href="/catalog">Shop</Link>
          <Link href="/about">About</Link>
          <Link href="/help">Download help</Link>
          <Link href="/license">License</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/refunds">Refund Policy</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
        </footer>
      </body>
    </html>
  );
}

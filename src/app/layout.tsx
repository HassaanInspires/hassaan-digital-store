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

export const revalidate=900;
export const metadata: Metadata = {
  title: "Hassaan Supply · Muhammad Hassaan Khan",
  description:
    "Digital workbooks, templates and developer guides by Muhammad Hassaan Khan.",
  metadataBase: new URL("https://store.muhammadhassaankhan.com"),
  openGraph: {
    title: "Hassaan Supply · Muhammad Hassaan Khan",
    description:
      "Digital workbooks, templates and developer guides by Muhammad Hassaan Khan.",
    url: "https://store.muhammadhassaankhan.com",
    siteName: "Muhammad Hassaan Khan Store",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hassaan Supply · Muhammad Hassaan Khan",
    description:
      "Digital workbooks, templates and developer guides by Muhammad Hassaan Khan.",
    creator: "@HassaanInspires",
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { Header } from "@/components/Shop";
import { CmdKMenu } from "@/components/ui/CmdKMenu";
import Link from "next/link";
import Script from "next/script";
import {getItems} from "@/lib/shop";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = await getItems();
  return (
    <html lang="en" data-palette="emerald" data-font="geist">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} font-sans antialiased min-h-screen bg-zinc-50 text-zinc-950 selection:bg-zinc-200 selection:text-zinc-900`}
      >
        <CmdKMenu products={products.map(x=>({...x,id:x.href}))} />
        <Header items={products}/>
        {children}
        <footer className="hk-wrap hk-foot">
          <strong>© {new Date().getFullYear()} Muhammad Hassaan Khan</strong>
          <Link href="/catalog">Shop</Link><Link href="/partners">Partners</Link>
          <Link href="/contact">Contact</Link><Link href="/refunds">Refunds</Link>
          <Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link>
        </footer>
        <Script src="https://app.lemonsqueezy.com/js/lemon.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

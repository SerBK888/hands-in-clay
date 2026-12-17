import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LocalBusinessJsonLd } from "@/components/local-business-json-ld";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://www.handsinclay.eu";
const title = "Hands in Clay — Pottery Workshops in Lovište, Pelješac | Dalmatia, Croatia";
const description =
  "Pottery workshops in Lovište on Pelješac, southern Dalmatia, Croatia. Shape, glaze, and fire your own creations at Hands in Clay (Ruke u glini).";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_HR",
    url: siteUrl,
    siteName: "Hands in Clay",
    title,
    description,
    images: [
      {
        url: "/gallery/wheel-teaching.png",
        width: 1200,
        height: 800,
        alt: "Pottery workshop at Hands in Clay in Lovište, Pelješac",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/gallery/wheel-teaching.png"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LocalBusinessJsonLd />
        {children}
      </body>
    </html>
  );
}

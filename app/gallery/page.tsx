import { GalleryPageContent } from "@/components/gallery-page-content";
import type { Metadata } from "next";

const title = "Gallery — Hands in Clay | Pottery from Lovište, Pelješac";
const description =
  "Browse handcrafted pottery, ceramics, and sculptures made at Hands in Clay in Lovište on Pelješac, southern Dalmatia, Croatia.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title,
    description,
    url: "/gallery",
    images: [
      {
        url: "/gallery/turquoise-bowl-top.png",
        alt: "Handcrafted pottery from Hands in Clay, Pelješac",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/gallery/turquoise-bowl-top.png"],
  },
};

export default function GalleryPage() {
  return <GalleryPageContent />;
}

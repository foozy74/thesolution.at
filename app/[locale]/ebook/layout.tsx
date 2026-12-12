import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-Book Katalog — thesolution.at",
  description: "Interner durchsuchbarer E-Book Katalog auf thesolution.at.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function EbookLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import { buildMetadata } from "@/components/MetaTags";

export const metadata = buildMetadata({
  title: "Products - thesolution.at | AI & SaaS Lösungen",
  description: "SaaS-Produkte aus Europa: PflegschaftsKonto.at, openGym, Analyse Stock Agent, Prediction Engine und Matrix Messenger — DSGVO-konform mit höchstem Datenschutz.",
  canonical: "/tools/product",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import { buildMetadata } from "@/components/MetaTags";

export const metadata = buildMetadata({
  title: "Products - thesolution.at | AI & SaaS Lösungen",
  description: "SaaS- & Clean-Tech-Produkte aus Europa: PflegschaftsKonto.at, openGym, Energiezelle Hertha-Firnberg, Analyse Stock Agent und Prediction Engine — DSGVO-konform mit höchstem Datenschutz.",
  canonical: "/tools/product",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

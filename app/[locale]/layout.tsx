import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import "../globals.css";

const SITE_URL = "https://thesolution.at";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const canonical = locale === routing.defaultLocale ? `${SITE_URL}/` : `${SITE_URL}/${locale}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical,
      languages: {
        de: `${SITE_URL}/`,
        en: `${SITE_URL}/en`,
        "x-default": `${SITE_URL}/`,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      title: t("metaTitle"),
      description: t("metaDescription"),
      siteName: tCommon("siteName"),
      locale: locale === "de" ? "de_AT" : "en_US",
      images: [{ url: `${SITE_URL}/logo.jpeg`, width: 1008, height: 1008, alt: t("metaTitle") }],
    },
    twitter: {
      card: "summary_large_image",
      title: t("metaTitle"),
      description: t("metaDescription"),
      images: [`${SITE_URL}/logo.jpeg`],
    },
    icons: {
      icon: "/favicon.jpeg",
      shortcut: "/favicon.jpeg",
      apple: "/favicon.jpeg",
    },
  };
}

function buildOrganizationJsonLd(locale: string) {
  const isDe = locale === "de";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": `${SITE_URL}/#organization`,
        name: "the solution — The Solution Virtualization Consolidation Company e.U.",
        alternateName: "thesolution.at",
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.jpeg`,
          width: 1008,
          height: 1008,
        },
        image: `${SITE_URL}/logo.jpeg`,
        description: isDe
          ? "Herstellerunabhängige Enterprise-Architektur für Virtualisierung, souveräne Hybrid-Cloud- & Kubernetes-Infrastruktur und Private AI in Wien & DACH."
          : "Vendor-independent enterprise architecture for virtualization, sovereign hybrid cloud & Kubernetes infrastructure, and Private AI based in Vienna, Austria.",
        email: "office@thesolution.at",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Hertha-Firnberg-Straße 9-3-307",
          addressLocality: "Wien",
          postalCode: "1100",
          addressCountry: "AT",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 48.1652755,
          longitude: 16.3768853,
        },
        founder: { "@id": `${SITE_URL}/#person` },
        areaServed: [
          { "@type": "Country", name: "Austria" },
          { "@type": "Country", name: "Germany" },
          { "@type": "Country", name: "Switzerland" },
        ],
        sameAs: [
          "https://www.linkedin.com/in/j%C3%BCrgen-m%C3%BCller-b4792a57",
          "https://github.com/foozy74",
        ],
        knowsAbout: [
          "VMware Cloud Foundation (VCF 9)",
          "VMware vSphere & vSAN",
          "CloudShift VM Migration (OLVM, Proxmox, Hyper-V)",
          "Kubernetes, KubeVirt & Cilium",
          "Sovereign Private AI & Confidential Computing",
          "Terraform & Infrastructure-as-Code (AWS, OCI, GCP)",
          "Databricks Lakehouse",
        ],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Jürgen Müller",
        jobTitle: "Founder & Principal Cloud Architect",
        worksFor: { "@id": `${SITE_URL}/#organization` },
        url: `${SITE_URL}/team`,
        sameAs: [
          "https://www.linkedin.com/in/j%C3%BCrgen-m%C3%BCller-b4792a57",
          "https://github.com/foozy74",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "thesolution.at",
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: isDe ? "de-AT" : "en",
      },
    ],
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations("common");
  const jsonLd = buildOrganizationJsonLd(locale);

  return (
    <html lang={locale}>
      <body>
        <a href="#main-content" className="skip-link">
          {t("skipToContent")}
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <CookieBanner />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

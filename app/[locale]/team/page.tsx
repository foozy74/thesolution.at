import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import TeamContent from "./TeamContent";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "team" });
  const siteUrl = "https://thesolution.at";
  const canonical = locale === "de" ? `${siteUrl}/team` : `${siteUrl}/${locale}/team`;

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical,
      languages: {
        de: `${siteUrl}/team`,
        en: `${siteUrl}/en/team`,
        "x-default": `${siteUrl}/team`,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      title: t("metaTitle"),
      description: t("metaDescription"),
      siteName: "thesolution.at",
      locale: locale === "de" ? "de_AT" : "en_US",
      images: [
        {
          url: `${siteUrl}/logo.jpeg`,
          width: 1008,
          height: 1008,
          alt: t("metaTitle"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("metaTitle"),
      description: t("metaDescription"),
      images: [`${siteUrl}/logo.jpeg`],
    },
  };
}

export default async function TeamPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <TeamContent />;
}

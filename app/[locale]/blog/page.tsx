import type { Metadata } from "next";
import { Headphones } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { formatBlogDate, getAllBlogPosts, type BlogLocale } from "@/lib/blog";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  const siteUrl = "https://thesolution.at";
  const canonical = locale === "de" ? `${siteUrl}/blog` : `${siteUrl}/${locale}/blog`;

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical,
      languages: {
        de: `${siteUrl}/blog`,
        en: `${siteUrl}/en/blog`,
        "x-default": `${siteUrl}/blog`,
      },
    },
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      url: canonical,
      type: "website",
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

export default async function BlogIndexPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");
  const lang: BlogLocale = locale === "en" ? "en" : "de";
  const posts = getAllBlogPosts();

  return (
    <section className="container" style={{ paddingTop: "8rem", paddingBottom: "4rem", minHeight: "100vh" }}>
      <div style={{ maxWidth: "820px", margin: "0 auto 3.5rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3rem)", marginBottom: "1rem" }}>
          {t("titlePrefix")} <span className="gradient-text">{t("titleHighlight")}</span>
        </h1>
        <p style={{ fontSize: "1.15rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
          {t("subtitle")}
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "2rem", maxWidth: "920px", margin: "0 auto" }}>
        {posts.map((post) => {
          const content = post[lang];
          return (
            <article
              key={post.slug}
              className="glass"
              style={{
                padding: "2.25rem",
                borderRadius: "var(--card-radius)",
                border: "1px solid var(--glass-border)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.9rem", flexWrap: "wrap", marginBottom: "0.9rem" }}>
                <span
                  className="px-2.5 py-1 text-[11px] uppercase tracking-wider font-bold rounded"
                  style={{
                    background: "rgba(125, 211, 192, 0.14)",
                    color: "var(--accent-teal)",
                    border: "1px solid rgba(125, 211, 192, 0.25)",
                  }}
                >
                  {content.category}
                </span>
                <time dateTime={post.date} style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                  {formatBlogDate(post.date, lang)}
                </time>
                {post.audio && (
                  <span
                    className="px-2.5 py-1 text-[11px] uppercase tracking-wider font-bold rounded"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      background: "rgba(91, 155, 213, 0.14)",
                      color: "var(--accent-blue)",
                      border: "1px solid rgba(91, 155, 213, 0.3)",
                    }}
                  >
                    <Headphones size={12} strokeWidth={2} />
                    <span>
                      {t("audioBadge")} · {post.audio.duration}
                    </span>
                  </span>
                )}
              </div>

              <h2 style={{ fontSize: "1.6rem", fontWeight: 700, marginBottom: "0.9rem", lineHeight: 1.3 }}>
                <Link
                  href={`/blog/${post.slug}`}
                  style={{ color: "var(--text-primary)", textDecoration: "none" }}
                >
                  {content.title}
                </Link>
              </h2>

              <p style={{ color: "var(--text-secondary)", lineHeight: 1.75, marginBottom: "1.25rem" }}>
                {content.summary}
              </p>

              <ul style={{ margin: "0 0 1.5rem", paddingLeft: "1.25rem", color: "var(--text-secondary)", lineHeight: 1.7, fontSize: "0.95rem" }}>
                {content.highlights.map((item) => (
                  <li key={item} style={{ marginBottom: "0.35rem" }}>
                    {item}
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-[10px] uppercase tracking-wider font-bold bg-white/5 text-slate-400 rounded border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  style={{ color: "var(--accent-teal)", fontWeight: 700, textDecoration: "none", fontSize: "0.95rem" }}
                >
                  {t("readMore")} →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

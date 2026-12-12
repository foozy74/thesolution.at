import type { Metadata } from "next";
import { Download, Headphones } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link, routing } from "@/i18n/routing";
import { BLOG_POSTS, formatBlogDate, getBlogPost, type BlogLocale } from "@/lib/blog";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    BLOG_POSTS.map((post) => ({ locale, slug: post.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  const lang: BlogLocale = locale === "en" ? "en" : "de";
  const content = post[lang];
  const siteUrl = "https://thesolution.at";
  const canonical =
    locale === "de" ? `${siteUrl}/blog/${slug}` : `${siteUrl}/${locale}/blog/${slug}`;

  const ogImagePath = post.image?.src ?? "/logo.jpeg";
  const ogImageUrl = ogImagePath.startsWith("http") ? ogImagePath : `${siteUrl}${ogImagePath}`;
  const ogImageAlt = post.image
    ? lang === "en"
      ? post.image.altEn
      : post.image.altDe
    : content.title;

  return {
    title: `${content.title} — thesolution.at`,
    description: content.summary,
    alternates: {
      canonical,
      languages: {
        de: `${siteUrl}/blog/${slug}`,
        en: `${siteUrl}/en/blog/${slug}`,
        "x-default": `${siteUrl}/blog/${slug}`,
      },
    },
    openGraph: {
      title: content.title,
      description: content.summary,
      url: canonical,
      type: "article",
      publishedTime: post.date,
      siteName: "thesolution.at",
      locale: locale === "de" ? "de_AT" : "en_US",
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.title,
      description: content.summary,
      images: [ogImageUrl],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const post = getBlogPost(slug);
  if (!post) {
    notFound();
  }

  const t = await getTranslations("blog");
  const lang: BlogLocale = locale === "en" ? "en" : "de";
  const content = post[lang];
  const siteUrl = "https://thesolution.at";
  const postUrl =
    locale === "de" ? `${siteUrl}/blog/${slug}` : `${siteUrl}/${locale}/blog/${slug}`;
  const imageSrc = post.image?.src ?? "/logo.jpeg";
  const imageUrl = imageSrc.startsWith("http") ? imageSrc : `${siteUrl}${imageSrc}`;

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: content.title,
    description: content.summary,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: lang === "de" ? "de-AT" : "en",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    url: postUrl,
    image: [imageUrl],
    keywords: post.tags.join(", "),
    articleSection: content.category,
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Jürgen Müller",
      url: `${siteUrl}/team`,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "the solution — The Solution Virtualization Consolidation Company e.U.",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.jpeg`,
      },
    },
  };

  return (
    <section className="container" style={{ paddingTop: "8rem", paddingBottom: "4rem", minHeight: "100vh" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <article
        className="glass"
        style={{
          maxWidth: "840px",
          margin: "0 auto",
          padding: "clamp(1.75rem, 4vw, 3rem)",
          borderRadius: "var(--card-radius)",
          border: "1px solid var(--glass-border)",
        }}
      >
        <div style={{ marginBottom: "1.5rem" }}>
          <Link
            href="/blog"
            style={{ color: "var(--accent-teal)", textDecoration: "none", fontSize: "0.95rem", fontWeight: 600 }}
          >
            ← {t("backToBlog")}
          </Link>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.9rem", flexWrap: "wrap", marginBottom: "1rem" }}>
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
        </div>

        <h1 style={{ fontSize: "clamp(1.9rem, 4vw, 2.6rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: "1.25rem" }}>
          {content.title}
        </h1>

        <p style={{ fontSize: "1.125rem", color: "var(--text-primary)", lineHeight: 1.75, marginBottom: "2rem" }}>
          {content.summary}
        </p>

        {post.image && (
          <figure
            style={{
              margin: "0 0 2.25rem",
              padding: "0.75rem",
              borderRadius: "14px",
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid var(--glass-border)",
            }}
          >
            <img
              src={post.image.src}
              alt={lang === "en" ? post.image.altEn : post.image.altDe}
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "10px",
                display: "block",
              }}
            />
            {(lang === "en" ? post.image.captionEn : post.image.captionDe) && (
              <figcaption
                style={{
                  marginTop: "0.65rem",
                  fontSize: "0.85rem",
                  color: "var(--text-secondary)",
                  textAlign: "center",
                }}
              >
                {lang === "en" ? post.image.captionEn : post.image.captionDe}
              </figcaption>
            )}
          </figure>
        )}

        {post.audio && (
          <div
            style={{
              marginBottom: "2.25rem",
              padding: "1.25rem 1.4rem",
              borderRadius: "14px",
              background: "rgba(91, 155, 213, 0.08)",
              border: "1px solid rgba(125, 211, 192, 0.28)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
                flexWrap: "wrap",
                marginBottom: "0.65rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <Headphones size={18} strokeWidth={1.8} style={{ color: "var(--accent-teal)", flexShrink: 0 }} />
                <strong style={{ color: "var(--text-primary)", fontSize: "1rem" }}>
                  {lang === "en" ? post.audio.titleEn : post.audio.titleDe}
                </strong>
              </div>
              <span
                className="px-2 py-0.5 text-[11px] uppercase tracking-wider font-bold rounded"
                style={{
                  background: "rgba(125, 211, 192, 0.14)",
                  color: "var(--accent-teal)",
                  border: "1px solid rgba(125, 211, 192, 0.25)",
                }}
              >
                {t("audioBadge")} · {post.audio.duration}
              </span>
            </div>

            {(lang === "en" ? post.audio.noteEn : post.audio.noteDe) && (
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "0.85rem", lineHeight: 1.55 }}>
                {lang === "en" ? post.audio.noteEn : post.audio.noteDe}
              </p>
            )}

            <audio
              controls
              preload="metadata"
              style={{ width: "100%", height: "42px", borderRadius: "8px" }}
              aria-label={lang === "en" ? post.audio.titleEn : post.audio.titleDe}
            >
              <source src={post.audio.src} type={post.audio.mimeType} />
              {t("audioFallback")}
            </audio>

            <div style={{ marginTop: "0.65rem" }}>
              <a
                href={post.audio.src}
                download
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  color: "var(--accent-teal)",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                <Download size={14} strokeWidth={2} />
                <span>{t("audioDownload")}</span>
              </a>
            </div>
          </div>
        )}

        {content.sections.map((section, idx) => (
          <div key={idx} style={{ marginBottom: "1.75rem" }}>
            {section.heading && (
              <h2 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.75rem", color: "var(--accent-teal)" }}>
                {section.heading}
              </h2>
            )}
            {section.paragraphs?.map((para, pIdx) => (
              <p key={pIdx} style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "0.9rem" }}>
                {para}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul style={{ margin: "0.5rem 0 0", paddingLeft: "1.3rem", color: "var(--text-secondary)", lineHeight: 1.75 }}>
                {section.bullets.map((b) => (
                  <li key={b} style={{ marginBottom: "0.5rem" }}>
                    {b}
                  </li>
                ))}
              </ul>
            )}
            {section.table && (
              <div
                style={{
                  overflowX: "auto",
                  marginTop: "1rem",
                  borderRadius: "10px",
                  border: "1px solid var(--glass-border)",
                }}
              >
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontSize: "0.92rem",
                    lineHeight: 1.6,
                  }}
                >
                  <thead>
                    <tr style={{ background: "rgba(125, 211, 192, 0.1)" }}>
                      {section.table.headers.map((h) => (
                        <th
                          key={h}
                          style={{
                            textAlign: "left",
                            padding: "0.75rem 0.9rem",
                            color: "var(--text-primary)",
                            fontWeight: 700,
                            borderBottom: "1px solid var(--glass-border)",
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        style={{
                          borderBottom:
                            rIdx < section.table!.rows.length - 1 ? "1px solid var(--glass-border)" : "none",
                        }}
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            style={{
                              padding: "0.75rem 0.9rem",
                              verticalAlign: "top",
                              color: cIdx === 0 ? "var(--text-primary)" : "var(--text-secondary)",
                              fontWeight: cIdx === 0 ? 600 : 400,
                            }}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {section.code && (
              <div
                style={{
                  marginTop: "1rem",
                  borderRadius: "10px",
                  overflow: "hidden",
                  border: "1px solid var(--glass-border)",
                  background: "rgba(6, 10, 18, 0.85)",
                }}
              >
                {section.code.label && (
                  <div
                    style={{
                      padding: "0.5rem 0.9rem",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "var(--accent-teal)",
                      borderBottom: "1px solid var(--glass-border)",
                      background: "rgba(125, 211, 192, 0.06)",
                    }}
                  >
                    {section.code.label}
                  </div>
                )}
                <pre
                  style={{
                    margin: 0,
                    padding: "0.95rem 1rem",
                    overflowX: "auto",
                    fontSize: "0.86rem",
                    lineHeight: 1.6,
                    color: "#e2e8f0",
                    fontFamily: "var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace)",
                  }}
                >
                  <code>{section.code.content}</code>
                </pre>
              </div>
            )}
          </div>
        ))}

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid var(--glass-border)" }}>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-[10px] uppercase tracking-wider font-bold bg-white/5 text-slate-400 rounded border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {post.ctaHref && content.ctaLabel && (
          <div style={{ marginTop: "2rem" }}>
            {post.ctaExternal ? (
              <a
                href={post.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
              >
                <span>{content.ctaLabel}</span>
                <span>→</span>
              </a>
            ) : (
              <Link
                href={post.ctaHref}
                className="btn btn-primary"
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}
              >
                <span>{content.ctaLabel}</span>
                <span>→</span>
              </Link>
            )}
          </div>
        )}
      </article>
    </section>
  );
}

import type { Metadata } from "next";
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

  return {
    title: `${content.title} — thesolution.at`,
    description: content.summary,
    alternates: {
      canonical,
      languages: {
        de: `${siteUrl}/blog/${slug}`,
        en: `${siteUrl}/en/blog/${slug}`,
      },
    },
    openGraph: {
      title: content.title,
      description: content.summary,
      url: canonical,
      type: "article",
      publishedTime: post.date,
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

  return (
    <section className="container" style={{ paddingTop: "8rem", paddingBottom: "4rem", minHeight: "100vh" }}>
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

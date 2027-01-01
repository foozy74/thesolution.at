import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import {
  Server,
  Shield,
  Cpu,
  ArrowLeftRight,
  ArrowRight,
  Check,
  ExternalLink,
  Headphones,
} from "lucide-react";

import { FormulaBackground } from "@/components/FormulaBackground";
import { ServicesMotionGraphics } from "@/components/ServicesMotionGraphics";
import { AiVmPictogram } from "@/components/AiVmPictogram";
import { formatBlogDate, getAllBlogPosts, type BlogLocale } from "@/lib/blog";

type Props = { params: Promise<{ locale: string }> };

interface PackageItem {
  tag: string;
  title: string;
  audience: string;
  deliverables: string[];
}

const liveProducts = [
  {
    id: "print3d",
    logo: "/logos/print3d.svg",
    href: null, // in preparation: set https://3d.thesolution.at/ on launch
    badge: "3D-Druck · Wien",
  },
  {
    id: "pflegschaftskonto",
    logo: "/logos/pflegschaftskonto.svg",
    href: "https://pflegschaftskonto.at/",
    badge: "LegalTech · AT",
  },
  {
    id: "opengym",
    logo: "/logos/opengym.svg",
    href: "https://gym.thesolution.at/",
    badge: "Self-Hosted · Passkey",
  },
  {
    id: "herthafirnbergEnergie",
    logo: "/logos/herthafirnberg-energie.svg",
    href: "https://herthafirnberg-energie.group/",
    badge: "CleanTech · Wien",
  },
  {
    id: "analyseStock",
    logo: "/logos/analyse-stock.svg",
    href: "https://agent-eu.thesolution.at/",
    badge: "AI · Multi-Agent",
  },
  {
    id: "prediction",
    logo: "/logos/mirofish.svg",
    href: "https://prediction.thesolution.at/",
    badge: "AI · Simulation",
  },
] as const;

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const lang: BlogLocale = locale === "en" ? "en" : "de";
  const t = await getTranslations("home");
  const tTools = await getTranslations("tools");
  const tBlog = await getTranslations("blog");

  const packages = t.raw("packages.items") as PackageItem[];
  const latestPosts = getAllBlogPosts().slice(0, 3);

  const services = [
    {
      key: "vcf",
      icon: Shield,
      href: "/blog",
      title: t("services.vcf.title"),
      items: t.raw("services.vcf.items") as string[],
    },
    {
      key: "datacenter",
      icon: Server,
      href: "/tools/solution",
      title: t("services.datacenter.title"),
      items: t.raw("services.datacenter.items") as string[],
    },
    {
      key: "privateAi",
      icon: Cpu,
      useAiPictogram: true,
      href: "/tools/solution/ai-agent-vm",
      title: t("services.privateAi.title"),
      items: t.raw("services.privateAi.items") as string[],
    },
    {
      key: "iac",
      icon: ArrowLeftRight,
      href: "/tools/product/cloudshift",
      title: t("services.iac.title"),
      items: t.raw("services.iac.items") as string[],
    },
  ];

  return (
    <>
      {/* Hero */}
      <header
        style={{
          minHeight: "min(92vh, 880px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: "7.5rem",
          paddingBottom: "3.5rem",
        }}
      >
        <style>{`
          .hero-flex-container {
            display: flex;
            flex-direction: column-reverse;
            align-items: center;
            gap: 1.75rem;
            width: 100%;
          }
          .hero-logo-img {
            max-width: 160px;
            width: 100%;
            height: auto;
            border-radius: 20px;
          }
          @media (min-width: 768px) {
            .hero-flex-container {
              flex-direction: row;
              gap: 3.5rem;
            }
            .hero-logo-img {
              max-width: 340px;
            }
          }
        `}</style>

        <div className="container" style={{ position: "relative", zIndex: 10 }}>
          <div className="hero-flex-container">
            <div style={{ flex: "1.35" }} className="w-full">
              <h1
                style={{
                  fontSize: "clamp(2.25rem, 5.4vw, 4.4rem)",
                  lineHeight: 1.08,
                  marginBottom: "1.25rem",
                }}
              >
                {t("heroTitle1")}
                <br />
                <span className="gradient-text">{t("heroTitle2")}</span>
              </h1>
              <p
                style={{
                  fontSize: "clamp(1.1rem, 1.8vw, 1.3rem)",
                  color: "var(--text-primary)",
                  maxWidth: "620px",
                  marginBottom: "1.1rem",
                  lineHeight: 1.55,
                }}
              >
                {t("heroSubtitle")}
              </p>
              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--text-secondary)",
                  maxWidth: "620px",
                  marginBottom: "2rem",
                  lineHeight: 1.7,
                }}
              >
                {t("heroIntro")}{" "}
                <Link href="/tools/solution" style={{ color: "var(--accent-teal)", textDecoration: "underline" }}>
                  {t("solutionsLink")}
                </Link>
                {", "}
                <Link href="/blog" style={{ color: "var(--accent-teal)", textDecoration: "underline" }}>
                  {t("blogLink")}
                </Link>{" "}
                {t("heroIntroOr")}{" "}
                <Link href="/tools/product" style={{ color: "var(--accent-teal)", textDecoration: "underline" }}>
                  {t("productsLink")}
                </Link>
                .
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contact" className="btn btn-primary text-center">
                  {t("cta")}
                </a>
                <a href="#packages" className="btn glass text-center" style={{ padding: "0.8rem 1.75rem" }}>
                  {t("expertise")}
                </a>
              </div>
            </div>

            <div style={{ flex: "0.85" }} className="w-full flex justify-center items-center">
              <img
                src="/logo.jpeg"
                alt="thesolution.at logo"
                width={340}
                height={340}
                style={{
                  filter: "drop-shadow(0 0 36px rgba(125, 211, 192, 0.35)) brightness(1.08)",
                  opacity: 0.96,
                }}
                className="hero-logo-img"
              />
            </div>
          </div>

          {/* Visible Trust Bar (verifiable facts) */}
          <div
            className="glass"
            style={{
              marginTop: "3rem",
              padding: "1.25rem 1.75rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "1.25rem",
              border: "1px solid rgba(125, 211, 192, 0.22)",
              background: "rgba(10, 15, 26, 0.72)",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--accent-teal)", lineHeight: 1.2 }}>
                {t("trust.yearsValue")}
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                {t("trust.yearsLabel")}
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--accent-blue)", lineHeight: 1.2 }}>
                {t("trust.euValue")}
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                {t("trust.euLabel")}
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1.2 }}>
                {t("trust.directValue")}
              </div>
              <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
                {t("trust.directLabel")}
              </div>
            </div>
          </div>
        </div>

        {/* Sanfte mathematische Hintergrundanimation F(n, t) */}
        <FormulaBackground opacity={0.75} showFormulaBadge={true} />
        <div
          style={{
            position: "absolute",
            top: "15%",
            right: "-5%",
            width: "560px",
            height: "560px",
            background:
              "radial-gradient(circle, rgba(125, 211, 192, 0.11) 0%, rgba(91, 155, 213, 0.07) 40%, transparent 70%)",
            filter: "blur(60px)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "180px",
            background: "linear-gradient(to bottom, transparent, rgba(10, 15, 26, 0.92))",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
      </header>

      {/* Core Capabilities / Services */}
      <section
        id="services"
        className="container"
        aria-labelledby="services-heading"
        style={{ padding: "4.5rem 2rem" }}
      >
        <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 3rem" }}>
          <h2 id="services-heading" style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", marginBottom: "0.75rem" }}>
            {t("statsTitle")}
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.7 }}>
            {t("servicesSubtitle")}
          </p>
        </div>

        <div className="grid grid-4" role="list">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <Link
                key={svc.key}
                href={svc.href}
                className="glass card-interactive"
                role="listitem"
                style={{
                  padding: "2rem",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                <div style={{ marginBottom: "1.25rem", color: "var(--accent-teal)" }} aria-hidden="true">
                  {"useAiPictogram" in svc && svc.useAiPictogram ? (
                    <AiVmPictogram size={42} />
                  ) : (
                    <Icon size={40} strokeWidth={1.5} />
                  )}
                </div>
                <h3 style={{ fontSize: "1.3rem", marginBottom: "1rem", color: "var(--text-primary)" }}>
                  {svc.title}
                </h3>
                <ul style={{ listStyle: "none", color: "var(--text-secondary)", flex: 1, marginBottom: "1.25rem" }}>
                  {svc.items.map((item) => (
                    <li key={item} style={{ marginBottom: "0.6rem", fontSize: "0.93rem", lineHeight: 1.5 }}>
                      • {item}
                    </li>
                  ))}
                </ul>
                <span
                  style={{
                    color: "var(--accent-teal)",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    marginTop: "auto",
                  }}
                >
                  {t("servicesExplore")} <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Productized Consulting Packages */}
      <section
        id="packages"
        className="container"
        aria-labelledby="packages-heading"
        style={{ padding: "4.5rem 2rem" }}
      >
        <div style={{ textAlign: "center", maxWidth: "740px", margin: "0 auto 3rem" }}>
          <span
            style={{
              display: "inline-block",
              padding: "0.35rem 0.9rem",
              borderRadius: "9999px",
              background: "rgba(125, 211, 192, 0.1)",
              border: "1px solid rgba(125, 211, 192, 0.3)",
              color: "var(--accent-teal)",
              fontSize: "0.8rem",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            {t("packages.badge")}
          </span>
          <h2 id="packages-heading" style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", marginBottom: "0.75rem" }}>
            {t("packages.titlePrefix")}
            <span className="gradient-text">{t("packages.titleHighlight")}</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.7 }}>
            {t("packages.subtitle")}
          </p>
        </div>

        <div className="grid grid-2">
          {packages.map((pkg, idx) => (
            <article
              key={pkg.title}
              className="glass card-interactive"
              style={{
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                border: "1px solid rgba(125, 211, 192, 0.22)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem", marginBottom: "1rem" }}>
                <span
                  style={{
                    padding: "0.25rem 0.65rem",
                    borderRadius: "6px",
                    background: "rgba(91, 155, 213, 0.14)",
                    border: "1px solid rgba(91, 155, 213, 0.3)",
                    color: "var(--accent-blue)",
                    fontSize: "0.78rem",
                    fontWeight: 700,
                  }}
                >
                  {pkg.tag}
                </span>
                {idx === packages.length - 1 && <AiVmPictogram size={34} />}
              </div>
              <h3 style={{ fontSize: "1.3rem", lineHeight: 1.3, marginBottom: "0.6rem" }}>{pkg.title}</h3>
              <p style={{ color: "var(--accent-teal)", fontSize: "0.88rem", fontWeight: 600, marginBottom: "1.25rem" }}>
                {pkg.audience}
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.7rem", marginBottom: "1.75rem", flex: 1 }}>
                {pkg.deliverables.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "0.55rem",
                      fontSize: "0.92rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.5,
                    }}
                  >
                    <Check size={16} style={{ color: "var(--accent-teal)", flexShrink: 0, marginTop: "3px" }} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="btn glass text-center"
                style={{
                  width: "100%",
                  padding: "0.7rem 1.25rem",
                  fontSize: "0.92rem",
                  color: "var(--accent-teal)",
                  borderColor: "rgba(125, 211, 192, 0.35)",
                  marginTop: "auto",
                }}
              >
                {t("packages.cta")} →
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* EU Product Lab Strip (5 Live Products) */}
      <section
        id="products"
        className="container"
        aria-labelledby="products-heading"
        style={{ padding: "4.5rem 2rem" }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "1.25rem",
            marginBottom: "2.5rem",
          }}
        >
          <div style={{ maxWidth: "700px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "0.3rem 0.8rem",
                borderRadius: "9999px",
                background: "rgba(91, 155, 213, 0.12)",
                border: "1px solid rgba(91, 155, 213, 0.3)",
                color: "var(--accent-blue)",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "0.85rem",
              }}
            >
              {t("productLab.badge")}
            </span>
            <h2 id="products-heading" style={{ fontSize: "clamp(1.9rem, 4vw, 2.6rem)", marginBottom: "0.6rem" }}>
              {t("productLab.titlePrefix")}
              <span className="gradient-text">{t("productLab.titleHighlight")}</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem", lineHeight: 1.65 }}>
              {t("productLab.subtitle")}
            </p>
          </div>
          <Link
            href="/tools/product"
            style={{
              color: "var(--accent-teal)",
              fontWeight: 700,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              fontSize: "0.95rem",
            }}
          >
            <span>{t("productLab.viewAll")}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {liveProducts.map((product) => {
            const Card = product.href ? "a" : "div";
            return (
            <Card
              key={product.id}
              {...(product.href && { href: product.href, target: "_blank", rel: "noopener noreferrer" })}
              className={product.href ? "glass card-interactive" : "glass"}
              style={{
                padding: "1.5rem",
                display: "flex",
                flexDirection: "column",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                <img
                  src={product.logo}
                  alt={`${tTools(`${product.id}.name`)} logo`}
                  width={42}
                  height={42}
                  loading="lazy"
                  style={{ width: "42px", height: "42px" }}
                />
                <span
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    color: "#cbd5e1",
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    padding: "0.2rem 0.5rem",
                    borderRadius: "6px",
                    textTransform: "uppercase",
                  }}
                >
                  {product.badge}
                </span>
              </div>
              <h3 style={{ fontSize: "1.12rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>
                {tTools(`${product.id}.name`)}
              </h3>
              <p
                style={{
                  fontSize: "0.86rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.55,
                  flex: 1,
                  marginBottom: "1rem",
                }}
              >
                {tTools(`${product.id}.description`)}
              </p>
              <span
                style={{
                  color: product.href ? "var(--accent-teal)" : "var(--text-secondary)",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.35rem",
                  marginTop: "auto",
                }}
              >
                <span>{tTools(product.href ? "productsCta" : "comingSoon")}</span>
                {product.href && <ExternalLink size={14} aria-hidden="true" />}
              </span>
            </Card>
            );
          })}
        </div>
      </section>

      {/* Latest Blog & Audio-Blog Strip */}
      <section
        id="blog"
        className="container"
        aria-labelledby="blog-heading"
        style={{ padding: "4.5rem 2rem" }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "1.25rem",
            marginBottom: "2.5rem",
          }}
        >
          <div style={{ maxWidth: "700px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "0.3rem 0.8rem",
                borderRadius: "9999px",
                background: "rgba(125, 211, 192, 0.1)",
                border: "1px solid rgba(125, 211, 192, 0.3)",
                color: "var(--accent-teal)",
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "0.85rem",
              }}
            >
              {t("latestBlog.badge")}
            </span>
            <h2 id="blog-heading" style={{ fontSize: "clamp(1.9rem, 4vw, 2.6rem)", marginBottom: "0.6rem" }}>
              {t("latestBlog.titlePrefix")}
              <span className="gradient-text">{t("latestBlog.titleHighlight")}</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem", lineHeight: 1.65 }}>
              {t("latestBlog.subtitle")}
            </p>
          </div>
          <Link
            href="/blog"
            style={{
              color: "var(--accent-teal)",
              fontWeight: 700,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              fontSize: "0.95rem",
            }}
          >
            <span>{t("latestBlog.viewAll")}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-3">
          {latestPosts.map((post) => {
            const content = post[lang];
            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="glass card-interactive"
                style={{
                  padding: "1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap", marginBottom: "0.9rem" }}>
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      padding: "0.2rem 0.55rem",
                      borderRadius: "5px",
                      background: "rgba(125, 211, 192, 0.14)",
                      color: "var(--accent-teal)",
                      border: "1px solid rgba(125, 211, 192, 0.25)",
                    }}
                  >
                    {content.category}
                  </span>
                  <time dateTime={post.date} style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                    {formatBlogDate(post.date, lang)}
                  </time>
                  {post.audio && (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.3rem",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        padding: "0.2rem 0.55rem",
                        borderRadius: "5px",
                        background: "rgba(91, 155, 213, 0.15)",
                        color: "var(--accent-blue)",
                        border: "1px solid rgba(91, 155, 213, 0.3)",
                      }}
                    >
                      <Headphones size={12} aria-hidden="true" />
                      <span>
                        {tBlog("audioBadge")} · {post.audio.duration}
                      </span>
                    </span>
                  )}
                </div>

                <h3 style={{ fontSize: "1.18rem", lineHeight: 1.35, marginBottom: "0.75rem", color: "var(--text-primary)" }}>
                  {content.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    marginBottom: "1.25rem",
                    flex: 1,
                  }}
                >
                  {content.summary}
                </p>

                <span
                  style={{
                    color: "var(--accent-teal)",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.35rem",
                    marginTop: "auto",
                  }}
                >
                  <span>{t("latestBlog.readMore")}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <ServicesMotionGraphics />
    </>
  );
}

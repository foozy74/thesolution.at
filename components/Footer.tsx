"use client";

import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { ContactForm } from "@/components/ContactForm";

export function Footer() {
  const t = useTranslations("footer");

  return (
    <footer id="contact" style={{ padding: "5rem 0 4rem", textAlign: "center", scrollMarginTop: "5rem" }}>
      <div className="container">
        <h2 style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", marginBottom: "1rem", lineHeight: 1.15 }}>
          {t("headingPrefix")}
          <span className="gradient-text">{t("headingHighlight")}</span>
        </h2>
        <p style={{ color: "var(--text-primary)", fontSize: "1.2rem", maxWidth: "720px", margin: "0 auto 0.75rem" }}>
          {t("subtitle")}
        </p>
        <p style={{ color: "var(--text-secondary)", maxWidth: "680px", margin: "0 auto 2.5rem" }}>
          {t("description")}
        </p>

        <ContactForm />

        <address style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.25rem", marginBottom: "3rem", fontStyle: "normal" }}>
          <a
            href="mailto:office@thesolution.at"
            style={{
              color: "var(--accent-teal)",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "1.05rem",
            }}
          >
            {t("emailButton")}
          </a>
          <nav aria-label="Social media links">
            <ul style={{ display: "flex", gap: "2rem", listStyle: "none", padding: 0, margin: 0 }}>
              <li>
                <a
                  href="https://github.com/foozy74"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--text-primary)", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}
                >
                  <span>{t("github")}</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/j%C3%BCrgen-m%C3%BCller-b4792a57"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--text-primary)", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}
                >
                  <span>{t("linkedin")}</span>
                </a>
              </li>
            </ul>
          </nav>
        </address>

        <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid var(--glass-border)", display: "flex", justifyContent: "center", gap: "1.5rem 2rem", flexWrap: "wrap", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          <span>{t("copyright")}</span>
          <nav aria-label="Footer links">
            <ul style={{ display: "flex", gap: "1.25rem 1.75rem", listStyle: "none", padding: 0, margin: 0, flexWrap: "wrap", justifyContent: "center" }}>
              <li>
                <Link href="/about" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link href="/tools/product" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
                  {t("products")}
                </Link>
              </li>
              <li>
                <Link href="/blog" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
                  {t("blog")}
                </Link>
              </li>
              <li>
                <Link href="/impressum" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
                  {t("impressum")}
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" style={{ color: "var(--text-secondary)", textDecoration: "none" }}>
                  {t("datenschutz")}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}

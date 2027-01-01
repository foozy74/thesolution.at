import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { Link } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacy" });
  const siteUrl = "https://thesolution.at";
  const canonical = locale === "de" ? `${siteUrl}/datenschutz` : `${siteUrl}/${locale}/datenschutz`;

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical,
      languages: {
        de: `${siteUrl}/datenschutz`,
        en: `${siteUrl}/en/datenschutz`,
        "x-default": `${siteUrl}/datenschutz`,
      },
    },
    robots: { index: false, follow: true },
  };
}

export default async function DatenschutzPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  const isDe = locale === "de";
  const stripNum = (s: string) => s.replace(/^\d+\.\s*/, "");

  return (
    <section className="container" style={{ paddingTop: "8rem", paddingBottom: "4rem" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "3rem" }}>
        <span className="gradient-text">{t("title")}</span>
      </h1>

      <div className="glass" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>{t("responsible")}</h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1rem" }}>
          {t("responsibleText")}
        </p>
        <div
          style={{
            background: "rgba(255, 255, 255, 0.02)",
            padding: "1.5rem",
            borderRadius: "12px",
            borderLeft: "3px solid var(--accent-teal)",
            marginTop: "1rem",
          }}
        >
          <p style={{ marginBottom: "0.5rem" }}>
            <strong>{t("company")}</strong>
          </p>
          <p style={{ marginBottom: "0.5rem", color: "var(--text-secondary)" }}>
            {t("owner")}: Jürgen Müller<br />
            Hertha-Firnberg-Straße 9-3-307<br />
            1100 Wien, {isDe ? "Österreich" : "Austria"}
          </p>
          <p style={{ color: "var(--text-secondary)" }}>
            {t("email")}:{" "}
            <a href="mailto:office@thesolution.at" style={{ color: "var(--accent-teal)", textDecoration: "none" }}>
              office@thesolution.at
            </a>
            <br />
            Handelsgericht Wien, FN 309198d<br />
            GLN: 9110017283110
          </p>
        </div>
      </div>

      <div className="glass" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>{t("hosting")}</h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1rem" }}>{t("hostingText")}</p>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>{t("hostingCdnText")}</p>
      </div>

      <div className="glass" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>{t("cookies")}</h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1rem" }}>{t("cookiesText")}</p>
        <div
          style={{
            background: "rgba(125, 211, 192, 0.1)",
            padding: "1.5rem",
            borderRadius: "12px",
            border: "1px solid rgba(125, 211, 192, 0.2)",
          }}
        >
          <p style={{ color: "var(--text-primary)", marginBottom: "0.5rem" }}>
            <strong style={{ color: "var(--accent-teal)" }}>{isDe ? "Wichtig:" : "Important:"}</strong>{" "}
            {isDe
              ? "Diese Website setzt keine Marketing-, Werbe- oder Tracking-Cookies ein und lädt keine externen Karten-Iframes automatisch."
              : "This website does not use marketing, advertising, or tracking cookies and does not automatically load external map iframes."}
          </p>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>{t("cookiesStorage")}</p>
        </div>
      </div>

      <div className="glass" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>{t("logs")}</h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1rem" }}>{t("logsText1")}</p>
        <ul style={{ listStyle: "none", padding: 0, color: "var(--text-secondary)", lineHeight: 2 }}>
          {t.raw("logsList").map((item: string) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginTop: "1rem" }}>{t("logsText2")}</p>
      </div>

      <div className="glass" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>
          {isDe ? "5. Kontaktformular (EmailJS) & E-Mail-Kontakt" : "5. Contact Form (EmailJS) & Email Inquiries"}
        </h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1rem" }}>
          {isDe
            ? "Wenn Sie uns freiwillig über das Kontaktformular eine Anfrage senden, werden die von Ihnen eingegebenen Daten (Name/Unternehmen, E-Mail-Adresse, Betreff und Nachricht) zur technischen E-Mail-Zustellung über den Dienst EmailJS (api.emailjs.com) an uns übermittelt. Ohne Absenden des Formulars erfolgt keine Datenübertragung an EmailJS."
            : "If you voluntarily submit an inquiry via our contact form, the information you enter (name/company, email address, subject, and message) is transmitted through EmailJS (api.emailjs.com) solely to deliver your email to us. No data is sent to EmailJS unless you actively submit the form."}
        </p>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>
          {isDe
            ? "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) bzw. Art. 6 Abs. 1 lit. f DSGVO (Beantwortung Ihrer Anfrage). Alternativ können Sie uns jederzeit direkt per E-Mail an office@thesolution.at kontaktieren."
            : "Legal basis is Art. 6(1)(b) GDPR (pre-contractual measures) or Art. 6(1)(f) GDPR (legitimate interest in responding to your inquiry). Alternatively, you can always contact us directly via email at office@thesolution.at."}
        </p>
      </div>

      <div className="glass" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>
          {isDe ? "6. Datenschutzfreundliches Fehler-Monitoring (Sentry)" : "6. Privacy-Hardened Error Monitoring (Sentry)"}
        </h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>
          {isDe
            ? "Zur Sicherstellung der technischen Stabilität und schnellen Behebung von Anwendungsfehlern kann ein datenschutzgehärtetes Fehler-Monitoring via Sentry aktiv sein (Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO). Es werden dabei weder personenbezogene Standarddaten (sendDefaultPii: false) noch Session-Replays oder lokale Variableninhalte aufgezeichnet."
            : "To ensure technical stability and rapidly diagnose application errors, privacy-hardened error monitoring via Sentry may be enabled (legal basis: Art. 6(1)(f) GDPR). Default personally identifiable information (sendDefaultPii: false), session replays, and local variable values are disabled."}
        </p>
      </div>

      <div className="glass" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>
          7. {stripNum(t("ssl"))}
        </h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>{t("sslText")}</p>
      </div>

      <div className="glass" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>
          8. {stripNum(t("fonts"))}
        </h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>{t("fontsText")}</p>
      </div>

      <div className="glass" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>
          9. {stripNum(t("embeds"))}
        </h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1rem" }}>
          {isDe
            ? "Auf dieser Website werden keine externen Karten-Iframes (z. B. Google Maps) automatisch geladen. Im Impressum stellen wir stattdessen einfache externe Links zu OpenStreetMap und Google Maps bereit (2-Klick-Prinzip). Erst wenn Sie aktiv auf einen dieser Links klicken, verlassen Sie unsere Website und es gelten die Datenschutzbestimmungen des jeweiligen Anbieters."
            : "This website does not automatically load external map iframes (such as Google Maps). Instead, our legal notice provides standard external links to OpenStreetMap and Google Maps (2-click approach). Only when you actively click one of these links do you leave our website and become subject to the respective provider's privacy policy."}
        </p>
      </div>

      <div className="glass" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>
          10. {stripNum(t("rights"))}
        </h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1rem" }}>{t("rightsText")}</p>
        <ul style={{ listStyle: "none", padding: 0, color: "var(--text-secondary)", lineHeight: 2 }}>
          {t.raw("rightsList").map((item: string) => (
            <li key={item}>• <strong>{item.split(":")[0]}:</strong>{item.split(":")[1]}</li>
          ))}
        </ul>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginTop: "1rem" }}>
          {isDe
            ? "Zuständige Aufsichtsbehörde in Österreich ist die Österreichische Datenschutzbehörde (Barichgasse 40–42, 1030 Wien, dsb.gv.at)."
            : "The competent supervisory authority in Austria is the Austrian Data Protection Authority (Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Vienna, dsb.gv.at)."}
        </p>
      </div>

      <div className="glass" style={{ padding: "3rem", marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>
          11. {stripNum(t("contact"))}
        </h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>{t("contactText")}</p>
        <a
          href="mailto:office@thesolution.at"
          className="btn btn-primary"
          style={{ display: "inline-block", marginTop: "1rem", padding: "0.75rem 2rem", fontSize: "1rem", fontWeight: 700 }}
        >
          office@thesolution.at
        </a>
      </div>

      <div className="glass" style={{ padding: "3rem" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>
          12. {stripNum(t("update"))}
        </h2>
        <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>
          {isDe
            ? "Diese Datenschutzerklärung wurde zuletzt aktualisiert am 1. Jänner 2027."
            : "This privacy policy was last updated on January 1, 2027."}
        </p>
      </div>

      <div style={{ marginTop: "3rem", display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/impressum" style={{ padding: "0.75rem 2rem", borderRadius: "50px", textDecoration: "none", fontWeight: 600, fontSize: "0.95rem", background: "rgba(255, 255, 255, 0.05)", color: "var(--text-primary)", border: "1px solid var(--glass-border)" }}>
          {t("backToImpressum")}
        </Link>
        <Link href="/" className="btn btn-primary" style={{ padding: "0.75rem 2rem", fontSize: "0.95rem", fontWeight: 700 }}>
          {t("backHome")}
        </Link>
      </div>
    </section>
  );
}

import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { MapPin, ExternalLink, ShieldCheck } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });
  const siteUrl = "https://thesolution.at";
  const canonical = locale === "de" ? `${siteUrl}/impressum` : `${siteUrl}/${locale}/impressum`;

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical,
      languages: {
        de: `${siteUrl}/impressum`,
        en: `${siteUrl}/en/impressum`,
        "x-default": `${siteUrl}/impressum`,
      },
    },
  };
}

export default async function ImpressumPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");
  const isDe = locale === "de";

  const osmUrl =
    "https://www.openstreetmap.org/?mlat=48.16528&mlon=16.37689#map=17/48.16528/16.37689";
  const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Hertha-Firnberg-Stra%C3%9Fe+9%2C+1100+Wien%2C+Austria";

  return (
    <section className="container" style={{ paddingTop: "8rem", paddingBottom: "4rem" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "3rem" }}>
        {t("title")}
      </h1>
      <div className="grid grid-2" style={{ alignItems: "start" }}>
        <article className="glass" style={{ padding: "2rem" }}>
          <h2 style={{ marginBottom: "1.25rem", color: "var(--accent-teal)" }}>{t("company")}</h2>
          <p style={{ marginBottom: "1.5rem", color: "var(--text-secondary)", lineHeight: 1.8 }}>
            <strong style={{ color: "var(--text-primary)" }}>
              the solution — The Solution Virtualization Consolidation Company e.U.
            </strong>
            <br />
            {t("owner")}: Jürgen Müller
            <br />
            {t("court")}: Handelsgericht Wien
            <br />
            {t("register")}: FN 309198d
            <br />
            {t("gln")}: 9110017283110
          </p>

          <h2 style={{ marginBottom: "1rem", color: "var(--accent-teal)" }}>{t("address")}</h2>
          <address style={{ color: "var(--text-secondary)", fontStyle: "normal", lineHeight: 1.8, marginBottom: "1.5rem" }}>
            Hertha-Firnberg-Straße 9-3-307
            <br />
            1100 Wien
            <br />
            {isDe ? "Österreich" : "Austria"}
            <br />
            E-Mail:{" "}
            <a
              href="mailto:office@thesolution.at"
              style={{ color: "var(--accent-teal)", textDecoration: "none", fontWeight: 600 }}
            >
              office@thesolution.at
            </a>
          </address>

          <h2 style={{ marginBottom: "1rem", marginTop: "2rem", color: "var(--accent-teal)" }}>
            {isDe ? "Gewerberechtliche Angaben (§ 5 ECG / § 14 UGB)" : "Regulatory Information (§ 5 ECG / § 14 UGB)"}
          </h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
            <strong style={{ color: "var(--text-primary)" }}>
              {isDe ? "Unternehmensgegenstand:" : "Business Purpose:"}
            </strong>{" "}
            {isDe
              ? "Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik (IT-Consulting, Datacenter-Virtualisierung, Cloud-Architektur & KI-Lösungen)"
              : "IT services and consulting in automatic data processing and information technology (datacenter virtualization, cloud architecture & AI solutions)"}
            <br />
            <strong style={{ color: "var(--text-primary)" }}>
              {isDe ? "Gewerbebehörde:" : "Trade Authority:"}
            </strong>{" "}
            Magistrat der Stadt Wien
            <br />
            <strong style={{ color: "var(--text-primary)" }}>
              {isDe ? "Kammerzugehörigkeit:" : "Chamber Membership:"}
            </strong>{" "}
            {isDe
              ? "Wirtschaftskammer Wien (WKO), Fachgruppe Unternehmensberatung, Buchhaltung und Informationstechnologie (UBIT)"
              : "Vienna Economic Chamber (WKO), Professional Association UBIT"}
            <br />
            <strong style={{ color: "var(--text-primary)" }}>
              {isDe ? "Anwendbare Rechtsvorschriften:" : "Applicable Trade Law:"}
            </strong>{" "}
            {isDe ? "Gewerbeordnung (GewO), abrufbar unter " : "Austrian Trade Regulation Act (GewO), available at "}
            <a
              href="https://www.ris.bka.gv.at"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--accent-teal)", textDecoration: "underline" }}
            >
              ris.bka.gv.at
            </a>
          </p>

          <h2 style={{ marginBottom: "1rem", marginTop: "2rem", color: "var(--accent-teal)" }}>{t("about")}</h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>{t("aboutText")}</p>

          <h2 style={{ marginBottom: "1rem", marginTop: "2rem", color: "var(--accent-teal)" }}>
            {t("responsible")}
          </h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.7 }}>{t("responsibleText")}</p>
        </article>

        <aside
          className="glass"
          style={{
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <MapPin size={24} style={{ color: "var(--accent-teal)", flexShrink: 0 }} aria-hidden="true" />
            <h2 style={{ margin: 0, fontSize: "1.4rem" }}>
              {isDe ? "Standort Wien" : "Vienna Location"}
            </h2>
          </div>

          <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, margin: 0 }}>
            <strong style={{ color: "var(--text-primary)" }}>the solution — Jürgen Müller</strong>
            <br />
            Hertha-Firnberg-Straße 9-3-307, 1100 Wien, {isDe ? "Österreich" : "Austria"}
            <br />
            <span style={{ fontSize: "0.9rem" }}>48.1653° N, 16.3769° E</span>
          </p>

          <div
            style={{
              background: "rgba(125, 211, 192, 0.08)",
              border: "1px solid rgba(125, 211, 192, 0.25)",
              borderRadius: "12px",
              padding: "1rem 1.25rem",
              display: "flex",
              alignItems: "flex-start",
              gap: "0.75rem",
            }}
          >
            <ShieldCheck size={20} style={{ color: "var(--accent-teal)", flexShrink: 0, marginTop: "2px" }} aria-hidden="true" />
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>
              {isDe
                ? "Datenschutzfreundliche 2-Klick-Lösung: Es wird keine externe Karte automatisch geladen und es fließen keine Daten an Drittanbieter, solange Sie nicht aktiv auf einen Kartenlink klicken."
                : "Privacy-first 2-click solution: No external map iframe is loaded automatically and no data is sent to third parties unless you actively click a map link below."}
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
            <a
              href={osmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.95rem" }}
            >
              <span>{isDe ? "Auf OpenStreetMap öffnen" : "Open in OpenStreetMap"}</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn glass"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                fontSize: "0.95rem",
                color: "var(--text-primary)",
              }}
            >
              <span>{isDe ? "Auf Google Maps öffnen" : "Open in Google Maps"}</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}

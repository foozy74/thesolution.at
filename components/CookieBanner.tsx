"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export function CookieBanner() {
  const t = useTranslations("cookieBanner");
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const hasAcknowledged = localStorage.getItem("cookie-acknowledged");
    if (!hasAcknowledged) {
      setShowBanner(true);
    }
  }, []);

  const handleAcknowledge = () => {
    localStorage.setItem("cookie-acknowledged", "true");
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div
      role="region"
      aria-label={t("title")}
      style={{
        position: "fixed",
        bottom: "1.5rem",
        left: "50%",
        transform: "translateX(-50%)",
        width: "92%",
        maxWidth: "580px",
        zIndex: 9999,
        animation: "slideInUp 0.3s ease-out",
        background: "rgba(10, 15, 26, 0.94)",
      }}
      className="glass"
    >
      <div
        style={{
          padding: "1.25rem 1.75rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.85rem",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <span aria-hidden="true" style={{ fontSize: "1.25rem" }}>🛡️</span>
          <h3 style={{ fontSize: "1.05rem", fontWeight: 700, margin: 0 }}>{t("title")}</h3>
        </div>

        <p
          style={{
            fontSize: "0.9rem",
            color: "var(--text-secondary)",
            lineHeight: 1.6,
            margin: 0,
            maxWidth: "500px",
          }}
        >
          {t("text")}
        </p>

        <div
          style={{
            display: "flex",
            gap: "0.85rem",
            marginTop: "0.25rem",
            flexWrap: "wrap",
            justifyContent: "center",
          }}
        >
          <Link
            href="/datenschutz"
            style={{
              padding: "0.55rem 1.2rem",
              borderRadius: "50px",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.88rem",
              background: "rgba(255, 255, 255, 0.06)",
              color: "var(--text-primary)",
              border: "1px solid var(--glass-border)",
              transition: "all 0.3s ease",
            }}
            className="hover:bg-white/10"
          >
            {t("learnMore")}
          </Link>
          <button
            type="button"
            onClick={handleAcknowledge}
            className="btn btn-primary"
            style={{ padding: "0.55rem 1.75rem", fontSize: "0.88rem", fontWeight: 700 }}
          >
            {t("acknowledge")}
          </button>
        </div>

        <p
          style={{
            fontSize: "0.75rem",
            color: "var(--text-secondary)",
            opacity: 0.75,
          }}
        >
          {t("storageNote")}
        </p>
      </div>

      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translate(-50%, 20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
      `}</style>
    </div>
  );
}

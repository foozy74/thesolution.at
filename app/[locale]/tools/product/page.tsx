"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ExternalLink } from "lucide-react";

const products = [
  { id: "print3d", logo: "/logos/print3d.svg", path: "https://3d.thesolution.at/", tags: ["3D-Druck", "Bambu Lab", "OrcaSlicer", "Wien"], available: true },
  { id: "pflegschaftskonto", logo: "/logos/pflegschaftskonto.svg", path: "https://pflegschaftskonto.at/", tags: ["LegalTech", "EU-OCR", "Österreich"], available: true },
  { id: "sturzmelder", logo: "/logos/sturzmelder.svg", path: "https://sturzmelder.pflegschaftskonto.at/", tags: ["CareTech", "IoT / ESP32", "60-GHz-Radar"], available: true },
  { id: "opengym", logo: "/logos/opengym.svg", path: "https://gym.thesolution.at/", tags: ["Fitness", "Self-Hosted", "Passkey"], available: true },
  { id: "herthafirnbergEnergie", logo: "/logos/herthafirnberg-energie.svg", path: "https://herthafirnberg-energie.group/", tags: ["CleanTech", "Live-Telemetrie", "EAG / ElWOG"], available: true },
  { id: "analyseStock", logo: "/logos/analyse-stock.svg", path: "https://agent-eu.thesolution.at/", tags: ["AI", "Finance", "Analysis"], available: true },
  { id: "prediction", logo: "/logos/mirofish.svg", path: "https://prediction.thesolution.at/", tags: ["AI", "Prognose", "Simulation"], available: true },
];

export default function ProductLandingPage() {
  const t = useTranslations("tools");
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  return (
    <section className="container" style={{ paddingTop: "8rem", paddingBottom: "4rem" }}>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3rem)", marginBottom: "1rem" }}>
        {t("productsTitlePrefix")}
        <span className="gradient-text">{t("productsTitleHighlight")}</span>
      </h1>
      <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "740px", marginBottom: "3rem", lineHeight: 1.7 }}>
        {t("productsSubtitle")}
      </p>

      <div className="grid grid-2 gap-8">
        {products.map((product) => {
          const isHovered = hoveredProduct === product.id;
          const isAvailable = product.available;

          return (
            <a
              key={product.id}
              href={isAvailable ? product.path : "#"}
              target={isAvailable ? "_blank" : undefined}
              rel={isAvailable ? "noopener noreferrer" : undefined}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              onClick={(e) => {
                if (!isAvailable) {
                  e.preventDefault();
                }
              }}
              className={`flex flex-col h-full transition-all duration-300 border-none relative overflow-hidden ${!isAvailable ? "opacity-50 grayscale" : ""}`}
              style={{
                padding: "2.25rem",
                backdropFilter: "blur(12px)",
                border: "1px solid var(--glass-border)",
                borderRadius: "var(--card-radius)",
                boxShadow: isHovered && isAvailable ? "0 0 30px rgba(125, 211, 192, 0.25)" : "0 4px 6px rgba(0,0,0,0.1)",
                transform: isHovered && isAvailable ? "translateY(-4px)" : "translateY(0)",
                background: isHovered && isAvailable ? "rgba(255, 255, 255, 0.08)" : "var(--glass-bg)",
                cursor: isAvailable ? "pointer" : "not-allowed",
                textDecoration: "none",
              }}
            >
              <div className="absolute inset-0 transition-all duration-300" style={{ background: isHovered && isAvailable ? "linear-gradient(135deg, rgba(91, 155, 213, 0.12) 0%, rgba(125, 211, 192, 0.12) 100%)" : "transparent" }} />

              <div className="relative z-10" style={{ marginBottom: "1.5rem", transform: isHovered && isAvailable ? "scale(1.1) rotate(3deg)" : "scale(1) rotate(0deg)", transition: "all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)" }}>
                <img
                  src={product.logo}
                  alt={`${t(`${product.id}.name`)} logo`}
                  width={64}
                  height={64}
                  loading="lazy"
                  style={{
                    width: "64px",
                    height: "64px",
                    filter: isHovered && isAvailable ? "drop-shadow(0 0 20px rgba(125, 211, 192, 0.6))" : "none",
                    transition: "filter 0.3s ease",
                  }}
                />
              </div>

              <div className="flex items-center gap-3 mb-4 relative z-10">
                <h2
                  className="font-bold transition-all duration-300"
                  style={{
                    fontSize: "1.5rem",
                    marginBottom: 0,
                    color: isHovered && isAvailable ? "var(--accent-teal)" : "var(--text-primary)",
                  }}
                >
                  {t(`${product.id}.name`)}
                </h2>
                {!isAvailable && (
                  <span className="px-2 py-1 text-[10px] uppercase tracking-wider font-bold bg-amber-500/20 text-amber-400 rounded border border-amber-500/20">
                    {t("comingSoon")}
                  </span>
                )}
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1 relative z-10">{t(`${product.id}.description`)}</p>

              <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-[11px] uppercase tracking-wider font-semibold bg-white/5 text-slate-300 rounded border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {isAvailable && (
                <div className="mt-6 flex items-center gap-2 relative z-10" style={{ color: isHovered ? "var(--accent-teal)" : "var(--accent-blue)", fontWeight: 700, fontSize: "0.92rem", transition: "all 0.3s ease" }}>
                  <span>{t("productsCta")}</span>
                  <ExternalLink size={15} aria-hidden="true" />
                </div>
              )}
            </a>
          );
        })}
      </div>
    </section>
  );
}

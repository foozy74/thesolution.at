"use client";

import { useState } from "react";
import { Link } from "@/i18n/routing";
import { Shield, Rocket, Zap, Lock, Eye, ArrowLeftRight, Cpu } from "lucide-react";
import { useTranslations } from "next-intl";
import { AiVmPictogram } from "@/components/AiVmPictogram";

const enterpriseSolutions = [
  { id: "ai-agent-vm", key: "aiAgentVm", icon: Cpu, useAiPictogram: true, path: "/tools/solution/ai-agent-vm", tags: ["AI Agents", "Terraform", "Ansible", "EU / DSGVO"] },
  { id: "cloudshift", key: "cloudshift", icon: ArrowLeftRight, path: "/tools/product/cloudshift", tags: ["VMware Exit", "Proxmox", "OLVM", "Hyper-V"] },
  { id: "openclaw-iac", key: "openclaw", icon: Shield, path: "/tools/solution/openclaw-iac", tags: ["IaC", "Terraform", "OCI", "Security"] },
  { id: "coolify-iac", key: "coolify", icon: Rocket, path: "/tools/solution/coolify-iac", tags: ["IaC", "Coolify", "OCI", "Docker"] },
  { id: "databricks-iac", key: "databricks", icon: Zap, path: "/tools/solution/databricks-iac", tags: ["IaC", "Databricks", "Terraform", "CI/CD"] },
];

const utilitySolutions = [
  { id: "personal-security", key: "personalSecurity", icon: Lock, path: "/tools/solution/personal-security", tags: ["Security", "Privacy", "Checklist", "Guide"] },
  { id: "augentrainer", key: "augentrainer", icon: Eye, path: "/tools/solution/augentrainer", tags: ["Focus", "Neuro-Visual", "Health"] },
];

export default function SolutionLandingPage() {
  const t = useTranslations("tools");
  const [hoveredSolution, setHoveredSolution] = useState<string | null>(null);

  const renderCard = (sol: (typeof enterpriseSolutions)[number]) => {
    const isHovered = hoveredSolution === sol.id;
    const IconComponent = sol.icon;

    return (
      <Link
        key={sol.id}
        href={sol.path}
        onMouseEnter={() => setHoveredSolution(sol.id)}
        onMouseLeave={() => setHoveredSolution(null)}
        className="flex flex-col h-full transition-all duration-300 border-none relative overflow-hidden"
        style={{
          padding: "2.25rem",
          backdropFilter: "blur(12px)",
          border: "1px solid var(--glass-border)",
          borderRadius: "var(--card-radius)",
          boxShadow: isHovered ? "0 0 30px rgba(125, 211, 192, 0.25)" : "0 4px 6px rgba(0,0,0,0.1)",
          transform: isHovered ? "translateY(-4px)" : "translateY(0)",
          background: isHovered ? "rgba(255, 255, 255, 0.08)" : "var(--glass-bg)",
          textDecoration: "none",
        }}
      >
        <div className="absolute inset-0 transition-all duration-300" style={{ background: isHovered ? "linear-gradient(135deg, rgba(91, 155, 213, 0.12) 0%, rgba(125, 211, 192, 0.12) 100%)" : "transparent" }} />

        <div className="relative z-10" style={{ marginBottom: "1.25rem", transform: isHovered ? "scale(1.1) rotate(3deg)" : "scale(1) rotate(0deg)", transition: "all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)" }}>
          {"useAiPictogram" in sol && sol.useAiPictogram ? (
            <AiVmPictogram size={48} />
          ) : (
            <IconComponent size={44} strokeWidth={1.5} style={{ color: isHovered ? "var(--accent-teal)" : "var(--accent-blue)", transition: "color 0.3s ease" }} />
          )}
        </div>

        <h2
          className="font-bold transition-all duration-300 relative z-10"
          style={{
            fontSize: "1.45rem",
            marginBottom: "0.85rem",
            color: isHovered ? "var(--accent-teal)" : "var(--text-primary)",
          }}
        >
          {t(`${sol.key}.title`)}
        </h2>

        <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1 relative z-10">
          {t(`${sol.key}.tagline`)}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto relative z-10">
          {sol.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-[11px] uppercase tracking-wider font-semibold bg-white/5 text-slate-300 rounded border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center relative z-10" style={{ color: isHovered ? "var(--accent-teal)" : "var(--accent-blue)", fontWeight: 700, fontSize: "0.92rem", transition: "all 0.3s ease" }}>
          <span>{t("explore")}</span>
          <span className="ml-2" style={{ transform: isHovered ? "translateX(4px)" : "translateX(0)", transition: "transform 0.3s ease", display: "inline-block" }}>→</span>
        </div>
      </Link>
    );
  };

  return (
    <section className="container" style={{ paddingTop: "8rem", paddingBottom: "4rem" }}>
      <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3rem)", marginBottom: "1rem" }}>
        {t("solutionsTitlePrefix")}
        <span className="gradient-text">{t("solutionsTitleHighlight")}</span>
      </h1>
      <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", maxWidth: "740px", marginBottom: "3rem", lineHeight: 1.7 }}>
        {t("solutionsSubtitle")}
      </p>

      <div className="grid grid-2 gap-8" style={{ marginBottom: "4rem" }}>
        {enterpriseSolutions.map(renderCard)}
      </div>

      <h2 style={{ fontSize: "1.4rem", color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
        {t("solutionsLabHeading")}
      </h2>
      <div className="grid grid-2 gap-8">
        {utilitySolutions.map(renderCard)}
      </div>
    </section>
  );
}

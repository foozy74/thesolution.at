"use client";

import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Calendar } from "lucide-react";

const memberKeys = ["jurgen", "moritz", "felix"] as const;

interface Member {
  key: (typeof memberKeys)[number];
  name: string;
  role: string;
  bio: string;
  skills: string[];
  initials: string;
  gradient: [string, string];
  github?: string;
  github2?: string;
  linkedin?: string;
}

const memberMeta: Record<
  (typeof memberKeys)[number],
  { initials: string; gradient: [string, string]; github?: string; github2?: string; linkedin?: string }
> = {
  jurgen: {
    initials: "JM",
    gradient: ["#5b9bd5", "#7dd3c0"],
    github: "https://github.com/foozy74",
    github2: "https://github.com/jmueller-bit",
    linkedin: "https://www.linkedin.com/in/j%C3%BCrgen-m%C3%BCller-b4792a57",
  },
  moritz: {
    initials: "MM",
    gradient: ["#7dd3c0", "#38bdf8"],
  },
  felix: {
    initials: "FM",
    gradient: ["#9b8fb8", "#5b9bd5"],
  },
};

export default function TeamContent() {
  const t = useTranslations("team");

  return (
    <section className="container" style={{ paddingTop: "8rem", paddingBottom: "4rem", minHeight: "100vh" }}>
      <h1 style={{ fontSize: "clamp(2.25rem, 5vw, 3rem)", marginBottom: "1rem", textAlign: "center" }}>
        {t("title").split("Team")[0]}
        <span className="gradient-text">Team</span>
      </h1>
      <p style={{ fontSize: "1.2rem", color: "var(--text-secondary)", textAlign: "center", maxWidth: "660px", margin: "0 auto 4rem" }}>
        {t("subtitle")}
      </p>

      <div className="grid grid-2 gap-8" style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {memberKeys.map((key) => {
          const meta = memberMeta[key];
          const member: Member = {
            key,
            name: t(`members.${key}.name`),
            role: t(`members.${key}.role`),
            bio: t(`members.${key}.bio`),
            skills: t.raw(`members.${key}.skills`) as string[],
            initials: meta.initials,
            gradient: meta.gradient,
            github: meta.github,
            github2: meta.github2,
            linkedin: meta.linkedin,
          };
          return <TeamCard key={key} member={member} />;
        })}

        <DirectCallCard
          title={t("directCallTitle")}
          role={t("directCallRole")}
          bio={t("directCallBio")}
          skills={t.raw("directCallSkills") as string[]}
          cta={t("directCallCta")}
        />
      </div>
    </section>
  );
}

function InitialsAvatar({
  initials,
  gradient,
  label,
}: {
  initials: string;
  gradient: [string, string];
  label: string;
}) {
  const gradId = `avatar-grad-${initials}`;
  return (
    <svg
      width="112"
      height="112"
      viewBox="0 0 112 112"
      role="img"
      aria-label={label}
      className="rounded-full mb-6 relative z-10"
      style={{
        border: "3px solid var(--glass-border)",
        boxShadow: "0 0 28px rgba(125, 211, 192, 0.25)",
        flexShrink: 0,
      }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={gradient[0]} />
          <stop offset="100%" stopColor={gradient[1]} />
        </linearGradient>
      </defs>
      <circle cx="56" cy="56" r="56" fill={`url(#${gradId})`} />
      <text
        x="56"
        y="64"
        textAnchor="middle"
        fill="#0a0f1a"
        fontFamily="Outfit, Inter, sans-serif"
        fontWeight="800"
        fontSize="36"
        letterSpacing="-1"
      >
        {initials}
      </text>
    </svg>
  );
}

function TeamCard({ member }: { member: Member }) {
  const hasSocial = Boolean(member.github || member.github2 || member.linkedin);

  return (
    <article
      className="glass p-8 rounded-xl card-interactive relative overflow-hidden"
      style={{
        minHeight: "380px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <InitialsAvatar initials={member.initials} gradient={member.gradient} label={member.name} />

      <h2
        style={{
          fontSize: "1.5rem",
          fontWeight: 700,
          marginBottom: "0.25rem",
          textAlign: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        {member.name}
      </h2>

      <p
        className="gradient-text"
        style={{
          fontWeight: 600,
          fontSize: "0.95rem",
          marginBottom: "1rem",
          textAlign: "center",
          position: "relative",
          zIndex: 10,
        }}
      >
        {member.role}
      </p>

      <p
        style={{
          color: "var(--text-secondary)",
          fontSize: "0.95rem",
          marginBottom: "1.5rem",
          textAlign: "center",
          lineHeight: 1.65,
          position: "relative",
          zIndex: 10,
        }}
      >
        {member.bio}
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.5rem",
          justifyContent: "center",
          marginBottom: hasSocial ? "1.5rem" : 0,
          marginTop: hasSocial ? 0 : "auto",
          position: "relative",
          zIndex: 10,
        }}
      >
        {member.skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 text-[11px] uppercase tracking-wider font-semibold bg-white/5 text-slate-300 rounded border border-white/10"
          >
            {skill}
          </span>
        ))}
      </div>

      {hasSocial && (
        <div
          style={{
            display: "flex",
            gap: "1rem",
            marginTop: "auto",
            position: "relative",
            zIndex: 10,
          }}
        >
          {member.github && (
            <a
              href={member.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--text-secondary)",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid var(--glass-border)",
              }}
              aria-label={`${member.name} GitHub`}
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          )}
          {member.github2 && (
            <a
              href={member.github2}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--text-secondary)",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid var(--glass-border)",
              }}
              aria-label={`${member.name} GitHub (Work)`}
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          )}
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--text-secondary)",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid var(--glass-border)",
              }}
              aria-label={`${member.name} LinkedIn`}
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          )}
        </div>
      )}
    </article>
  );
}

function DirectCallCard({
  title,
  role,
  bio,
  skills,
  cta,
}: {
  title: string;
  role: string;
  bio: string;
  skills: string[];
  cta: string;
}) {
  return (
    <article
      className="glass p-8 rounded-xl text-center card-interactive relative overflow-hidden"
      style={{
        border: "1px solid rgba(125, 211, 192, 0.35)",
        background: "linear-gradient(135deg, rgba(125, 211, 192, 0.08), rgba(91, 155, 213, 0.06))",
        minHeight: "380px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "84px",
          height: "84px",
          borderRadius: "50%",
          background: "rgba(125, 211, 192, 0.14)",
          border: "1px solid rgba(125, 211, 192, 0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1.5rem",
          color: "var(--accent-teal)",
        }}
        aria-hidden="true"
      >
        <Calendar size={36} strokeWidth={1.6} />
      </div>
      <h2
        className="gradient-text"
        style={{
          fontSize: "1.5rem",
          fontWeight: 700,
          marginBottom: "0.35rem",
        }}
      >
        {title}
      </h2>
      <p
        style={{
          color: "var(--accent-teal)",
          fontWeight: 600,
          fontSize: "0.95rem",
          marginBottom: "1rem",
        }}
      >
        {role}
      </p>
      <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: "1.5rem", lineHeight: 1.65 }}>
        {bio}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", justifyContent: "center", marginBottom: "1.75rem" }}>
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 text-[11px] uppercase tracking-wider font-semibold bg-white/5 text-slate-300 rounded border border-white/10"
          >
            {skill}
          </span>
        ))}
      </div>
      <Link href="/#contact" className="btn btn-primary" style={{ padding: "0.7rem 2rem" }}>
        {cta}
      </Link>
    </article>
  );
}

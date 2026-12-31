"use client";

import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { LocaleSwitcher } from "./LocaleSwitcher";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("nav");
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Close the mobile menu on Escape (focus back to the toggle) or on a tap outside the navbar
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  return (
    <nav
      ref={navRef}
      className="glass main-nav"
      style={{
        position: "fixed",
        top: "1rem",
        left: "50%",
        transform: "translateX(-50%)",
        width: "90%",
        maxWidth: "1200px",
        padding: "1rem 2rem",
        zIndex: 1000,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
      role="navigation"
      aria-label="Main navigation"
    >
      <Link
        href="/"
        onClick={() => setIsOpen(false)}
        className="group"
        style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none" }}
      >
        <img
          src="/logo.jpeg"
          alt="thesolution.at logo"
          width={45}
          height={45}
          style={{
            height: "45px",
            width: "45px",
            objectFit: "contain",
            filter: "drop-shadow(0 0 8px rgba(125, 211, 192, 0.8)) drop-shadow(0 0 15px rgba(91, 155, 213, 0.5))",
            animation: "clawPulse 3s ease-in-out infinite",
          }}
        />
        <span
          className="gradient-text"
          style={{
            fontSize: "1.25rem",
            fontWeight: 800,
            letterSpacing: "-1px",
            transition: "text-shadow 0.3s ease",
            textShadow: "0 0 10px rgba(125, 211, 192, 0.5)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.textShadow = "0 0 20px rgba(125, 211, 192, 0.8), 0 0 30px rgba(125, 211, 192, 0.6), 0 0 40px rgba(125, 211, 192, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.textShadow = "0 0 10px rgba(125, 211, 192, 0.5)";
          }}
        >
          thesolution.at
        </span>
      </Link>

      <button
        ref={toggleRef}
        onClick={() => setIsOpen((open) => !open)}
        style={{
          padding: "0.625rem",
          background: "transparent",
          border: "none",
          color: "white",
          borderRadius: "0.5rem",
          cursor: "pointer",
          transition: "background-color 0.3s",
          zIndex: 1001,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)")}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
        aria-label={isOpen ? t("closeMenu") : t("openMenu")}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        type="button"
        className="mobile-toggle"
      >
        {/* explicit size: Tailwind utilities are not compiled in this build */}
        <svg width={24} height={24} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      <div style={{ display: "flex", gap: "1.25rem", alignItems: "center" }} className="desktop-menu">
        <ul style={{ display: "flex", gap: "1.25rem", listStyle: "none", margin: 0, padding: 0, alignItems: "center", whiteSpace: "nowrap" }}>
          <li>
            <NavLink href="/#services" pathname={pathname}>{t("services")}</NavLink>
          </li>
          <li>
            <NavLink href="/tools/solution" pathname={pathname}>{t("solution")}</NavLink>
          </li>
          <li>
            <NavLink href="/tools/product" pathname={pathname}>{t("products")}</NavLink>
          </li>
          <li>
            <a
              href="https://3d.thesolution.at/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--accent-teal)",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.9rem",
                transition: "all 0.3s ease",
              }}
            >
              {t("print3d")}
            </a>
          </li>
          <li>
            <NavLink href="/blog" pathname={pathname}>{t("blog")}</NavLink>
          </li>
          <li>
            <NavLink href="/team" pathname={pathname}>{t("team")}</NavLink>
          </li>
          <li>
            <ContactButton label={t("contact")} pathname={pathname} />
          </li>
          <li>
            <LocaleSwitcher />
          </li>
        </ul>
      </div>

      <div
        id="mobile-menu"
        style={{
          position: "absolute",
          top: "100%",
          right: 0,
          marginTop: "0.5rem",
          zIndex: 1000,
          width: "min(300px, 90vw)",
          marginLeft: "auto",
        }}
        className={`mobile-menu glass p-4 animate-in fade-in slide-in-from-right-4 ${isOpen ? "mobile-menu-open" : ""}`}
        role="navigation"
        aria-label="Mobile navigation"
      >
        <ul style={{ display: "flex", flexDirection: "column", gap: "1rem", listStyle: "none", margin: 0, padding: 0 }}>
          <li>
            <NavLink href="/#services" pathname={pathname} mobile onNavigate={() => setIsOpen(false)}>{t("services")}</NavLink>
          </li>
          <li>
            <NavLink href="/tools/solution" pathname={pathname} mobile onNavigate={() => setIsOpen(false)}>{t("solution")}</NavLink>
          </li>
          <li>
            <NavLink href="/tools/product" pathname={pathname} mobile onNavigate={() => setIsOpen(false)}>{t("products")}</NavLink>
          </li>
          <li>
            <a
              href="https://3d.thesolution.at/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              style={{
                color: "var(--accent-teal)",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "1.125rem",
              }}
            >
              {t("print3d")}
            </a>
          </li>
          <li>
            <NavLink href="/blog" pathname={pathname} mobile onNavigate={() => setIsOpen(false)}>{t("blog")}</NavLink>
          </li>
          <li>
            <NavLink href="/team" pathname={pathname} mobile onNavigate={() => setIsOpen(false)}>{t("team")}</NavLink>
          </li>
          <li>
            <ContactButton label={t("contact")} pathname={pathname} mobile onNavigate={() => setIsOpen(false)} />
          </li>
          <li>
            <LocaleSwitcher />
          </li>
        </ul>
      </div>

      <style>{`
        @media (max-width: 639px) {
          .main-nav { padding: 0.625rem 1rem !important; }
        }
        @media (max-width: 1023px) {
          .mobile-toggle { display: block !important; }
          .desktop-menu { display: none !important; }
          .mobile-menu {
            display: none;
            background: rgba(10, 15, 26, 0.98) !important;
            backdrop-filter: blur(20px) !important;
            -webkit-backdrop-filter: blur(20px) !important;
            border: 1px solid rgba(125, 211, 192, 0.25) !important;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.7);
            border-radius: 12px;
            padding: 1.5rem !important;
          }
          .mobile-menu-open { display: block !important; }
        }
        @media (min-width: 1024px) {
          .mobile-toggle { display: none !important; }
          .desktop-menu { display: flex !important; }
          .mobile-menu { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

// Cmd/Ctrl/Shift/Alt or non-primary clicks must reach the browser (new tab/window).
// scrollIntoView() without options follows CSS scroll-behavior, so reduced motion is honored.
function isModifiedClick(e: React.MouseEvent) {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
}

function NavLink({
  href,
  pathname,
  children,
  mobile = false,
  onNavigate,
}: {
  href: string;
  pathname: string;
  children: React.ReactNode;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (href.startsWith("/#")) {
      const hashId = href.replace("/#", "");
      if (pathname === "/") {
        const checkHash = () => setIsActive(window.location.hash === `#${hashId}`);
        checkHash();
        window.addEventListener("hashchange", checkHash);
        return () => window.removeEventListener("hashchange", checkHash);
      } else {
        setIsActive(false);
      }
    } else if (href === "/tools/solution" && pathname.includes("/tools/solution")) {
      setIsActive(true);
    } else if (href === "/tools/product" && pathname.includes("/tools/product")) {
      setIsActive(true);
    } else if (href === "/blog" && pathname.includes("/blog")) {
      setIsActive(true);
    } else if (href === "/team" && pathname === "/team") {
      setIsActive(true);
    } else {
      setIsActive(false);
    }
  }, [pathname, href]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    if (isModifiedClick(e)) return;
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const hashId = href.replace("/#", "");
      const element = document.getElementById(hashId);
      if (element) {
        element.scrollIntoView();
        window.history.pushState(null, "", `#${hashId}`);
      }
    }
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      style={{
        color: isActive ? "var(--accent-teal)" : (mobile ? "var(--text-primary)" : "var(--text-secondary)"),
        textDecoration: "none",
        fontWeight: isActive ? 600 : 500,
        fontSize: mobile ? "1.125rem" : "0.9rem",
        transition: "all 0.3s ease",
        textShadow: isActive ? "0 0 10px rgba(125, 211, 192, 0.5)" : "none",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "var(--accent-teal)";
        if (isActive) {
          e.currentTarget.style.textShadow = "0 0 20px rgba(125, 211, 192, 0.8), 0 0 30px rgba(125, 211, 192, 0.6)";
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = isActive ? "var(--accent-teal)" : (mobile ? "var(--text-primary)" : "var(--text-secondary)");
        if (isActive) {
          e.currentTarget.style.textShadow = "0 0 10px rgba(125, 211, 192, 0.5)";
        }
      }}
    >
      {children}
    </Link>
  );
}

function ContactButton({
  label,
  pathname,
  mobile = false,
  onNavigate,
}: {
  label: string;
  pathname: string;
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    if (isModifiedClick(e)) return;
    if (pathname === "/") {
      const el = document.getElementById("contact");
      if (el) {
        e.preventDefault();
        el.scrollIntoView();
        window.history.pushState(null, "", "#contact");
      }
    }
  };

  return (
    <Link
      href="/#contact"
      onClick={handleClick}
      className="btn btn-primary"
      style={{
        padding: mobile ? "0.65rem 1.5rem" : "0.55rem 1.35rem",
        fontSize: "0.92rem",
        fontWeight: 700,
        display: mobile ? "inline-block" : "inline-flex",
        alignItems: "center",
      }}
    >
      {label}
    </Link>
  );
}

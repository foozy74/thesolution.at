"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle2, AlertCircle, Loader2, Mail } from "lucide-react";

export function ContactForm() {
  const t = useTranslations("footer.form");
  const tFooter = useTranslations("footer");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // honeypot
  });

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot check: silently ignore automated bot submissions
    if (formData.website.trim().length > 0) {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "", website: "" });
      return;
    }

    setStatus("sending");
    setErrorMessage(null);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("error");
      setErrorMessage(t("errorConfig"));
      return;
    }

    try {
      const now = new Date();
      const formattedTime = now.toLocaleString("de-AT", {
        dateStyle: "medium",
        timeStyle: "short",
      });
      const subjectText = formData.subject.trim() || "Anfrage über thesolution.at";

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name.trim(),
          from_name: formData.name.trim(),
          email: formData.email.trim(),
          user_email: formData.email.trim(),
          reply_to: formData.email.trim(),
          time: formattedTime,
          date: formattedTime,
          subject: subjectText,
          subject_line: subjectText,
          subject_text: subjectText,
          title: subjectText,
          topic: subjectText,
          heading: subjectText,
          betreff: subjectText,
          message: formData.message.trim(),
        },
        publicKey
      );

      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "", website: "" });
    } catch {
      setStatus("error");
      setErrorMessage(t("errorGeneric"));
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setErrorMessage(null);
  };

  return (
    <div
      className="glass"
      style={{
        padding: "clamp(1.25rem, 4vw, 2.5rem)",
        borderRadius: "16px",
        maxWidth: "680px",
        margin: "0 auto 2.5rem auto",
        textAlign: "left",
      }}
    >
      <h3
        style={{
          fontSize: "1.6rem",
          marginBottom: "1.5rem",
          textAlign: "center",
        }}
      >
        {t("title")}
      </h3>

      {status === "success" ? (
        <div
          className="animate-in fade-in"
          style={{
            textAlign: "center",
            padding: "2rem 1rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <CheckCircle2
            size={56}
            style={{ color: "var(--accent-teal)", filter: "drop-shadow(0 0 15px rgba(125, 211, 192, 0.4))" }}
          />
          <h4 style={{ fontSize: "1.5rem" }}>{t("successTitle")}</h4>
          <p style={{ color: "var(--text-secondary)", maxWidth: "450px" }}>{t("successText")}</p>
          <button
            type="button"
            onClick={handleReset}
            className="btn glass"
            style={{ marginTop: "1rem", padding: "0.75rem 1.75rem", color: "var(--accent-teal)" }}
          >
            {t("sendAnother")}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {/* Honeypot field for bot filtering */}
          <div style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }} aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={handleChange}
            />
          </div>

          {status === "error" && (
            <div
              style={{
                background: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                borderRadius: "12px",
                padding: "1rem",
                display: "flex",
                alignItems: "flex-start",
                gap: "0.75rem",
                color: "#fca5a5",
                fontSize: "0.9rem",
              }}
              role="alert"
            >
              <AlertCircle size={20} style={{ flexShrink: 0, marginTop: "2px" }} />
              <div>
                <strong>{t("errorTitle")}: </strong>
                <span>{errorMessage}</span>
              </div>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "1.25rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <label htmlFor="contact-name" style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>
                {t("nameLabel")} <span style={{ color: "var(--accent-teal)" }}>*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                maxLength={120}
                value={formData.name}
                onChange={handleChange}
                placeholder={t("namePlaceholder")}
                className="contact-input"
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <label htmlFor="contact-email" style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>
                {t("emailLabel")} <span style={{ color: "var(--accent-teal)" }}>*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                maxLength={200}
                value={formData.email}
                onChange={handleChange}
                placeholder={t("emailPlaceholder")}
                className="contact-input"
              />
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="contact-subject" style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>
              {t("subjectLabel")}
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              maxLength={180}
              value={formData.subject}
              onChange={handleChange}
              placeholder={t("subjectPlaceholder")}
              className="contact-input"
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="contact-message" style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>
              {t("messageLabel")} <span style={{ color: "var(--accent-teal)" }}>*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              maxLength={4000}
              value={formData.message}
              onChange={handleChange}
              placeholder={t("messagePlaceholder")}
              className="contact-input"
              style={{ resize: "vertical" }}
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn btn-primary"
            style={{
              marginTop: "0.5rem",
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              fontSize: "1.05rem",
              opacity: status === "sending" ? 0.7 : 1,
              cursor: status === "sending" ? "not-allowed" : "pointer",
            }}
          >
            {status === "sending" ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>{t("sending")}</span>
              </>
            ) : (
              <>
                <Send size={18} />
                <span>{t("submit")}</span>
              </>
            )}
          </button>

          <p style={{ textAlign: "center", fontSize: "0.88rem", color: "var(--text-secondary)", marginTop: "0.25rem" }}>
            {tFooter("directEmailLabel")}{" "}
            <a
              href="mailto:office@thesolution.at"
              style={{
                color: "var(--accent-teal)",
                textDecoration: "underline",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.3rem",
                fontWeight: 600,
              }}
            >
              <Mail size={14} aria-hidden="true" />
              <span>office@thesolution.at</span>
            </a>
          </p>
        </form>
      )}
    </div>
  );
}

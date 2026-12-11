export type BlogLocale = "de" | "en";

export interface BlogSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LocalizedBlogContent {
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  sections: BlogSection[];
  ctaLabel?: string;
}

export interface BlogPost {
  slug: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  ctaHref?: string;
  ctaExternal?: boolean;
  de: LocalizedBlogContent;
  en: LocalizedBlogContent;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "pflegschaftskonto-sturzmelder-m5sticks3",
    date: "2026-12-11",
    tags: ["IoT", "ESP32-S3", "M5StickS3", "PflegschaftsKonto"],
    ctaHref: "https://pflegschaftskonto.at/sturzmelder",
    ctaExternal: true,
    de: {
      title: "PflegschaftsKonto.at: WLAN-Sturzmelder-Add-on (M5StickS3) & Browser-Flasher",
      category: "Hardware & Add-on",
      summary:
        "Wir stellen den ersten Firmware-Prototyp (v0.2.0-preview) für ein lötfreies WLAN-Sturzmelder-Add-on auf Basis des M5Stack M5StickS3 vor — inklusive lokal gehostetem 1-Klick-Browser-Flasher ohne externes CDN.",
      highlights: [
        "Handelsüblicher M5Stack M5StickS3 (20 g, CE/RoHS, ca. 20–25 €) — kein Löten, kein 3D-Druck",
        "3-Phasen-Erkennung (Schwerelosigkeit → Aufprall → 5 s Regungslosigkeit) + 45-s-Vor-Alarm",
        "1-Klick-Installation per USB-C im Browser unter pflegschaftskonto.at/sturzmelder",
      ],
      sections: [
        {
          paragraphs: [
            "Viele vertretene Personen in Österreich leben weiterhin allein zu Hause. Als optionales Add-on zu PflegschaftsKonto.at entwickeln wir einen ruhigen, leicht bedienbaren WLAN-Sturzmelder, der ohne Bastelarbeit auskommt.",
            "Statt eigener Löt-Hardware setzen wir auf den kompakten M5Stack M5StickS3 (ESP32-S3, BMI270-Bewegungssensor, 1-W-Lautsprecher, 1,14-Zoll-Display und großer Front-Knopf) mit Hersteller-CE/RoHS.",
          ],
        },
        {
          heading: "3-Phasen-Muster & 2-Stufen-Alarm gegen Fehlalarme",
          paragraphs: [
            "Der Sensor wertet die Beschleunigung lokal am Gerät aus und löst nur bei vollständigem Sturzmuster aus: freier Fall (< 0,45 g) → harter Aufprall (> 2,8 g) → mindestens 5 Sekunden Regungslosigkeit.",
          ],
          bullets: [
            "Vor-Alarm (45 Sekunden): Großer roter Countdown am Display, lauter 1-W-Warnton und optional eine Meldung ans eigene Handy.",
            "Falschalarm-Entwarnung: Ein kurzer Druck auf den großen Front-Knopf (oder ein Klick am Handy) bricht den Vorgang sofort ab.",
            "Eskalation bei echtem Sturz oder 3-Sekunden-SOS: Serverseitige Alarmierung aller Notfallkontakte per Brevo-SMS & E-Mail plus gestaffelte automatische Sprachanruf-Kette (Taste 1 zum Quittieren).",
          ],
        },
        {
          heading: "Direkt im Browser testen (v0.2.0-preview)",
          paragraphs: [
            "Auf pflegschaftskonto.at/sturzmelder lässt sich die Firmware per USB-C direkt in Chrome oder Edge aufspielen — vollständig self-hosted über ESP Web Tools ohne externe Skripte. Hinweis: Das geplante Add-on ist eine freiwillige Alltagshilfe (kein Medizinprodukt, kein Ersatz für den Notruf 144 oder einen zertifizierten Hausnotruf; bei Herzschrittmachern wegen der magnetischen Rückseite am Gürtel statt auf der Brust tragen).",
          ],
        },
      ],
      ctaLabel: "Zur Sturzmelder-Firmware & Installation",
    },
    en: {
      title: "PflegschaftsKonto.at: Wi-Fi Fall Detector Add-on (M5StickS3) & Browser Flasher",
      category: "Hardware & Add-on",
      summary:
        "Introducing the first firmware preview (v0.2.0-preview) for a zero-soldering Wi-Fi fall detector add-on based on the M5Stack M5StickS3 — complete with a self-hosted 1-click browser Web Flasher.",
      highlights: [
        "Off-the-shelf M5Stack M5StickS3 (20 g, CE/RoHS, ~€20–25) — no soldering or 3D printing required",
        "3-phase fall detection (free-fall → impact → 5 s stillness) + 45-second pre-alarm window",
        "1-click USB-C installation directly in Chrome/Edge at pflegschaftskonto.at/sturzmelder",
      ],
      sections: [
        {
          paragraphs: [
            "Many elderly people supported via PflegschaftsKonto.at still live independently at home. As an optional add-on, we are building a calm, single-button Wi-Fi fall assistant that families can set up in minutes.",
            "Instead of custom soldered hardware, the firmware targets the off-the-shelf M5Stack M5StickS3 (ESP32-S3, BMI270 6-axis IMU, 1 W speaker, 1.14-inch display, and one large front button) with manufacturer CE/RoHS compliance.",
          ],
        },
        {
          heading: "3-Phase Pattern & Two-Stage False-Alarm Protection",
          paragraphs: [
            "All raw acceleration data stays on the device. Only a complete 3-phase pattern triggers a pre-alarm: free-fall (< 0.45 g) → sharp impact (> 2.8 g) → at least 5 seconds of stillness.",
          ],
          bullets: [
            "Pre-alarm (45 seconds): High-contrast countdown on screen, loud 1 W speaker alert, and optional notification to the wearer's own phone.",
            "False-alarm cancel: A single short press on the front button (or one tap on the phone) immediately cancels the alert.",
            "Real fall or 3-second manual SOS: Server-side escalation via EU SMS & email to all emergency contacts plus a staggered automated voice-call chain (press 1 to acknowledge).",
          ],
        },
        {
          heading: "Try the Preview in Your Browser (v0.2.0-preview)",
          paragraphs: [
            "The firmware is available via a 100% self-hosted ESP Web Tools page (zero external CDNs) at pflegschaftskonto.at/sturzmelder. Note: This add-on is a voluntary everyday aid — not a medical device and not a replacement for emergency services (144) or certified 24/7 telecare.",
          ],
        },
      ],
      ctaLabel: "Open Fall Detector Firmware & Flasher",
    },
  },
  {
    slug: "neue-produkte-pflegschaftskonto-und-opengym",
    date: "2026-12-11",
    tags: ["Products", "SaaS", "EU Hosting", "Security"],
    ctaHref: "/tools/product",
    ctaExternal: false,
    de: {
      title: "Neu auf unserer Products-Seite: PflegschaftsKonto.at & openGym",
      category: "Produkt-Update",
      summary:
        "Zwei neue europäische Anwendungen sind ab sofort live auf thesolution.at/tools/product: PflegschaftsKonto.at für österreichische Erwachsenenvertreter:innen (inkl. aktuellem Sicherheits-Review) und openGym für selbst gehostetes Kraft- & Gewichtstracking.",
      highlights: [
        "PflegschaftsKonto.at: 5-sprachige Web-App, EU-Belegscan, Bank-CSV-Import & de-AT Gerichts-PDF",
        "Frisch gehärtet: Externes Sicherheits-Review mit Auth-Hardening, PDF-Anfangsstand-Fix & Cloudflare-Only-Origin",
        "openGym (gym.thesolution.at): Self-hosted Workout-Tracker mit 5.600+ Übungen, Passkeys & KI-Coach",
      ],
      sections: [
        {
          paragraphs: [
            "Unsere Produktseite unter thesolution.at/tools/product wächst weiter: Mit PflegschaftsKonto.at und openGym stehen ab sofort zwei neue produktive Anwendungen aus unserem EU-Hosting-Ökosystem bereit.",
          ],
        },
        {
          heading: "PflegschaftsKonto.at — inkl. abgeschlossenem Security-Review",
          bullets: [
            "Trennt eigenes Geld (Barauslagen) sauber vom Hauptkonto der vertretenen Person und erzeugt per Klick die druckfertige Pflegschaftsrechnung fürs österreichische Bezirksgericht.",
            "Strikte Fall-Mandantenfähigkeit, AES-256-GCM-Verschlüsselung pro Fall und verschlüsselte tägliche Offsite-Backups.",
            "Aktuelles externes Review direkt live ausgerollt: atomares Login-Rate-Limit (pg_advisory_xact_lock), gehärteter Einladungs-Flow, korrigierter PDF-Anfangsstand bei Folgezeiträumen sowie Cloudflare-Only-Schutz am Caddy-Origin.",
          ],
        },
        {
          heading: "openGym — Trainingsdaten in eigener Hand",
          bullets: [
            "Über 5.600 Übungen mit Animationen, Wochen- und Rotationsplänen, Progressionsregeln und Körpergewichts-Verlauf.",
            "Passkey-Login ohne Abo, ohne Werbung und ohne Telemetrie — auf Wunsch mit integriertem OpenRouter-KI-Coach.",
            "Direkt erreichbar unter gym.thesolution.at.",
          ],
        },
      ],
      ctaLabel: "Alle Produkte ansehen",
    },
    en: {
      title: "New on Our Products Page: PflegschaftsKonto.at & openGym",
      category: "Product Update",
      summary:
        "Two live European self-hosted applications have joined thesolution.at/tools/product: PflegschaftsKonto.at for Austrian adult guardianship accounting (freshly security-hardened) and openGym for self-hosted workout & body-weight tracking.",
      highlights: [
        "PflegschaftsKonto.at: 5-language web app, EU receipt OCR, bank CSV import & de-AT court PDF",
        "Freshly hardened: External security review applied (auth hardening, PDF opening balance fix, Cloudflare-only origin)",
        "openGym (gym.thesolution.at): Self-hosted workout tracker with 5,600+ exercises, passkeys & optional AI Coach",
      ],
      sections: [
        {
          paragraphs: [
            "Our products showcase at thesolution.at/tools/product now features two additional live, privacy-first applications operated in our European hosting stack: PflegschaftsKonto.at and openGym.",
          ],
        },
        {
          heading: "PflegschaftsKonto.at — Including Fresh Security Hardening",
          bullets: [
            "Separates personal out-of-pocket expenses from the represented person's main account and generates court-ready PDF reports for Austrian district courts.",
            "Per-case tenant isolation, per-case AES-256-GCM receipt encryption, and daily encrypted offsite backups.",
            "Latest external security review rolled out to production: atomic login rate limiting via PostgreSQL advisory locks, hardened sibling invitations, refined multi-period PDF opening balances, and Cloudflare-only Caddy origin enforcement.",
          ],
        },
        {
          heading: "openGym — Own Your Training Data",
          bullets: [
            "Over 5,600 animated exercises, weekly or rotation routines, progression rules, and body-weight tracking.",
            "Passkey authentication with zero subscriptions, zero ads, and zero telemetry — plus an optional OpenRouter AI Coach.",
            "Live at gym.thesolution.at.",
          ],
        },
      ],
      ctaLabel: "Explore All Products",
    },
  },
  {
    slug: "pflegschaftskonto-pilot-fuenf-sprachen-sms-login",
    date: "2026-12-07",
    tags: ["PflegschaftsKonto", "i18n", "Brevo EU", "Launch"],
    ctaHref: "https://pflegschaftskonto.at/neuigkeiten",
    ctaExternal: true,
    de: {
      title: "PflegschaftsKonto.at Pilot live: 5 Sprachen, SMS-Login & bebilderte Hilfe",
      category: "Meilenstein",
      summary:
        "Die österreichische Pilotphase von PflegschaftsKonto.at ist gestartet — inklusive 5-sprachiger Oberfläche (DE/EN/TR/HU/ES), passwortlosem SMS- & E-Mail-Login über Brevo EU und barrierefreier Hilfeseite.",
      highlights: [
        "In der Muttersprache erfassen (DE · EN · TR · HU · ES) — immer auf offiziellem Amtsdeutsch fürs Gericht abgeben",
        "Passwortloser 6-Stellen-Login per E-Mail oder SMS über Brevo (EU/Frankreich)",
        "Familien-Zugangsschein (QR-/Lese-Code) für Geschwister ohne eigenes Konto",
      ],
      sections: [
        {
          paragraphs: [
            "Mit dem Start der Pilotphase unter pflegschaftskonto.at und app.pflegschaftskonto.at unterstützen wir Angehörige und Erwachsenenvertreter:innen in Österreich dabei, Belege laufend und stressfrei zu ordnen.",
          ],
        },
        {
          heading: "Highlights des ersten Pilot-Releases (MVP v1)",
          bullets: [
            "EU-Belegscan (Mistral, Frankreich) mit ausdrücklicher Art.-9-DSGVO-Einwilligung und manuellem Fallback.",
            "Fertige Bank-CSV-Importe für Erste Bank / Sparkasse (George), Raiffeisen (ELBA) sowie generisches 3-Spalten-Mapping mit Duplikatschutz.",
            "Öffentliche, druckfreundliche Hilfeseite unter app.pflegschaftskonto.at/hilfe mit drei übersetzten Inline-SVG-Schaubildern.",
          ],
        },
      ],
      ctaLabel: "Alle Neuigkeiten auf PflegschaftsKonto.at",
    },
    en: {
      title: "PflegschaftsKonto.at Pilot Live: 5 Languages, SMS Login & Illustrated Guide",
      category: "Milestone",
      summary:
        "The Austrian pilot phase of PflegschaftsKonto.at is live — featuring a 5-language interface (DE/EN/TR/HU/ES), passwordless EU SMS & email login via Brevo, and an accessible illustrated help guide.",
      highlights: [
        "Record in your native language (DE · EN · TR · HU · ES) — always export in official Austrian court German",
        "Passwordless 6-digit login via email or SMS powered by Brevo (EU/France)",
        "Family Read-Only Pass (QR & access code) for relatives without needing an account",
      ],
      sections: [
        {
          paragraphs: [
            "With the launch of the pilot on pflegschaftskonto.at and app.pflegschaftskonto.at, family caregivers and adult legal representatives in Austria can track receipts and expenses year-round without accounting jargon.",
          ],
        },
        {
          heading: "MVP v1 Pilot Highlights",
          bullets: [
            "EU receipt OCR (Mistral, France) with explicit GDPR Art. 9 consent and manual entry fallback.",
            "Built-in Austrian bank CSV importers for Erste Bank / Sparkasse (George) and Raiffeisen (ELBA), plus generic 3-column mapping with duplicate detection.",
            "Public, print-friendly help center at app.pflegschaftskonto.at/hilfe featuring three translated inline SVG diagrams.",
          ],
        },
      ],
      ctaLabel: "Read All News on PflegschaftsKonto.at",
    },
  },
];

export function getAllBlogPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function formatBlogDate(isoDate: string, locale: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat(locale === "de" ? "de-AT" : "en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(dt);
}

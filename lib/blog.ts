export type BlogLocale = "de" | "en";

export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface BlogCodeBlock {
  label?: string;
  content: string;
}

export interface BlogAudio {
  src: string;
  mimeType: string;
  duration: string;
  titleDe: string;
  titleEn: string;
  noteDe?: string;
  noteEn?: string;
}

export interface BlogSection {
  heading?: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: BlogTable;
  code?: BlogCodeBlock;
}

export interface LocalizedBlogContent {
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  sections: BlogSection[];
  ctaLabel?: string;
}

export interface BlogImage {
  src: string;
  altDe: string;
  altEn: string;
  captionDe?: string;
  captionEn?: string;
}

export interface BlogPost {
  slug: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  audio?: BlogAudio;
  image?: BlogImage;
  ctaHref?: string;
  ctaExternal?: boolean;
  de: LocalizedBlogContent;
  en: LocalizedBlogContent;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "bambu-lab-3d-druck-service-wien-3d-thesolution-at",
    date: "2026-12-31",
    tags: [
      "3D-Druck",
      "Bambu Lab",
      "OrcaSlicer",
      "Automatisierung",
      "Coolify",
      "PostgreSQL 18",
      "Wien",
    ],
    ctaHref: "https://3d.thesolution.at",
    ctaExternal: true,
    de: {
      title:
        "Neu bei thesolution.at: Automatisierter Bambu-Lab 3D-Druck-Service unter 3d.thesolution.at",
      category: "Product Lab & Automatisierung",
      summary:
        "Ab sofort bieten wir unter 3d.thesolution.at einen eigenen On-Demand-3D-Druck-Service aus Wien an: 3D-Modell (.stl, .3mf, .obj) hochladen, live in 3D prüfen, automatisch kalkulieren, Bestätigung & Warteschlange transparent verfolgen — inklusive Live-Filamentbestand, automatischer Materialbeschaffung und optionalem Paket-Service.",
      highlights: [
        "Interaktiver 3D-Konfigurator: Upload von .stl, .3mf und .obj mit Three.js-Vorschau im 256×256×256-mm Bambu-Lab-Bauraum und sofortiger Richtpreis-Berechnung",
        "Vollautomatisch mit Sicherheits-Gate: Headless OrcaSlicer-Worker berechnet exakte Gramm & Druckzeit; jeder Auftrag wird vor Druckstart kurz geprüft und verbindlich bestätigt",
        "Live-Materialbestand & automatische Beschaffung: Echtzeit-Verfügbarkeit für Bambu PLA, PETG HF, ASA und TPU — fehlt Filament, wird automatisch eine Nachbestellung ausgelöst und der Auftrag bei Wareneingang in die Queue geschoben",
        "Flexibel bei Übergabe & Versand: Kostenlose Selbstabholung in 1100 Wien oder optionaler Paket-Service (AT & EU) mit automatischer Paketgrößen-Berechnung (S/M/L) und Tracking",
      ],
      sections: [
        {
          heading: "1. Warum wir einen eigenen 3D-Druck-Service gestartet haben",
          paragraphs: [
            "Bei unseren eigenen Hardware- und IoT-Projekten — etwa Gehäusen für den WLAN-Sturzmelder, Halterungen für Sensorik oder Prototypen im Labor — sind schnelle, reproduzierbare 3D-Drucke längst Teil unseres Alltags. Gleichzeitig kennen viele Entwickler:innen, Maker und kleine Betriebe das Problem klassischer Druckdienstleister: intransparente Preise, wochenlange Lieferzeiten oder umständliches Hin-und-Her per E-Mail.",
            "Mit 3d.thesolution.at bringen wir unseren eigenen Bambu-Lab-Druckservice direkt online — so weit wie möglich automatisiert, aber bewusst mit einer menschlichen Qualitäts- und Machbarkeitsprüfung vor dem Druckstart. So vermeiden wir fehlerhafte Meshes, unmögliche Überhänge oder falsche Materialwahl, bevor das erste Gramm Filament verdruckt wird.",
          ],
        },
        {
          heading: "2. So funktioniert der Ablauf für Kund:innen",
          paragraphs: [
            "Von der 3D-Datei bis zum fertigen Bauteil läuft der gesamte Prozess über einen klaren, nachvollziehbaren Workflow — ohne Registrierungszwang:",
          ],
          bullets: [
            "1. Datei hochladen & live prüfen: .stl-, .3mf- oder .obj-Datei (bis 50 MB) per Drag & Drop hochladen. Die integrierte Three.js-Ansicht zeigt das Bauteil direkt auf dem virtuellen Bambu-Lab-Druckbett (256 × 256 × 256 mm) in der gewählten Filamentfarbe und prüft sofort, ob die Maße in den Bauraum passen.",
            "2. Material, Qualität & Stückzahl wählen: Schichthöhe (0,12 / 0,20 / 0,28 mm), Infill, Stützstrukturen und Stückzahl (inkl. automatischem Mengenrabatt ab 5 bzw. 10 Stück) konfigurieren. Der Konfigurator zeigt live den aktuellen Lagerbestand jedes Filaments.",
            "3. Abholung oder optionaler Paket-Service: Kostenlose Selbstabholung in 1100 Wien nach Terminvereinbarung — oder versicherter Paketversand nach Österreich und in die EU, wobei die Paketklasse (S, M oder L) automatisch aus den 3D-Maßen inkl. Polsterpuffer und Gewicht berechnet wird.",
            "4. Automatische OrcaSlicer-Analyse & Bestätigung: Nach dem Absenden reiht das System automatisch einen Slicing-Job mit echten Bambu-Lab-Profilen ein, prüft Gewicht und Druckzeit exakt nach und sendet dir nach kurzer Freigabe die verbindliche Auftragsbestätigung.",
            "5. Transparente Warteschlange per Status-Link: Über deinen persönlichen Tracking-Link (/auftrag/...) siehst du jederzeit deinen aktuellen Status, deine Position in der Druck-Warteschlange, den Materialstatus und später die Paket-Sendungsnummer.",
          ],
        },
        {
          heading: "3. Live-Materialbestand & automatische Beschaffung",
          paragraphs: [
            "Ein häufiger Engpass bei kleineren 3D-Druck-Services ist die Materialverfügbarkeit. Deshalb verwaltet 3d.thesolution.at den Filamentbestand grammscharf inklusive Reservierungen für bereits bestätigte Aufträge in der Warteschlange.",
            "Ist das gewünschte Material (z. B. Bambu PLA Matte, PETG HF, UV-beständiges ASA oder flexibles TPU 95A) ausreichend lagernd, wird die benötigte Menge bei Freigabe sofort reserviert. Reicht der Bestand nicht aus, zeigt der Konfigurator bereits vorab die Beschaffungszeit an — bei Bestätigung landet der Bedarf automatisch auf unserer Einkaufsliste. Sobald die neue Spule eingebucht wird, rücken wartende Aufträge automatisch in die aktive Druck-Warteschlange nach und Kund:innen werden per E-Mail informiert.",
          ],
        },
        {
          heading: "4. Ein Blick unter die Haube: Ressourcenschonende EU-Architektur",
          paragraphs: [
            "Wie alle unsere Plattformen im EU Product Lab läuft auch 3d.thesolution.at vollständig DSGVO-konform auf unserer eigenen europäischen VPS-Infrastruktur — klar isoliert von sensiblen LegalTech- und CareTech-Systemen. Besonders beim Headless-Slicing unbekannter 3D-Dateien ist strikte Ressourcenkontrolle entscheidend:",
          ],
          table: {
            headers: ["Komponente", "Technologie & Betrieb", "Zweck & Sicherheitsgrenze"],
            rows: [
              [
                "Web-App & 3D-Preview",
                "Next.js 15 Standalone · Three.js · Tailwind 4",
                "Konfigurator, Live-Statusseite & Admin-Steuerung (512 MiB RAM-Limit, non-root)",
              ],
              [
                "Datenbank & Queue",
                "Coolify-Managed PostgreSQL 18 (intern)",
                "Aufträge, Materialbestand, Beschaffung & Job-Queue ohne extra Redis-Overhead",
              ],
              [
                "Headless Slicer-Worker",
                "OrcaSlicer CLI (x86_64) · Bambu-Profile",
                "Strikt 1 Job gleichzeitig (FOR UPDATE SKIP LOCKED + LISTEN/NOTIFY), 90s Timeout, Read-Only Upload-Volume",
              ],
              [
                "CI/CD-Pipeline",
                "GitHub Actions → GHCR → Coolify Webhook",
                "Images werden komplett auf GitHub-Runnern gebaut — null Build-Last am Produktions-VPS",
              ],
            ],
          },
        },
        {
          heading: "5. Rechtliche Klarheit & Start",
          paragraphs: [
            "Alle Preise werden vor dem Absenden transparent nach Rüstpauschale, Material, Maschinenzeit und optionalem Paket-Service aufgeschlüsselt. Da es sich um individuelle Maßanfertigungen nach Kundendatei handelt, weisen wir bereits im Bestellprozess klar auf den Ausschluss des 14-tägigen Widerrufsrechts gemäß § 18 Abs. 1 Z 3 FAGG sowie auf Urheberrechts- und Materialhinweise hin.",
            "Du hast ein 3D-Modell für ein Ersatzteil, Gehäuse oder einen Prototyp? Probier den neuen Konfigurator direkt unter 3d.thesolution.at aus!",
          ],
        },
      ],
      ctaLabel: "3D-Druck-Konfigurator öffnen",
    },
    en: {
      title:
        "New at thesolution.at: Automated Bambu Lab 3D Printing Service at 3d.thesolution.at",
      category: "Product Lab & Automation",
      summary:
        "We have launched our own on-demand 3D printing service from Vienna at 3d.thesolution.at: upload your 3D model (.stl, .3mf, .obj), inspect it in an interactive 3D preview, get instant pricing, follow a transparent approval & print queue — complete with live filament inventory, automated procurement, and optional parcel shipping.",
      highlights: [
        "Interactive 3D configurator: drag-and-drop .stl, .3mf, and .obj files with a Three.js preview inside the 256×256×256 mm Bambu Lab build volume and instant estimate",
        "Automated with a human confirmation gate: a headless OrcaSlicer worker computes exact filament weight and print duration, while every order receives a quick review and binding confirmation before printing",
        "Live filament stock & auto-procurement: real-time availability for Bambu PLA, PETG HF, ASA, and TPU — if stock is low, a restock item is created automatically and waiting orders enter the queue once material arrives",
        "Flexible handover: free local pickup in 1100 Vienna or optional tracked parcel shipping (Austria & EU) with automatic S/M/L box sizing",
      ],
      sections: [
        {
          heading: "1. Why We Built Our Own 3D Printing Service",
          paragraphs: [
            "Across our own hardware and IoT projects — such as enclosures for our Wi-Fi fall detector, custom sensor mounts, and lab prototypes — fast, repeatable 3D printing has become part of daily engineering. Yet many makers, engineers, and small businesses struggle with traditional print bureaus: opaque quotes, slow turnaround, and endless email back-and-forth.",
            "With 3d.thesolution.at, we are opening our Bambu Lab printing workflow directly online — automated end-to-end where it helps, while intentionally keeping a fast human confirmation step before printing starts so broken meshes, impossible overhangs, or mismatched materials are caught upfront.",
          ],
        },
        {
          heading: "2. How Ordering Works",
          paragraphs: [
            "From 3D file upload to finished part, the entire workflow is transparent and requires no account registration:",
          ],
          bullets: [
            "1. Upload & live 3D inspection: drop any .stl, .3mf, or .obj file (up to 50 MB). The built-in Three.js viewer renders your part directly on the 256 × 256 × 256 mm Bambu Lab build plate in your chosen filament color and checks fit instantly.",
            "2. Configure material, quality & quantity: choose layer height (0.12 / 0.20 / 0.28 mm), infill, supports, and quantity (with automatic volume discounts at 5+ and 10+ parts) alongside real-time filament availability.",
            "3. Pickup or optional parcel service: free pickup in 1100 Vienna by appointment, or tracked parcel shipping across Austria and the EU with automatic S/M/L sizing based on padded 3D dimensions and weight.",
            "4. Headless OrcaSlicer check & confirmation: once submitted, our worker slices the model with Bambu Lab profiles for exact gram and time numbers; after our quick review you receive your binding confirmation.",
            "5. Transparent queue tracking: your personal tracking link (/auftrag/...) shows live order status, print queue position, material status, and parcel tracking details.",
          ],
        },
        {
          heading: "3. Live Filament Inventory & Automatic Restocking",
          paragraphs: [
            "To prevent unexpected delays, 3d.thesolution.at tracks every filament spool down to the gram — separating physical stock from grams already reserved for confirmed orders in the queue.",
            "When enough material is available, grams are reserved automatically upon approval. When a color or engineering filament needs restocking, the configurator displays the lead time upfront and automatically creates a purchasing entry upon confirmation. As soon as new spools are checked in, waiting orders are promoted to the print queue and customers are notified automatically.",
          ],
        },
        {
          heading: "4. Under the Hood: Lean, Hardened EU Architecture",
          paragraphs: [
            "Just like every platform in our EU Product Lab, 3d.thesolution.at runs GDPR-first on our own European VPS infrastructure — isolated from critical LegalTech and CareTech workloads, with strict resource caps on untrusted 3D file slicing:",
          ],
          table: {
            headers: ["Component", "Stack & Runtime", "Purpose & Isolation"],
            rows: [
              [
                "Web App & 3D Preview",
                "Next.js 15 Standalone · Three.js · Tailwind 4",
                "Configurator, live status page & admin console (512 MiB RAM limit, non-root)",
              ],
              [
                "Database & Queue",
                "Coolify-Managed PostgreSQL 18 (internal)",
                "Orders, filament inventory, procurement & job queue without extra Redis overhead",
              ],
              [
                "Headless Slicer Worker",
                "OrcaSlicer CLI (x86_64) · Bambu profiles",
                "Strict 1-job concurrency (FOR UPDATE SKIP LOCKED + LISTEN/NOTIFY), 90s timeout, read-only upload mount",
              ],
              [
                "CI/CD Pipeline",
                "GitHub Actions → GHCR → Coolify Webhook",
                "Images are built on GitHub runners — zero build load on the production VPS",
              ],
            ],
          },
        },
        {
          heading: "5. Ready to Try",
          paragraphs: [
            "Every quote transparently breaks down setup fee, filament cost, machine time, volume discount, and optional shipping — including clear Austrian/EU custom-manufacturing notices (§ 18 FAGG) and copyright confirmation.",
            "Have a replacement part, enclosure, or prototype ready to print? Try the new configurator directly at 3d.thesolution.at.",
          ],
        },
      ],
      ctaLabel: "Open 3D Print Configurator",
    },
  },
  {
    slug: "vsphere-express-vs-vvf-vs-vcf-vmware-betriebsmodelle",
    date: "2026-12-21",
    tags: [
      "vSphere Express",
      "VVF 9.1",
      "VCF 9.1",
      "NVMe Memory Tiering",
      "NSX VPC",
      "Private Cloud",
    ],
    ctaHref: "/#contact",
    ctaExternal: false,
    de: {
      title:
        "vSphere Express vs. VVF vs. VCF: Der ultimative Vergleich der VMware-Betriebsmodelle",
      category: "VMware & Architektur",
      summary:
        "Technischer Architektur- und Betriebsvergleich der drei zentralen VMware-Plattform-Optionen: vSphere Express als fokussierte Einstiegslösung, VMware vSphere Foundation (VVF 9.1) für erweiterte Enterprise-Virtualisierung mit NVMe Memory Tiering und VMware Cloud Foundation (VCF 9.1) als vollständige Private-Cloud-Plattform mit NSX VPCs, Mixed Tenancy, ULM und Confidential Computing.",
      highlights: [
        "vSphere Express: Fokussiertes 4-Komponenten-Fundament (ESX, vCenter, VCF Operations, License Server) mit klarer Installationssequenz und unterbrechungsfreiem Upgrade-Pfad",
        "VMware vSphere Foundation (VVF 9.1): Erweiterte Enterprise-Virtualisierung mit NVMe Memory Tiering ohne Host-Reboot (esxcli memtier, bis 1:4) und vSphere Configuration Profiles",
        "VMware Cloud Foundation (VCF 9.1): Vollständige Private-Cloud-Architektur (Fleets, Instances, Domains) mit FC/NFS für Management Domains, Workload-Domain-Ops über VCF Operations sowie Mixed Tenancy und DTGW VLAN-backed VPCs",
        "Tief integrierte Security & Governance: VCF Identity Broker (JIT, SCIM 2.0, Hybrid), VMware Salt Compliance, User-Level Monitor (ULM), Host Live Patching und Confidential Computing (AMD SEV-SNP / Intel TDX)",
      ],
      sections: [
        {
          heading:
            "1. Einleitung: Die Evolution der VMware-Infrastruktur-Optionen",
          paragraphs: [
            "Die Anforderungen an moderne Rechenzentrumsarchitekturen verändern sich kontinuierlich. Unternehmens-IT-Organisationen stehen vor der Herausforderung, ihre Infrastrukturen von traditioneller Server-Virtualisierung hin zu hochflexiblen Cloud-Betriebsmodellen weiterzuentwickeln. VMware adressiert diese unterschiedlichen Reifegrade und betrieblichen Zielsetzungen über drei zentrale Plattform-Optionen: vSphere Express, VMware vSphere Foundation (VVF) und VMware Cloud Foundation (VCF).",
            "Obwohl alle drei Betriebsmodelle auf demselben bewährten Hypervisor-Fundament aufbauen und virtualisierte Workloads zuverlässig ausführen, unterscheiden sie sich grundlegend in ihrem operativen Funktionsumfang, ihrer architektonischen Tiefe, dem Grad der Stack-Integration sowie den angestrebten Bereitstellungsszenarien. Während vSphere Express als fokussierte Einstiegslösung konzipiert ist, erweitert VMware vSphere Foundation (VVF) das Spektrum um fortgeschrittene Enterprise-Virtualisierungs- und Lifecycle-Funktionen. VMware Cloud Foundation (VCF) stellt schließlich die vollständige Private-Cloud-Plattform dar, in der Compute, Storage, Software-Defined Networking, automatisierter Self-Service und tief integrierte Platform-Security nahtlos zusammenwirken.",
            "Für IT-Architekten ist ein fundiertes Verständnis dieser Unterscheidungsmerkmale essenziell, um Plattformen evolutiv und ohne betriebliche Brüche an steigende Unternehmensanforderungen anzupassen.",
          ],
        },
        {
          heading: "2. vSphere Express: Die fokussierte Einstiegslösung",
          paragraphs: [
            "vSphere Express stellt das schlanke Fundament für Umgebungen dar, bei denen die fokussierte Virtualisierung mit einem überschaubaren Plattform-Scope im Vordergrund steht. Die Architektur baut auf vier eng aufeinander abgestimmten Kernkomponenten auf und folgt bei Installation und Konfiguration einer strikt vorgegebenen Sequenz.",
            "Zielgruppe und Einsatzszenarien: vSphere Express richtet sich primär an Organisationen, die eine vereinfachte zentrale Verwaltung und Lizenzierung bei geringem betrieblichem Plattform-Umfang suchen. Die Lösung eignet sich ideal für kleinere Standorte, Außenstellen oder spezialisierte Workload-Cluster ohne komplexe Software-Defined-Networking- oder Cloud-Automatisierungsstrukturen – und bietet gleichzeitig von Beginn an eine architektonisch saubere Grundstruktur mit einem klaren, unterbrechungsfreien Pfad für ein späteres Upgrade auf erweiterte VMware-Betriebsmodelle.",
          ],
          bullets: [
            "ESX: Der Hypervisor zur Bereitstellung und Isolation der grundlegenden Compute-Ressourcen.",
            "vCenter: Die zentrale Verwaltungsinstanz zur Steuerung der virtualisierten Infrastruktur.",
            "VCF Operations: Die betriebliche Überwachungs- und Diagnosekomponente für Transparenz über Systemzustände und Performance.",
            "License Server: Die zentrale Einheit zur Verwaltung und Bereitstellung der zugewiesenen Plattform-Lizenzen.",
          ],
          code: {
            label: "Strikte Bereitstellungssequenz für vSphere Express",
            content:
              "1. ESX-Hosts installieren (Compute-Fundament)\n2. vCenter Server deployen (zentrale Verwaltung)\n3. VCF Operations anbinden (Überwachung & Diagnose)\n4. License Server bereitstellen (Lizenzzuweisung & Plattform-Validierung)",
          },
        },
        {
          heading:
            "3. VMware vSphere Foundation (VVF): Die erweiterte Enterprise-Virtualisierung",
          paragraphs: [
            "VMware vSphere Foundation (VVF) hebt die Kernvirtualisierung auf das Niveau einer erweiterten Enterprise-Plattform. VVF bietet umfassende Funktionalitäten in den Bereichen Compute-Leistung, fortgeschrittene Speicherverwaltung, erweiterte betriebliche Sichtbarkeit, automatisiertes Performance-Tuning sowie System-Governance.",
            "Beim Upgrade auf Version 9.1.x umfasst der Bereitstellungsprozess von VVF die Ausrollung der VCF Management Services sowie des License Servers. Dieser Pfad ermöglicht die nahtlose Modernisierung bestehender vSphere-8-, vSAN- und Aria-Operations-8-Umgebungen auf den Stand 9.1.x.",
            "Operativer Nutzen gegenüber vSphere Express: Der Übergang auf VVF ist der logische Schritt für wachsende Unternehmensumgebungen, deren Anforderungen über reine VM-Verwaltung hinausgehen. IT-Teams erhalten tiefere Kontrolle über Compute- und Storage-Ressourcen, ein vereinfachtes Stack-Lifecycle-Management und profilbasierte Governance ohne manuelle Konfigurationsaufwände – ideal für anspruchsvolle Enterprise-Workloads mit hohen Anforderungen an Verfügbarkeit, Dichte und Performance.",
          ],
          bullets: [
            "NVMe Memory Tiering (VVF 9.1): Ergänzend zu DRAM (Tier 0) lassen sich schnelle NVMe-Geräte als Tier 1 für kalte Speicherseiten einbinden. Die Konfiguration erfolgt über den neuen Namespace esxcli memtier oder über vSphere Configuration Profiles vollständig im laufenden Betrieb – ohne Host-Reboots oder dedizierte RAID-Controller. Das konfigurierbare Verhältnis von DRAM zu NVMe (standardmäßig 1:1, skalierbar bis zu 1:4) erweitert die effektive Speicherkapazität signifikant, während vMotion, DRS und HA voll funktionsfähig bleiben.",
            "vSphere Configuration Profiles: Zentrales Instrument zur Durchsetzung standardisierter Host-Konfigurationen auf Clusterebene, das Abweichungen (Configuration Drift) automatisch erkennt und korrigiert.",
          ],
        },
        {
          heading:
            "4. VMware Cloud Foundation (VCF): Architektur und Stack-Integration",
          paragraphs: [
            "VMware Cloud Foundation (VCF) ist keine bloße Zusammenstellung isolierter Softwareprodukte, sondern eine vollständig integrierte Private-Cloud-Plattform. VCF vereint sämtliche Kernsäulen moderner Infrastruktur in einem standardisierten Betriebsmodell: Compute (ESX), Storage (vSAN ESA, S3 Object Store), Software-Defined Networking (NSX), Operations (VCF Operations), Automatisierung (VCF Automation) sowie plattformintegrierte Sicherheit.",
            "Hinsichtlich der Komponentenverteilung trennt VCF strikt zwischen Fleet- und Instanz-Ebene: Auf der Fleet-Ebene liegen VCF Operations (inklusive Fleet Management), VCF Automation, Identity Broker, Log Management und License Server – in VCF 9.1 konsolidiert als VCF Management Services auf der ersten Instanz der Fleet. Auf der Instanz-Ebene laufen vCenter, NSX Manager und der SDDC Manager (als Backend-Dienst).",
          ],
          bullets: [
            "Private Cloud: Das Gesamtsystem, bestehend aus einer oder mehreren Fleets.",
            "Fleets: Übergeordnete logische Verwaltungsebene mit gemeinsam genutzten VCF-Operations- und VCF-Automation-Instanzen.",
            "Instances: Jede Instanz umfasst genau eine Management Domain sowie optionale Workload Domains.",
            "Management Domain (Neuerung in VCF 9): Dedizierte Domain für System- und Infrastrukturkomponenten. In Umgebungen ohne vSAN werden nun auch Fibre Channel (FC) und NFS offiziell als primäre Datastores für die Management Domain unterstützt.",
            "Workload Domains (Paradigmenwechsel in VCF 9): Isolierte Einheiten für Geschäftsanwendungen und Mandanten mit eigenem vCenter. Erstellung und Erweiterung erfolgen nicht mehr über die UI des SDDC Managers, sondern zentral über VCF Operations. Der SDDC Manager bleibt essenzieller Backend-Dienst für Lifecycle- und Workflow-Prozesse, seine eigene Benutzeroberfläche ist jedoch veraltet (deprecated).",
          ],
        },
        {
          heading:
            "4.1 Enterprise Cloud Consumption, Multi-Tenancy & NSX Networking",
          paragraphs: [
            "VCF unterstützt modernste Nutzungsmodelle für klassische VMs, Container über den vSphere Kubernetes Service (VKS), nativ auf dem Supervisor laufende Kubernetes-Pods sowie KI- und Daten-Workloads. Ergänzend stellt der S3-kompatible vSAN Object Store – betrieben auf einem vSphere Supervisor mit vSAN ESA – objektbasierten Speicher per Self-Service bereit. Konfiguration und Bereitstellung in VCF Automation erfolgen wahlweise per grafischer Oberfläche oder vollständig deklarativ mittels YAML.",
          ],
          bullets: [
            "VM Apps (VCF Automation): Das klassische IaaS-Modell für VM-Bereitstellungen via Cloud Zones und traditionelle Blueprints.",
            "All Apps (VCF Automation): Das moderne Cloud-Modell für VMs, Container (VKS) und Pods, vereint über die Supervisor-API und Kubernetes-Namespaces.",
            "Mixed Tenancy (ab VCF 9.1): Die evolutive Brücke, mit der klassische VM-Anwendungen und Kubernetes-Workloads innerhalb desselben Tenants dieselbe vCenter- und NSX-Infrastruktur teilen, um Infrastruktur-Silos abzubauen.",
            "Centralized Transit Gateway (CTGW): Nutzt NSX Edge-Cluster/VMs und ein Tier-0 Gateway zur physischen Außenanbindung und stellt zentrale stateful Dienste wie NAT, DHCP, Load Balancing und Gateway-Firewalls bereit.",
            "Distributed Transit Gateway (DTGW): Benötigt keine Edge-VMs oder Tier-0 Gateways, sondern läuft verteilt direkt auf jedem ESX-Host bei gemeinsamem VLAN. Unter NSX 9.1.1 unterstützt das DTGW auch VLAN-backed VPCs ohne TEP-Overlay – ohne Anpassungen der MTU im physischen Netzwerk. Architektonischer Trade-off: VLAN-backed VPCs unter dem DTGW unterstützen weder private Subnetze noch SNAT.",
          ],
        },
        {
          heading: "4.2 Fortgeschrittene Platform-Security & Governance in VCF",
          paragraphs: [
            "VCF integriert Sicherheits-, Identitäts- und Compliance-Mechanismen tief in alle Schichten des Stacks – von der zentralen Authentifizierung über automatisierte Drift-Remediierung bis zur hardwarebasierten Speicherverschlüsselung im laufenden Betrieb.",
          ],
          bullets: [
            "VCF Identity Broker: Zentrales Single Sign-On (SSO) mit IdP-Föderation (Symantec IDSP, Okta, AD FS, Entra ID, Ping, generische OIDC-/SAML-2.0-Provider) sowie Active Directory/LDAP und OpenLDAP. Benutzerprovisionierung via Just-In-Time (JIT), SCIM 2.0 (Push) oder Hybridmodell (OIDC/SAML für Authentifizierung kombiniert mit AD/LDAP für Benutzer- und Gruppenprovisionierung).",
            "Security Posture Management & Governance (VMware Salt): Salt RaaS auf Fleet-Ebene, Salt Master auf Instanz-Ebene innerhalb der VCF Management Services und Salt Minions auf Endpunkten ermöglichen automatisierte Compliance-Assessments, Drift-Erkennung und Remediation. Benchmarks wie PCI-DSS, VCF Security Configuration Guide, CIS oder DISA-STIG werden asynchron als signierte Management Packs bereitgestellt. Sicherheitsrelevanter Hinweis zu Rule Variables: Trotz Schema-Validierung können manuelle Parameter wie DNS-/NTP-IP-Adressen oder Dateipfade nicht automatisch auf logische Korrektheit geprüft werden; fehlerhafte Werte können zur Laufzeit Fehler in Control-Modulen auslösen.",
            "User-Level Monitor (ULM): Löst in VCF 9.1 den klassischen VMM im ESX-Kernel als Standard-Monitor ab. Der ULM läuft im isolierten User-Modus mit eigenem Adressraum, reduziert privilegierten Kernel-Code drastisch und schützt vor Zugriffen auf Host-Geheimnisse oder andere VMs.",
            "Host Live Patching: Auf ESX-Hosts mit aktiviertem TPM ermöglicht VCF 9.1 das Einspielen eines Großteils der Host-Patches im laufenden Betrieb, ohne VMs per vMotion zu evakuieren.",
            "Confidential Computing (AMD SEV-SNP & Intel TDX): Schützt Daten im Arbeitsspeicher (Data in Use) vor Hypervisor und Host-Administratoren. Betriebliche Einschränkungen: Confidential VMs unterstützen kein vMotion, keine Speicher-Snapshots, kein Memory Tiering, kein Suspend/Resume, kein Fault Tolerance, kein Hot-Add von CPU/RAM sowie keine VMware Tools in Intel-TDX-Gästen. Festplattenverschlüsselung (z. B. vSAN Data-at-Rest Encryption) muss weiterhin separat aktiviert werden.",
          ],
        },
        {
          heading:
            "5. Technischer Direktvergleich: vSphere Express vs. VVF vs. VCF",
          paragraphs: [
            "Die folgende Gegenüberstellung fasst die enthaltenen Kernkomponenten, Speicher- und Netzwerkfähigkeiten, Automatisierungs- sowie Betriebsmodelle aller drei VMware-Plattformstufen direkt zusammen.",
          ],
          table: {
            headers: [
              "Kriterium / Fokus",
              "vSphere Express",
              "VMware vSphere Foundation (VVF)",
              "VMware Cloud Foundation (VCF)",
            ],
            rows: [
              [
                "Enthaltene Hauptkomponenten",
                "ESX, vCenter, VCF Operations, License Server.",
                "ESX, vCenter, VCF Operations, License Server, VCF Management Services (ab 9.1.x).",
                "ESX, vCenter, vSAN ESA, NSX, VCF Operations, VCF Automation, Identity Broker, Log Management, SDDC Manager.",
              ],
              [
                "Speicher- & Netzwerkfunktionen",
                "Standard vSphere Storage & Networking (vDS); fokussierter Plattform-Scope.",
                "Erweiterte Storage- & Compute-Kontrolle; NVMe Memory Tiering (ohne Reboot via esxcli memtier); vSAN-Unterstützung.",
                "vSAN ESA, S3 Object Store, Management Domain auch auf FC/NFS; NSX SDN (CTGW, DTGW, NSX VPCs, Geneve Overlay, VLAN-backed VPCs).",
              ],
              [
                "Automatisierung & Multi-Tenancy",
                "Zentrale Verwaltung über vCenter und VCF Operations; keine native Cloud-Automatisierung.",
                "Standardisierte Operations, vSphere Configuration Profiles; erweiterte Lifecycle-Steuerung.",
                "VCF Automation mit Self-Service (UI/YAML); VM Apps, All Apps & Mixed Tenancy; VKS Kubernetes-Integration.",
              ],
              [
                "Ziel-Infrastrukturgröße & Betriebsmodell",
                "Kleine Umgebungen/Standorte; fokussierte Einstiegs-Virtualisierung mit strukturiertem Upgrade-Pfad.",
                "Wachsende Enterprise-Datacenter; erweiterte Virtualisierung, Performance-Tuning & Lifecycle-Standardisierung.",
                "Vollständiges Private-Cloud-Betriebsmodell; Multi-Fleet/Multi-Instance; Workload Domain Ops via VCF Operations; maximale Security & Governance.",
              ],
            ],
          },
        },
        {
          heading: "6. Fazit & Entscheidungshilfe für IT-Entscheider",
          paragraphs: [
            "Die Auswahl des optimalen VMware-Betriebsmodells richtet sich nach dem IT-Reifegrad, den strategischen Automatisierungszielen und dem benötigten Funktionsumfang der Organisation. Dank des konsistenten Architekturdesigns lässt sich der Betrieb schrittweise von einfachen Strukturen zu einer vollständigen Private Cloud ausbauen.",
          ],
          bullets: [
            "Wählen Sie vSphere Express, wenn Sie eine fokussierte Einstiegslösung für kleinere Umgebungen oder isolierte Standorte suchen, bei der der reine Betrieb klassischer VMs, einfache zentrale Verwaltung, klare Lizenzierung und eine definierte Installationssequenz mit sauberem Upgrade-Pfad im Vordergrund stehen.",
            "Wählen Sie VMware vSphere Foundation (VVF), wenn Sie eine erweiterte Enterprise-Virtualisierung für wachsende Rechenzentren mit tiefer Operations-Transparenz, Performance-Optimierung, Lifecycle-Standardisierung, NVMe Memory Tiering ohne Reboots sowie vSphere Configuration Profiles gegen Configuration Drift benötigen.",
            "Wählen Sie VMware Cloud Foundation (VCF), wenn Sie ein vollständiges Private-Cloud-Betriebsmodell (Multi-Fleet/Multi-Instance) mit Compute, vSAN ESA, NSX Networking und Self-Service für VMs, Container (VKS) und S3-Object-Storage über Mixed Tenancy anstreben – inklusive maximaler Platform-Security mit Identity Broker, automatisierter Salt-Compliance, User-Level Monitor (ULM), Host Live Patching und Confidential Computing (AMD SEV-SNP / Intel TDX).",
          ],
        },
      ],
      ctaLabel: "Das passende VMware-Betriebsmodell mit uns planen",
    },
    en: {
      title:
        "vSphere Express vs. VVF vs. VCF: The Ultimate Comparison of VMware Operating Models",
      category: "VMware & Architecture",
      summary:
        "Technical architecture and operations comparison of VMware's three core platform tiers: vSphere Express as a focused entry foundation, VMware vSphere Foundation (VVF 9.1) for advanced enterprise virtualization with rebootless NVMe Memory Tiering, and VMware Cloud Foundation (VCF 9.1) as a full private cloud platform with NSX VPCs, Mixed Tenancy, ULM, and Confidential Computing.",
      highlights: [
        "vSphere Express: Lean 4-component foundation (ESX, vCenter, VCF Operations, License Server) with a strict installation sequence and non-disruptive upgrade path",
        "VMware vSphere Foundation (VVF 9.1): Advanced enterprise virtualization featuring rebootless NVMe Memory Tiering (esxcli memtier, up to 1:4 ratio) and vSphere Configuration Profiles",
        "VMware Cloud Foundation (VCF 9.1): Full private cloud hierarchy (Fleets, Instances, Domains) with FC/NFS support for Management Domains, Workload Domain operations via VCF Operations, Mixed Tenancy, and DTGW VLAN-backed VPCs",
        "Deeply integrated Security & Governance: VCF Identity Broker (JIT, SCIM 2.0, Hybrid), VMware Salt compliance, User-Level Monitor (ULM), Host Live Patching, and Confidential Computing (AMD SEV-SNP / Intel TDX)",
      ],
      sections: [
        {
          heading:
            "1. Introduction: The Evolution of VMware Infrastructure Options",
          paragraphs: [
            "Modern data center requirements continue to evolve rapidly. Enterprise IT organizations must transition from traditional server virtualization to highly flexible cloud operating models. VMware addresses these varying maturity levels and operational goals through three core platform options: vSphere Express, VMware vSphere Foundation (VVF), and VMware Cloud Foundation (VCF).",
            "While all three operating models share the same proven hypervisor foundation and run virtualized workloads reliably, they differ substantially in operational scope, architectural depth, stack integration, and target deployment scenarios. vSphere Express serves as a focused entry point, VMware vSphere Foundation (VVF) expands into advanced enterprise virtualization and lifecycle capabilities, and VMware Cloud Foundation (VCF) delivers the complete private cloud platform unifying compute, storage, software-defined networking, automated self-service, and deeply integrated platform security.",
            "Understanding these distinctions enables IT architects to evolve their infrastructure smoothly without operational disruption as business demands grow.",
          ],
        },
        {
          heading: "2. vSphere Express: The Focused Entry-Level Foundation",
          paragraphs: [
            "vSphere Express provides a streamlined foundation for environments centered on focused virtualization with a compact platform scope. Its architecture relies on four tightly aligned core components installed in a strictly defined sequence.",
            "Target audience and use cases: vSphere Express targets organizations looking for simplified central management and licensing with minimal operational overhead. It fits smaller sites, branch offices, or specialized workload clusters that do not require complex software-defined networking or cloud automation — while preserving a clean architectural baseline with a clear, non-disruptive upgrade path to higher VMware operating models.",
          ],
          bullets: [
            "ESX: The hypervisor delivering and isolating foundational compute resources.",
            "vCenter: The central management plane governing the virtualized infrastructure.",
            "VCF Operations: Operational monitoring and diagnostics for visibility into system health and performance.",
            "License Server: Centralized management and assignment of platform licenses.",
          ],
          code: {
            label: "Strict Deployment Sequence for vSphere Express",
            content:
              "1. Install ESX hosts (compute foundation)\n2. Deploy vCenter Server (centralized management)\n3. Connect VCF Operations (monitoring & diagnostics)\n4. Deploy License Server (license assignment & platform validation)",
          },
        },
        {
          heading:
            "3. VMware vSphere Foundation (VVF): Advanced Enterprise Virtualization",
          paragraphs: [
            "VMware vSphere Foundation (VVF) elevates core virtualization to an advanced enterprise platform, delivering strong compute performance, advanced storage management, deeper operational visibility, automated performance tuning, and system governance.",
            "When upgrading to version 9.1.x, VVF deployment includes rolling out VCF Management Services and the License Server, providing a seamless modernization path for existing vSphere 8, vSAN, and Aria Operations 8 environments.",
            "Operational advantage over vSphere Express: Moving to VVF is the natural step for growing enterprise environments whose requirements go beyond basic VM management. IT teams gain deeper control over compute and storage, streamlined stack lifecycle management, and profile-based governance without manual configuration drift — supporting demanding workloads with high availability, density, and performance targets.",
          ],
          bullets: [
            "NVMe Memory Tiering (VVF 9.1): Alongside DRAM (Tier 0), VVF adds fast NVMe devices as Tier 1 for cold memory pages. In VVF 9.1, configuration via the new esxcli memtier namespace or vSphere Configuration Profiles happens live without host reboots or dedicated RAID controllers. The configurable DRAM-to-NVMe ratio (default 1:1, scalable up to 1:4) significantly expands effective memory capacity while keeping vMotion, DRS, and HA fully operational.",
            "vSphere Configuration Profiles: Cluster-level enforcement of standardized host configurations that automatically detects and remediates configuration drift.",
          ],
        },
        {
          heading:
            "4. VMware Cloud Foundation (VCF): Architecture and Stack Integration",
          paragraphs: [
            "VMware Cloud Foundation (VCF) is not a loose bundle of standalone products, but a fully integrated private cloud platform. It unifies every pillar of modern infrastructure into one standardized operating model: Compute (ESX), Storage (vSAN ESA, S3 Object Store), Software-Defined Networking (NSX), Operations (VCF Operations), Automation (VCF Automation), and platform-wide security.",
            "VCF strictly separates Fleet-level and Instance-level components: the Fleet tier hosts VCF Operations (including Fleet Management), VCF Automation, Identity Broker, Log Management, and License Server — consolidated in VCF 9.1 as VCF Management Services on the first instance of the fleet. The Instance tier runs vCenter, NSX Manager, and SDDC Manager (as a backend service).",
          ],
          bullets: [
            "Private Cloud: The overarching system comprising one or more Fleets.",
            "Fleets: A logical top-level management boundary sharing VCF Operations and VCF Automation instances.",
            "Instances: Each instance contains exactly one Management Domain plus optional Workload Domains.",
            "Management Domain (New in VCF 9): Dedicated domain hosting system and infrastructure components. For deployments without vSAN, Fibre Channel (FC) and NFS are now officially supported as primary datastores for the Management Domain.",
            "Workload Domains (Operational shift in VCF 9): Isolated units for business workloads and tenants with dedicated vCenter instances. Creating and expanding Workload Domains is now performed centrally through VCF Operations rather than the SDDC Manager UI. SDDC Manager remains an essential backend service for lifecycle and workflow execution, while its standalone UI is deprecated.",
          ],
        },
        {
          heading:
            "4.1 Enterprise Cloud Consumption, Multi-Tenancy & NSX Networking",
          paragraphs: [
            "VCF supports modern consumption models across traditional VMs, containers via vSphere Kubernetes Service (VKS), native Kubernetes pods on the Supervisor, and AI/data workloads. In addition, the S3-compatible vSAN Object Store — running on a vSphere Supervisor with vSAN ESA — delivers self-service object storage. Resources in VCF Automation can be provisioned via the web UI or fully declaratively using YAML.",
          ],
          bullets: [
            "VM Apps (VCF Automation): Classic IaaS model for VM provisioning via Cloud Zones and traditional blueprints.",
            "All Apps (VCF Automation): Modern cloud model for VMs, containers (VKS), and pods unified through the Supervisor API and Kubernetes namespaces.",
            "Mixed Tenancy (VCF 9.1+): Evolutionary bridge allowing classic VM applications and Kubernetes workloads within the same tenant to share the same vCenter and NSX infrastructure, eliminating silos.",
            "Centralized Transit Gateway (CTGW): Uses NSX Edge clusters/VMs and a Tier-0 gateway for external physical connectivity, delivering centralized stateful services including NAT, DHCP, load balancing, and gateway firewalls.",
            "Distributed Transit Gateway (DTGW): Requires no Edge VMs or Tier-0 gateways, running distributed directly on each ESX host across a shared VLAN. In NSX 9.1.1, DTGW also supports VLAN-backed VPCs without TEP overlays — requiring no MTU adjustments in the physical network. Architectural trade-off: VLAN-backed VPCs under DTGW do not support private subnets or SNAT.",
          ],
        },
        {
          heading: "4.2 Advanced Platform Security & Governance in VCF",
          paragraphs: [
            "VCF embeds identity, compliance, and runtime isolation capabilities across every layer of the stack — from federated single sign-on and automated drift remediation to hardware-backed memory encryption.",
          ],
          bullets: [
            "VCF Identity Broker: Centralized Single Sign-On (SSO) supporting IdP federation (Symantec IDSP, Okta, AD FS, Entra ID, Ping, or generic OIDC/SAML 2.0 providers) as well as Active Directory/LDAP and OpenLDAP. User provisioning supports Just-In-Time (JIT), SCIM 2.0 (push), and the Hybrid model (OIDC/SAML authentication paired with AD/LDAP user and group provisioning).",
            "Security Posture Management & Governance (VMware Salt): Salt RaaS at the fleet level, Salt Master at the instance level inside VCF Management Services, and Salt Minions on endpoints deliver automated compliance assessments, drift detection, and remediation. Benchmarks such as PCI-DSS, VCF Security Configuration Guide, CIS, and DISA-STIG are delivered asynchronously as signed Management Packs. Security note on Rule Variables: while validated against a schema, environment-specific values such as manual IP addresses (DNS, NTP) or file paths cannot be verified automatically for logical accuracy; invalid entries can trigger runtime errors in control modules.",
            "User-Level Monitor (ULM): Replaces the classic kernel-mode VMM as the default monitor in VCF 9.1. Running in isolated user mode with its own address space, ULM drastically reduces privileged kernel code and shields memory from host secrets or neighboring VMs.",
            "Host Live Patching: On ESX hosts with TPM enabled, VCF 9.1 applies most host patches live without requiring vMotion workload evacuation.",
            "Confidential Computing (AMD SEV-SNP & Intel TDX): Protects data in use in RAM from the hypervisor and host administrators. Operational limitations: Confidential VMs do not support vMotion, memory snapshots, Memory Tiering, Suspend/Resume, Fault Tolerance, CPU/RAM Hot-Add, or VMware Tools inside Intel TDX guests. Disk encryption (such as vSAN Data-at-Rest Encryption) must still be configured separately.",
          ],
        },
        {
          heading:
            "5. Technical Direct Comparison: vSphere Express vs. VVF vs. VCF",
          paragraphs: [
            "The comparison table below summarizes included core components, storage and networking capabilities, automation and multi-tenancy, and target operating models across all three VMware tiers.",
          ],
          table: {
            headers: [
              "Criterion / Focus",
              "vSphere Express",
              "VMware vSphere Foundation (VVF)",
              "VMware Cloud Foundation (VCF)",
            ],
            rows: [
              [
                "Included Core Components",
                "ESX, vCenter, VCF Operations, License Server.",
                "ESX, vCenter, VCF Operations, License Server, VCF Management Services (from 9.1.x).",
                "ESX, vCenter, vSAN ESA, NSX, VCF Operations, VCF Automation, Identity Broker, Log Management, SDDC Manager.",
              ],
              [
                "Storage & Networking",
                "Standard vSphere Storage & Networking (vDS); focused platform scope.",
                "Advanced storage & compute control; rebootless NVMe Memory Tiering (via esxcli memtier); vSAN support.",
                "vSAN ESA, S3 Object Store, Management Domain also on FC/NFS; NSX SDN (CTGW, DTGW, NSX VPCs, Geneve Overlay, VLAN-backed VPCs).",
              ],
              [
                "Automation & Multi-Tenancy",
                "Centralized management via vCenter and VCF Operations; no native cloud automation.",
                "Standardized operations, vSphere Configuration Profiles; advanced lifecycle control.",
                "VCF Automation with self-service (UI/YAML); VM Apps, All Apps & Mixed Tenancy; VKS Kubernetes integration.",
              ],
              [
                "Target Size & Operating Model",
                "Small environments/sites; focused entry-level virtualization with a structured upgrade path.",
                "Growing enterprise data centers; advanced virtualization, performance tuning & lifecycle standardization.",
                "Complete private cloud operating model; Multi-Fleet/Multi-Instance; Workload Domain ops via VCF Operations; maximum security & governance.",
              ],
            ],
          },
        },
        {
          heading: "6. Conclusion & Decision Guide for IT Leaders",
          paragraphs: [
            "Selecting the right VMware operating model depends on IT maturity, strategic automation goals, and required capabilities. Thanks to a consistent architectural design, organizations can evolve step by step from lean virtualization to a full private cloud.",
          ],
          bullets: [
            "Choose vSphere Express if you need a focused entry-level platform for smaller environments or isolated sites centered on traditional VMs, simple central management, clear licensing, and a defined installation sequence with a clean future upgrade path.",
            "Choose VMware vSphere Foundation (VVF) if you require advanced enterprise virtualization for growing data centers with deeper operational insight, performance optimization, standardized lifecycle management, rebootless NVMe Memory Tiering, and vSphere Configuration Profiles to eliminate configuration drift.",
            "Choose VMware Cloud Foundation (VCF) if you are targeting a complete private cloud operating model (Multi-Fleet/Multi-Instance) unifying compute, vSAN ESA, NSX networking, and self-service for VMs, containers (VKS), and S3 object storage via Mixed Tenancy — backed by enterprise platform security including Identity Broker, automated Salt compliance, User-Level Monitor (ULM), Host Live Patching, and Confidential Computing (AMD SEV-SNP / Intel TDX).",
          ],
        },
      ],
      ctaLabel: "Plan the right VMware operating model with us",
    },
  },
  {
    slug: "vcf-9-1-1-llm-ki-workloads-vsphere-client",
    date: "2026-12-17",
    tags: [
      "VCF 9.1.1",
      "Private AI",
      "LLM",
      "vSphere Client",
      "Confidential Computing",
      "NSX VPC",
    ],
    ctaHref: "/#contact",
    ctaExternal: false,
    de: {
      title:
        "Bereitstellung von LLM- und KI-Workloads über den vSphere Client in VMware Cloud Foundation 9.1.1",
      category: "VMware & Private AI",
      summary:
        "Architektur- und Praxisleitfaden für Private AI auf VMware Cloud Foundation (VCF) 9.1.1: Wie VMs, VKS-Container und KubeVMs per Mixed Tenancy konsolidiert betrieben werden, wie nativer S3-Objektspeicher auf vSAN ESA bereitgestellt wird und wie ULM, Confidential Computing, TEP-less NSX VPCs sowie die Salt for VCF Components API den gesamten Stack absichern.",
      highlights: [
        "Konsolidierte Private-AI-Plattform: VMs, VKS-Container und KubeVMs laufen ohne Infrastruktur-Silos per Mixed Tenancy auf derselben vCenter- und NSX-Basis",
        "Nativer S3-Objektspeicher auf vSAN ESA: Self-Service-Buckets für LLMs und RAG-Pipelines (inkl. hartkodierter VM-Klasse best effort extra small als Prerequisite)",
        "Mehrstufige Sicherheitsarchitektur: User-Level Monitor (ULM), AMD SEV-SNP / Intel TDX sowie korrekt kombinierte vTPM- und Storage-Verschlüsselung",
        "Latenzarme Netze & Day-2-Compliance: TEP-less Distributed VLAN VPCs in VCF 9.1.1, VMware Salt for VCF Components API und über 250 standardisierte Logdateien",
      ],
      sections: [
        {
          heading: "1. Einleitung: Die Evolution von Private AI in VCF 9.1.1",
          paragraphs: [
            "Die effiziente und sichere Bereitstellung moderner, datenintensiver Künstlicher Intelligenz (KI) und Large Language Models (LLMs) stellt IT-Organisationen vor eine fundamentale Architekturaufgabe. Mit VMware Cloud Foundation (VCF) 9.1.1 vollzieht sich der Wandel von getrennten Spezialinfrastrukturen hin zu einer voll konsolidierten Private-Cloud-Plattform für „Private AI“.",
            "Statt KI-Workloads in isolierten Hardware-Silos zu betreiben, ermöglicht VCF 9.1.1 das nahtlose Nebeneinander von klassischen virtuellen Maschinen (VMs), modernen Container-Workloads über den vSphere Kubernetes Service (VKS) sowie KubeVMs. Diese tiefgreifende Integration auf Supervisor-Ebene vereinfacht die Skalierung von Trainings- und Inferenz-Pipelines erheblich und bietet gegenüber typischen Cloud- oder Silo-Lösungen entscheidende Vorteile bei Daten-Governance, Mandantenfähigkeit und End-to-End-Sicherheit für vertrauliche KI-Modelle.",
            "Key Takeaway: VMware Cloud Foundation 9.1.1 transformiert die Private Cloud in eine konsolidierte Plattform, auf der VMs, VKS-Container und KubeVMs für KI- und LLM-Workloads ohne Infrastruktur-Silos mit höchsten Sicherheits- und Governance-Standards betrieben werden können.",
          ],
        },
        {
          heading: "2. Infrastruktur-Grundlagen & Betriebsmodelle im vSphere Client",
          paragraphs: [
            "In VCF Automation und dem vSphere Client stehen Organisationen unterschiedliche Betriebs- und Bereitstellungsmodelle zur Verfügung. Während das traditionelle VM-Apps-Modell stark auf klassisches IaaS ausgerichtet ist, eröffnet das moderne All-Apps-Modell den API-getriebenen Zugriff auf Kubernetes-native Ressourcen.",
            "Das Mixed-Tenancy-Konzept ab VCF 9.1 fungiert als evolutionäre Architektur-Brücke: Beide Betriebstypen (VM Apps und All Apps) nutzen dieselbe zugrundeliegende vCenter- und NSX-Infrastruktur gemeinsam, ohne dass physische oder logische Infrastruktur-Silos entstehen. Unternehmen können mit bestehenden VM-basierten KI-Diensten starten und schrittweise containerisierte LLM-Frameworks oder KubeVMs im selben Tenant unter einheitlicher Governance adaptieren.",
          ],
          table: {
            headers: [
              "Eigenschaft",
              "VM Apps Modell",
              "All Apps Modell (VCF 9.1+)",
            ],
            rows: [
              [
                "Fokus & Ausrichtung",
                "Klassische IaaS-Welt (Erbe von Aria Automation), zentriert auf traditionelle VM-Bereitstellungen.",
                "Moderne Cloud-Welt für die flexible, einheitliche Bereitstellung von VMs, Containern (VKS) und Pods.",
              ],
              [
                "Bereitstellungsmethodik",
                "Nutzung von Cloud Zones und traditionellen Infrastructure-Blueprints.",
                "API-getriebene Bereitstellung direkt über die vSphere Supervisor-API (deklarativ via YAML oder UI).",
              ],
              [
                "Kubernetes-Integration",
                "Keine native Integration von Kubernetes oder vSphere Kubernetes Service (VKS).",
                "Vollständige Integration; Ressourcenaufteilung und Quota-Management erfolgen über Kubernetes-Namespaces.",
              ],
            ],
          },
        },
        {
          heading:
            "3. Speicher- und Datenbereitstellung: S3-kompatibler Objektspeicher für LLM-Modelle",
          paragraphs: [
            "LLM-Workloads, RAG-Architekturen (Retrieval-Augmented Generation) und KI-Pipeline-Prozesse benötigen performanten, hochverfügbaren Zugriff auf unstrukturierte Daten, Vektordatenbanken und Modell-Checkpoints via S3-API. In VCF 9.1.1 wird der S3-kompatible Objektspeicher als nativer Dienst direkt auf dem vSphere Supervisor bereitgestellt und durch die vSAN Express Storage Architecture (ESA) abgesichert.",
            "Durch die tiefe Integration in VCF Automation bleiben Multi-Tenancy-Grenzen und rollenbasierte Zugriffskontrollen (RBAC) gewahrt, während Daten im Ruhezustand auf Speicherebene durch native vSAN Encryption geschützt sind.",
          ],
          bullets: [
            "1. Aktivierung des Object Store Service in VCF Automation: Anmeldung im VCF Automation Provider Management Portal (Organisation system), Navigation zu Service Management, Auswahl des vSAN Object Store Service und Instanziierung für die gewünschten Ziel-Regionen.",
            "2. System-Namespaces & Hardware-Prerequisites: Der Dienst erstellt automatisch die erforderlichen System-Namespaces auf dem vSphere Supervisor und greift auf das bei der Aktivierung definierte Global Storage Profile zurück. Wichtiger Betriebshinweis: Für interne Steuerungsinstanzen ist die VM-Klasse best effort extra small fest hartkodiert (hardcoded) – sie muss in den zugewiesenen Regionen und Kube-on-Demand (KOD)-Bereichen exakt verfügbar sein, da die Instanziierung sonst fehlschlägt.",
            "3. Verwaltung von Credentials und Target Locations: Nach der Bereitstellung generiert das System S3-Zugriffsdaten (Access Key und Secret Key). Im vSphere Kubernetes Service (VKS) Cluster Management werden diese Credentials hinterlegt und eine Target Location für den S3-Endpunkt angelegt.",
            "4. Self-Service-Zugriff für Workload-Konsumenten: Entwickler und Data Scientists fordern S3-Buckets per UI oder deklarativ über YAML-Manifeste an. KubeVMs, VKS-Cluster, vSphere Pods und externe KI-Trainings-Tools greifen direkt auf die Buckets zu.",
          ],
        },
        {
          heading:
            "4. Sicherheitsarchitektur: Hypervisor-Isolation mit dem User-Level Monitor (ULM)",
          paragraphs: [
            "Der Schutz geistigen Eigentums (Gewichtungen und Parameter von LLMs) sowie vertraulicher Trainings- und Prompt-Daten während der Verarbeitung (Data in Use) ist für Private AI im Unternehmen essenziell. Ab VCF 9.1 führt ESX mit dem User-Level Monitor (ULM) einen fundamentalen Paradigmenwechsel in der Laufzeit-Isolation virtueller Maschinen ein: Statt im privilegierten Kernel-Kontext läuft der Monitor als isolierter User-Mode-Prozess.",
          ],
          table: {
            headers: [
              "Eigenschaft",
              "Klassischer VMM",
              "User-Level Monitor (ULM)",
            ],
            rows: [
              [
                "Ausführungskontext",
                "Privilegiert direkt im VMkernel-Kontext des ESX-Hosts.",
                "Als unprivilegierter User-Mode-Prozess mit minimalen Systemrechten.",
              ],
              [
                "Speichersichtbarkeit",
                "Grundsätzlich Zugriff auf den gesamten Kernel-Kontext des Hosts.",
                "Sieht strikt nur den eigenen Adressraum; kein Zugriff auf Host-Geheimnisse oder Speicher anderer VMs.",
              ],
              [
                "Folgen von Sicherheitslücken",
                "Eine Lücke im VMM betrifft im schlimmsten Fall den gesamten Host und alle darauf laufenden VMs.",
                "Schadwirkung einer Sicherheitslücke ist streng auf den Adressraum der einzelnen betroffenen VM begrenzt.",
              ],
              [
                "Plattform-Status",
                "Standard-Architektur bis ESX 9.0.",
                "Ab VCF 9.1 der Standard-Monitor für alle neu erzeugten virtuellen Maschinen.",
              ],
            ],
          },
        },
        {
          heading:
            "4.1 Hardware-basiertes Confidential Computing & Verschlüsselungsebenen",
          paragraphs: [
            "Um Speicherinhalte vertraulicher KI-Workloads selbst vor kompromittierten Management-Komponenten oder unbefugten Host-Administratoren zu schützen, kombiniert VCF 9.1/9.1.1 hardwarebasierte Trusted Execution Environments (TEEs) mit sauber abgestimmten Verschlüsselungsebenen.",
          ],
          bullets: [
            "AMD SEV-SNP (Secure Encrypted Virtualization with Secure Nested Paging): Unterstützt auf AMD-EPYC-Prozessoren ab der Milan-Generation. Verschlüsselt den VM-Hauptspeicher hardwareseitig und schützt die Speicherintegrität vor Hypervisor-Attacken wie Replaying oder Remapping.",
            "Intel TDX (Trust Domain Extensions): Unterstützt ab Intel Xeon Prozessoren der 5. Generation (und neuer). Isoliert vertrauliche VMs in hardwarebasierten Trust Domains (TD) und schirmt CPU-Zustände sowie Speicherinhalte kryptografisch gegen den Host ab.",
            "vTPM (Virtual Trusted Platform Module) – architektonische Nuance: Stellt eine virtuelle Vertrauensanker-Schnittstelle für OS-Funktionen wie BitLocker oder Secure Boot bereit, verschlüsselt jedoch keine virtuellen Disks (VMDKs), sondern nur die VM-Home-Dateien (z. B. NVRAM und Swap) – auch wenn vCenter die VM als „verschlüsselt“ anzeigt. Zum Schutz der KI-Modell-Festplattendaten muss vTPM zwingend mit vSAN Data-at-Rest Encryption, vSphere VM Encryption oder Guest-Level-Verschlüsselung (BitLocker/LUKS) kombiniert werden.",
            "Virtualization-Based Security (VBS) & vSAN Data-at-Rest Encryption: VBS nutzt Hypervisor-Isolation zum Schutz kritischer Guest-OS-Komponenten; vSAN Data-at-Rest Encryption verschlüsselt alle Blöcke transparent auf Storage-Ebene ohne Einbußen bei Komprimierung oder Deduplizierung.",
          ],
        },
        {
          heading:
            "5. Netzwerkanbindung & Mandantenfähigkeit (NSX & Virtual Private Clouds)",
          paragraphs: [
            "Über NSX Virtual Private Clouds (VPC) bauen Organisationen isolierte Projekt- und Tenant-Umgebungen mit eigenen Subnetzen, VPC-Gateways, erweiterten NAT-Funktionen sowie integrierten Security- und Load-Balancing-Diensten auf. Im vCenter stehen dafür zwei primäre Konnektivitätsmodelle zur Wahl.",
          ],
          bullets: [
            "Centralized Network Connectivity: Datenverkehr läuft über das Centralized Transit Gateway (CTGW) und zentrale NSX Edge-Cluster; Anbindung an physische Netze erfolgt über Tier-0-Gateways und BGP-Routing. Ideal für Mandantennetze mit erweiterten Edge-Sicherheitsdiensten (Stateful Firewalls, IDS), komplexem NAT oder zentralen Load-Balancern für öffentlich erreichbare LLM-API-Endpunkte.",
            "Distributed VLAN Network Connectivity (TEP-less ab VCF 9.1.1): Direkte Bereitstellung von Self-Service-Projektnetzen auf bestehenden vSphere Distributed Switch (VDS) Portgruppen. Ab VCF 9.1.1 vollständig ohne Overlay-Tunnel-Endpoints (TEPs) und ohne Geneve-Kapselungs-Overhead betreibbar – optimal für extrem latenzkritische LLM-Inferenz-Workloads und verteilte Trainings-Cluster in bestehenden physischen VLANs.",
            "Geneve-Overlay-Tunneling: Bei dynamischer L2-über-L3-Kapselung kommen Tunnel Endpoints (TEPs) auf den ESX-Hosts zum Einsatz. VM- und Pod-Pakete werden in einen Geneve-Header verpackt, über UDP-Port 6081 zum Ziel-TEP übertragen und dort entkapselt zugestellt.",
          ],
        },
        {
          heading:
            "6. Day-2 Operations: Automatisierung, Compliance und Log-Standardisierung",
          paragraphs: [
            "Im laufenden Betrieb von KI-Infrastrukturen sorgen programmatisches Konfigurationsmanagement, kontinuierliche Sicherheits-Benchmarks und vereinheitlichtes Logging für Revisionssicherheit und schnelle Ursachenanalyse.",
            "Bei der Salt-Architektur unterscheidet Broadcom drei Abstraktionsebenen: (1) Open-Source Salt als CLI-basiertes State-Management-Framework, (2) VMware Salt REST API (Salt RaaS) als kommerzielle Enterprise-Schnittstelle für Workload-Management, RBAC und Multi-Node-Orchestrierung sowie (3) die neue VMware Salt for VCF Components API in VCF 9.1.1. Letztere nutzt eine eingebettete Salt-Architektur (Embedded Deployment) direkt in den VCF-Komponenten, erkennt Konfigurations-Drift automatisiert und setzt den Soll-Zustand (Reconstitution) programmatisch ohne manuelle UI-Eingriffe durch.",
          ],
          bullets: [
            "Security Posture Management in VCF Operations: Kontinuierliche Prüfung gegen gehärtete Regelsätze wie PCI DSS v4.0.1, VCF 9 General Controls oder VCF 9.x Security Configuration Guides. Verankerung über Operations Policies an Gruppen oder Einzelobjekten (vCenter, ESX-Hosts, VMs) mit sofortiger Drift-Meldung.",
            "Log-Standardisierung über den gesamten Stack: Über 250 Logdateien aller Core-Komponenten (vCenter, ESX, NSX, vSAN, VCF Operations) wurden hinsichtlich Zeitstempeln, strukturierten Feldern und eindeutigen Komponenten-Identifier-Tags vereinheitlicht.",
            "SIEM-freundliche Audit-Kategorien: Alle audit-relevanten Log-Einträge sind strikt in die Kern-Audit-Gruppen Account, Auth und Security klassifiziert.",
          ],
          table: {
            headers: ["Ebene", "Werkzeug", "Gegenstand"],
            rows: [
              [
                "vCenter",
                "VCF Operations – Config Templates",
                "Sicherung und Abgleich von Appliance- und vCenter-Einstellungen.",
              ],
              [
                "Cluster / Host",
                "vSphere Configuration Profiles",
                "Einheitliche Host-Konfiguration im Cluster (inkl. Memory Tiering ab VCF 9.1).",
              ],
              [
                "VCF-Inventory",
                "SDDC Manager – Sync Inventory",
                "Automatisierter Abgleich der Inventardaten zwischen vCenter und SDDC Manager.",
              ],
              [
                "Compliance",
                "VCF Operations – Benchmarks",
                "Kontinuierliche Überwachung von Sicherheits- und Konfigurations-Drift.",
              ],
            ],
          },
        },
        {
          heading:
            "7. Fazit & Checkliste für die Praxis: LLM-Readiness in VCF 9.1.1",
          paragraphs: [
            "VMware Cloud Foundation 9.1.1 etabliert sich als konsolidierte Enterprise-Plattform für anspruchsvolle Private-AI- und LLM-Workloads. Sie vereint flexiblen App-Konsum (Supervisor-API, VKS, Mixed Tenancy), mehrstufige Isolation (ULM, AMD SEV-SNP, Intel TDX) und integrierten S3-Objektspeicher auf vSAN ESA.",
          ],
          bullets: [
            "Infrastruktur-Modell festlegen: Mixed Tenancy aktivieren, um klassische IaaS-VMs und Kubernetes-Namespaces (All Apps) parallel auf derselben Infrastruktur zu betreiben.",
            "S3 Object Store Prerequisites sichern: Vor Aktivierung des vSAN Object Store Service prüfen, dass die hartkodierte VM-Klasse best effort extra small in Ziel-Region und KOD-Bereich verfügbar ist.",
            "Confidential Computing aktivieren: Hardware-Unterstützung im BIOS/BMC freischalten (AMD EPYC ab Milan für SEV-SNP oder Intel Xeon ab 5. Generation für TDX).",
            "Speicher-Verschlüsselung aufbauen: vTPM für Guest-OS-Sicherheit aktivieren und zur Verschlüsselung der VMDK-Disks zwingend mit vSAN Data-at-Rest Encryption kombinieren.",
            "Hypervisor-Isolation nutzen: Sicherstellen, dass Workloads unter VCF 9.1+ laufen, um von der reduzierten Angriffsfläche des User-Level Monitors (ULM) zu profitieren.",
            "Netzwerk-Architektur wählen: NSX VPCs einrichten und für extrem latenzkritische Inferenz-Workloads Distributed VLAN Connectivity ohne TEPs (TEP-less in 9.1.1) evaluieren.",
            "Day-2 Operations konfigurieren: Security-Benchmarks in VCF Operations aktivieren und die VMware Salt for VCF Components API für automatisierte Drift-Remediierung einbinden.",
          ],
        },
      ],
      ctaLabel: "Private-AI- & VCF-9.1.1-Architektur mit uns planen",
    },
    en: {
      title:
        "Deploying LLM and AI Workloads via the vSphere Client in VMware Cloud Foundation 9.1.1",
      category: "VMware & Private AI",
      summary:
        "Architecture and hands-on guide for Private AI on VMware Cloud Foundation (VCF) 9.1.1: running VMs, VKS containers, and KubeVMs side by side via Mixed Tenancy, provisioning native S3 object storage on vSAN ESA, and securing LLM workloads with User-Level Monitor (ULM), Confidential Computing, TEP-less NSX VPCs, and the Salt for VCF Components API.",
      highlights: [
        "Consolidated Private AI platform: VMs, VKS containers, and KubeVMs share the same vCenter and NSX foundation via Mixed Tenancy without hardware silos",
        "Native S3 object storage on vSAN ESA: Self-service buckets for LLMs and RAG pipelines (respecting the hardcoded best effort extra small VM class prerequisite)",
        "Layered security architecture: User-Level Monitor (ULM), AMD SEV-SNP / Intel TDX, and proper pairing of vTPM with storage encryption",
        "Low-latency networking & Day-2 compliance: TEP-less Distributed VLAN VPCs in VCF 9.1.1, VMware Salt for VCF Components API, and 250+ standardized log files",
      ],
      sections: [
        {
          heading: "1. Introduction: The Evolution of Private AI in VCF 9.1.1",
          paragraphs: [
            "Delivering modern, data-intensive Artificial Intelligence (AI) and Large Language Models (LLMs) efficiently and securely is a foundational architecture challenge for enterprise IT. VMware Cloud Foundation (VCF) 9.1.1 shifts organizations from isolated specialist infrastructure to a consolidated private cloud platform for Private AI.",
            "Rather than running AI workloads in standalone hardware silos, VCF 9.1.1 runs traditional virtual machines (VMs), container workloads via vSphere Kubernetes Service (VKS), and KubeVMs side by side. Deep Supervisor-level integration simplifies scaling training and inference pipelines while strengthening data governance, multi-tenancy, and end-to-end security for proprietary AI models.",
            "Key Takeaway: VMware Cloud Foundation 9.1.1 turns the private cloud into a unified platform where VMs, VKS containers, and KubeVMs run AI and LLM workloads without infrastructure silos under strict security and governance controls.",
          ],
        },
        {
          heading:
            "2. Infrastructure Foundations & Operating Models in the vSphere Client",
          paragraphs: [
            "VCF Automation and the vSphere Client offer two distinct operating and consumption models: the classic IaaS-oriented VM Apps model and the API-driven, Kubernetes-native All Apps model.",
            "Introduced in VCF 9.1, Mixed Tenancy bridges both worlds so VM Apps and All Apps share the same underlying vCenter and NSX infrastructure without creating physical or logical silos. Organizations can start with existing VM-based AI services and gradually adopt containerized LLM frameworks or KubeVMs within the same tenant under unified governance.",
          ],
          table: {
            headers: [
              "Characteristic",
              "VM Apps Model",
              "All Apps Model (VCF 9.1+)",
            ],
            rows: [
              [
                "Focus & Positioning",
                "Classic IaaS model (Aria Automation heritage) centered on traditional VM deployments.",
                "Modern cloud model for unified provisioning of VMs, containers (VKS), and pods.",
              ],
              [
                "Provisioning Method",
                "Cloud Zones and traditional infrastructure blueprints.",
                "API-driven provisioning directly via the vSphere Supervisor API (declaratively via YAML or UI).",
              ],
              [
                "Kubernetes Integration",
                "No native Kubernetes or vSphere Kubernetes Service (VKS) integration.",
                "Full integration; resource partitioning and quota management operate through Kubernetes namespaces.",
              ],
            ],
          },
        },
        {
          heading:
            "3. Storage & Data Delivery: S3-Compatible Object Storage for LLM Models",
          paragraphs: [
            "LLM workloads, Retrieval-Augmented Generation (RAG) architectures, and AI data pipelines require fast, highly available S3 API access to unstructured datasets, vector stores, and model checkpoints. VCF 9.1.1 delivers S3-compatible object storage as a native service directly on the vSphere Supervisor backed by vSAN Express Storage Architecture (ESA).",
            "Deep VCF Automation integration preserves multi-tenancy boundaries and role-based access control (RBAC), while native vSAN Encryption protects data at rest at the storage layer.",
          ],
          bullets: [
            "1. Activate the Object Store Service in VCF Automation: Sign in to the VCF Automation Provider Management Portal (system organization), open Service Management, select the vSAN Object Store Service, and instantiate it for the target regions.",
            "2. System namespaces & hardware prerequisites: The service automatically creates required system namespaces on the vSphere Supervisor and uses the Global Storage Profile defined during activation. Operational note: Internal control instances strictly hardcode the best effort extra small VM class — platform engineers must confirm it is available in the assigned regions and Kube-on-Demand (KOD) scopes prior to deployment, otherwise instantiation fails.",
            "3. Manage credentials and Target Locations: Once deployed, the system generates S3 Access Key and Secret Key credentials. Administrators register these credentials in vSphere Kubernetes Service (VKS) Cluster Management and create a Target Location for the S3 endpoint.",
            "4. Self-service access for workload consumers: Developers and data scientists request S3 buckets via UI or declarative YAML manifests, allowing KubeVMs, VKS clusters, vSphere Pods, and external AI training tools to connect directly.",
          ],
        },
        {
          heading:
            "4. Security Architecture: Hypervisor Isolation with User-Level Monitor (ULM)",
          paragraphs: [
            "Protecting intellectual property (LLM weights and parameters) as well as sensitive training and prompt data in use is critical for enterprise Private AI. Starting with VCF 9.1, ESX introduces the User-Level Monitor (ULM), moving the Virtual Machine Monitor out of the privileged VMkernel into an isolated user-mode process.",
          ],
          table: {
            headers: [
              "Characteristic",
              "Classic VMM",
              "User-Level Monitor (ULM)",
            ],
            rows: [
              [
                "Execution Context",
                "Privileged directly inside the ESX host VMkernel context.",
                "Unprivileged user-mode process with minimal system privileges.",
              ],
              [
                "Memory Visibility",
                "Broad access to the host kernel context.",
                "Restricted strictly to its own address space; no access to host secrets or other VMs' memory.",
              ],
              [
                "Blast Radius of Vulnerabilities",
                "A VMM vulnerability can potentially compromise the entire host and all resident VMs.",
                "Impact of a vulnerability is strictly contained to the address space of the single affected VM.",
              ],
              [
                "Platform Status",
                "Default architecture through ESX 9.0.",
                "Default monitor for all newly created VMs starting in VCF 9.1.",
              ],
            ],
          },
        },
        {
          heading:
            "4.1 Hardware-Based Confidential Computing & Encryption Layers",
          paragraphs: [
            "To shield confidential AI workload memory even from compromised management planes or unauthorized host administrators, VCF 9.1/9.1.1 pairs hardware Trusted Execution Environments (TEEs) with clearly separated encryption controls.",
          ],
          bullets: [
            "AMD SEV-SNP (Secure Encrypted Virtualization with Secure Nested Paging): Supported on AMD EPYC processors starting with the Milan generation. Encrypts VM memory in hardware and protects memory integrity against hypervisor-level replay or remapping attacks.",
            "Intel TDX (Trust Domain Extensions): Supported on 5th Gen Intel Xeon processors and newer. Isolates confidential VMs in hardware Trust Domains (TD), cryptographically shielding CPU state and memory from the host.",
            "vTPM (Virtual Trusted Platform Module) architectural nuance: Exposes a virtual trust anchor for guest OS features such as BitLocker or Secure Boot, but does not encrypt virtual disks (VMDKs). It only encrypts VM home files (such as NVRAM and swap), even though vCenter displays the VM as encrypted. Protecting AI model disk data requires combining vTPM with vSAN Data-at-Rest Encryption, vSphere VM Encryption, or guest-level encryption (BitLocker/LUKS).",
            "Virtualization-Based Security (VBS) & vSAN Data-at-Rest Encryption: VBS leverages hypervisor isolation to protect critical guest OS components, while vSAN Data-at-Rest Encryption transparently encrypts all datastore blocks without sacrificing compression or deduplication.",
          ],
        },
        {
          heading:
            "5. Networking & Multi-Tenancy (NSX & Virtual Private Clouds)",
          paragraphs: [
            "NSX Virtual Private Clouds (VPCs) provide isolated project and tenant environments with dedicated subnets, VPC gateways, advanced NAT, and integrated security and load-balancing services. vCenter offers two primary connectivity models for NSX VPCs.",
          ],
          bullets: [
            "Centralized Network Connectivity: Routes traffic through the Centralized Transit Gateway (CTGW) and centralized NSX Edge clusters, peering with physical networks via Tier-0 gateways and BGP. Ideal for tenant networks requiring advanced edge security (stateful firewalls, IDS), complex NAT, or centralized load balancers for externally exposed LLM APIs.",
            "Distributed VLAN Network Connectivity (TEP-less in VCF 9.1.1): Delivers self-service project networks directly over existing vSphere Distributed Switch (VDS) port groups. Starting in VCF 9.1.1, distributed VPC connectivity operates completely without overlay Tunnel Endpoints (TEPs) or Geneve encapsulation overhead — ideal for ultra-low-latency LLM inference workloads and distributed training clusters attached directly to physical VLANs.",
            "Geneve Overlay Tunneling: When dynamic L2-over-L3 overlays are used, Tunnel Endpoints (TEPs) on ESX hosts encapsulate VM and pod packets in Geneve headers over UDP port 6081 and decapsulate them at the destination TEP.",
          ],
        },
        {
          heading:
            "6. Day-2 Operations: Automation, Continuous Compliance & Log Standardization",
          paragraphs: [
            "Operating AI infrastructure reliably over time requires programmatic configuration management, continuous security benchmarking, and consistent logging across the stack.",
            "Broadcom defines three tiers in its Salt configuration management architecture: (1) Open-Source Salt for CLI-based state management, (2) VMware Salt REST API (Salt RaaS) for commercial enterprise workload management, RBAC, and multi-node orchestration, and (3) the new VMware Salt for VCF Components API in VCF 9.1.1. Built on an embedded deployment inside VCF components, it detects configuration drift automatically and enforces desired state (reconstitution) programmatically without manual UI intervention.",
          ],
          bullets: [
            "Security Posture Management in VCF Operations: Continuously evaluates infrastructure against hardened baselines such as PCI DSS v4.0.1, VCF 9 General Controls, and VCF 9.x Security Configuration Guides. Operations Policies attach benchmarks to groups or objects (vCenter, ESX hosts, VMs) and immediately surface drift.",
            "Stack-wide log standardization: More than 250 log files across core components (vCenter, ESX, NSX, vSAN, VCF Operations) now follow unified timestamps, structured fields, and component identifier tags.",
            "SIEM-ready audit categories: All audit-relevant log entries are classified consistently into Account, Auth, and Security categories.",
          ],
          table: {
            headers: ["Layer", "Tool", "Scope"],
            rows: [
              [
                "vCenter",
                "VCF Operations – Config Templates",
                "Backup and reconciliation of appliance and vCenter settings.",
              ],
              [
                "Cluster / Host",
                "vSphere Configuration Profiles",
                "Consistent host configuration across clusters (including Memory Tiering from VCF 9.1).",
              ],
              [
                "VCF Inventory",
                "SDDC Manager – Sync Inventory",
                "Automated inventory synchronization between vCenter and SDDC Manager.",
              ],
              [
                "Compliance",
                "VCF Operations – Benchmarks",
                "Continuous monitoring of security and configuration drift.",
              ],
            ],
          },
        },
        {
          heading:
            "7. Conclusion & Practical Checklist: LLM Readiness in VCF 9.1.1",
          paragraphs: [
            "VMware Cloud Foundation 9.1.1 provides a consolidated enterprise foundation for demanding Private AI and LLM workloads — combining flexible consumption (Supervisor API, VKS, Mixed Tenancy), deep isolation (ULM, AMD SEV-SNP, Intel TDX), and native S3 object storage on vSAN ESA.",
          ],
          bullets: [
            "Define the infrastructure model: Enable Mixed Tenancy to run classic IaaS VMs and Kubernetes namespaces (All Apps) side by side on shared infrastructure.",
            "Verify S3 Object Store prerequisites: Confirm the hardcoded best effort extra small VM class exists in the target region and KOD scope before enabling vSAN Object Store Service.",
            "Enable Confidential Computing: Unlock hardware support in BIOS/BMC (AMD EPYC Milan+ for SEV-SNP or 5th Gen+ Intel Xeon for TDX).",
            "Layer storage encryption properly: Enable vTPM for guest OS security and always pair it with vSAN Data-at-Rest Encryption to protect VMDK disk contents.",
            "Leverage hypervisor isolation: Run workloads on VCF 9.1+ to benefit from the reduced attack surface of the User-Level Monitor (ULM).",
            "Select the right network topology: Deploy NSX VPCs and evaluate TEP-less Distributed VLAN Connectivity (VCF 9.1.1) for ultra-low-latency inference workloads.",
            "Configure Day-2 operations: Enable VCF Operations security benchmarks and integrate the VMware Salt for VCF Components API for automated drift remediation.",
          ],
        },
      ],
      ctaLabel: "Plan Private AI & VCF 9.1.1 architecture with us",
    },
  },
  {
    slug: "vcf-9-1-2-microsoft-ca-tls-zertifikatsauthentifizierung",
    date: "2026-12-17",
    tags: [
      "VCF 9.1.2",
      "VCF Operations",
      "Microsoft CA",
      "TLS Client Certificate",
      "Auto-Renewal",
      "Security",
    ],
    image: {
      src: "/blog/vcf-9-1-2-msca-tls-cert-auth.png",
      altDe:
        "Screenshot aus VMware Cloud Foundation Operations 9.1.2: Dialog Configure Certificate Authorities for Fleet mit Microsoft CA, Authentifizierungstyp TLS Client Certificate sowie hochgeladenem Zertifikat (.crt) und Private Key (.key)",
      altEn:
        "Screenshot from VMware Cloud Foundation Operations 9.1.2: Configure Certificate Authorities for Fleet dialog with Microsoft CA, TLS Client Certificate authentication type, and uploaded certificate (.crt) and private key (.key) files",
      captionDe:
        "VCF Operations 9.1.2 (Manage → Fleet Management → Certificates): Fleet-weite Microsoft-CA-Anbindung über TLS Client Certificate statt Basic Authentication.",
      captionEn:
        "VCF Operations 9.1.2 (Manage → Fleet Management → Certificates): Fleet-wide Microsoft CA integration via TLS Client Certificate instead of Basic Authentication.",
    },
    ctaHref: "/#contact",
    ctaExternal: false,
    de: {
      title:
        "VCF 9.1.2: Microsoft CA mit TLS-Client-Zertifikatsauthentifizierung und Auto-Renewal in VCF Operations",
      category: "VMware & Security",
      summary:
        "Mit VMware Cloud Foundation 9.1.2 erweitert VCF Operations das zentrale Zertifikatsmanagement um TLS-Client-Zertifikatsauthentifizierung für Microsoft Certificate Authorities (MSCA), Bulk-Operationen sowie Unterstützung für zusätzliche Komponenten, Standalone-vSphere- und VCF-5.2.x-Deployments. Dieser Leitfaden fasst den kompletten Ablauf aus der Praxis-Demo zusammen.",
      highlights: [
        "Neu in VCF 9.1.2: Absicherung der Microsoft-CA-Anbindung über TLS Client Certificate (.crt + .key) statt Basic Authentication (Benutzername/Passwort)",
        "Erweiterter Scope: Zentrales Fleet-Zertifikatsmanagement jetzt auch für zusätzliche Komponenten, Standalone-vCenter-Instanzen und VCF-5.2.x-Umgebungen",
        "Saubere vCenter-Zertifikatsrotation: CSR generieren, Microsoft-CA-Zertifikat ausrollen und Bulk-Rotationen kontrolliert staffeln",
        "Non-disruptives Auto-Renewal: Automatische CSR-Erstellung, Signierung und Ausrollung 60 Tage vor Ablauf für Management-Appliances, Infrastruktur-Komponenten und ESXi-Hosts",
      ],
      sections: [
        {
          heading:
            "1. Zentrales Zertifikatsmanagement unter Fleet Management in VCF 9.1.2",
          paragraphs: [
            "Das Zertifikatsmanagement in VMware Cloud Foundation Operations bündelt den gesamten Lebenszyklus digitaler Zertifikate über die Private-Cloud-Flotte hinweg unter Manage → Fleet Management → Certificates. Wie Passwörter, Identity & Access sowie Configuration Management sollte auch die PKI-Anbindung idealerweise vor dem Produktivstart konfiguriert werden.",
            "In VCF 9.1.2 wurde der Funktionsumfang weiter ausgebaut: Neben VCF-Management- und VCF-Infrastruktur-Komponenten lassen sich nun auch zusätzliche Komponenten, Standalone-vSphere-Deployments (Standalone vCenter Instances) sowie VCF-5.2.x-Umgebungen zentral verwalten und im Bulk bearbeiten.",
            "Das zentrale Overview-Dashboard zeigt den Zertifikatsstatus, den Auto-Renewal-Status sowie die verwalteten VCF-Komponenten auf einen Blick. In der darunterliegenden Tabelle lassen sich alle Zertifikate nach Komponentenname, IP/FQDN/ID, Status, Typ, Ablaufdatum, Auto-Renewal-Status und Kategorie filtern.",
          ],
          bullets: [
            "Standard nach Deployment: VMware Certificate Authority (VMCA) verschlüsselt initial die Kommunikation zwischen allen VCF-Komponenten.",
            "Enterprise-PKI-Integration: Ab VCF 9.1 werden Certificate Authorities auf Fleet-Ebene konfiguriert – unterstützt werden Microsoft CA, OpenSSL sowie manuell konfigurierte Third-Party-CAs.",
            "Vertrauenskette: Durch den Austausch der VMCA-Zertifikate gegen Zertifikate der Unternehmens-CA wird der gesamte interne Traffic in die bestehende organisatorische Trust Chain eingebunden.",
          ],
        },
        {
          heading:
            "2. Neu in VCF 9.1.2: Basic Auth vs. TLS Client Certificate für Microsoft CA",
          paragraphs: [
            "Die Microsoft CA (Active Directory Certificate Services) wird weiterhin außerhalb von VCF betrieben und verwaltet. Neu in VCF 9.1.2 ist die Art, wie sich VCF Operations gegenüber dem Microsoft-CA-Server authentifiziert: Neben der seit VCF 9.0 verfügbaren Basic Authentication steht nun die deutlich sicherere Authentifizierung mittels TLS Client Certificate zur Verfügung.",
          ],
          table: {
            headers: [
              "Authentifizierungstyp",
              "Verfügbar ab",
              "Benötigte Zugangsdaten",
              "Einordnung",
            ],
            rows: [
              [
                "Basic Authentication",
                "VCF 9.0",
                "Benutzername und Passwort",
                "Bewährter Einstieg, erfordert jedoch die Verwaltung statischer Zugangsdaten.",
              ],
              [
                "TLS Client Certificate",
                "VCF 9.1.2",
                "Öffentliches Zertifikat (.crt) und Private Key (.key) vom Microsoft-CA-Server",
                "Empfohlener, sichererer Ansatz ohne Passwort-Authentifizierung gegenüber dem CA-Endpunkt.",
              ],
            ],
          },
        },
        {
          heading:
            "3. Schritt-für-Schritt: Microsoft CA mit TLS-Zertifikat in VCF Operations konfigurieren",
          paragraphs: [
            "Voraussetzung ist, dass das Client-Zertifikat (Public Key, z. B. vcf-msft-ca.crt) sowie der zugehörige Private Key (z. B. vcf-msft-ca.key) bereits auf dem Windows Server mit Microsoft Certificate Services ausgestellt bzw. exportiert wurden.",
          ],
          code: {
            label: "Konfigurationsablauf: Configure Certificate Authorities for Fleet",
            content:
              "1. VCF Operations > Manage > Fleet Management > Certificates > VCF Management\n2. CONFIGURE CA FOR FLEET öffnen > Certificate Authority Type: Microsoft CA\n3. CA Server URL (z. B. https://<ca-host>/certsrv) & Template Name (CN, z. B. VMware) eintragen\n4. Authentication Type: TLS Client Certificate wählen\n5. Select Certificate File (.crt) & Private Key File (.key) hochladen > SAVE\n6. Grünes Bestätigungsbanner abwarten: Certificate authorities update successful",
          },
          bullets: [
            "CA Server URL & Template Name (CN): Die Web-Enrollment-URL des Microsoft-CA-Servers (z. B. https://dc1.rainpole.local/certsrv) und der Common Name des vorbereiteten Zertifikats-Templates (z. B. VMware) werden zentral hinterlegt.",
            "Schlüsseldateien hochladen: Zuerst wird das von der Microsoft CA ausgestellte Zertifikat über Select Certificate File geladen, anschließend der passende Private Key über Private Key File.",
            "Sofortige Bestätigung: Nach Klick auf SAVE meldet VCF Operations mit einem grünen Banner (Certificate authorities update successful), dass die Microsoft CA fleet-weit per zertifikatsbasierter Authentifizierung einsatzbereit ist.",
          ],
        },
        {
          heading:
            "4. Praxisbeispiel: vCenter-Zertifikat ersetzen & Bulk-Rotation sicher durchführen",
          paragraphs: [
            "Sobald die Microsoft CA auf Fleet-Ebene konfiguriert ist, bleibt der eigentliche Zertifikatsaustausch für einzelne Komponenten unverändert schlank. Infrastruktur-Komponenten wie vCenter werden auf Instanz- bzw. Domain-Ebene unter VCF Instances (z. B. Management Domain mgmt) verwaltet.",
            "VCF Operations unterstützt zudem gleichartige Zertifikatsoperationen im Bulk – ein wesentlicher Zeitgewinn in größeren Umgebungen. Da jede Zertifikatsrotation automatisierte Retrust-Operationen über abhängige Komponenten hinweg auslöst, weist VCF Operations explizit darauf hin, Bulk-Rotationen gestaffelt durchzuführen und laufende Batches vollständig abzuschließen, bevor eine neue Rotation gestartet wird.",
          ],
          bullets: [
            "Schritt 1 – CSR generieren: Ziel-vCenter unter VCF Instances auswählen und im Aktionsmenü Generate CSR starten. Angaben wie Organization, OU, Country, State/Province, Locality, Key Size (z. B. 2048), Common Name und DNS/FQDN SAN prüfen – grüne Linien bestätigen valide Eingaben – und mit GENERATE erzeugen.",
            "Schritt 2 – Zertifikat ersetzen: Nach dem grünen Erfolgsbanner Replace With Configured CA Certificate wählen, Microsoft CA selektieren, die Bestätigungs-Checkbox (Warten auf laufende Operationen vor der nächsten Rotation) setzen und mit PROCEED starten.",
            "Ergebnis: Das bisherige VMCA-Zertifikat des vCenters wird automatisiert durch das von der Microsoft CA signierte Unternehmenszertifikat abgelöst (Type wechselt in der Übersicht auf Microsoft CA).",
          ],
        },
        {
          heading:
            "5. Automatisches Certificate Auto-Renewal & Key Takeaways",
          paragraphs: [
            "Um ungeplante Ausfälle durch abgelaufene TLS-Zertifikate dauerhaft zu verhindern, überwacht Certificate Auto-Renewal in VCF Operations kontinuierlich alle unterstützten Management-Appliances, Infrastruktur-Komponenten und ESXi-Hosts. Bei angebundener Enterprise CA erzeugt VCF Operations automatisch 60 Tage vor Ablauf einen neuen CSR, fordert das signierte Zertifikat an und rollt es non-disruptiv aus – ohne manuelle CSR-Erstellung, Token-Handling oder einzelne Service-Restarts.",
            "Die Aktivierung erfolgt per Schalter Activate Auto-renewal für einzelne oder mehrere Komponenten gleichzeitig und lässt sich jederzeit wieder deaktivieren. Nach Bestätigung wechselt der Toggle auf Grün.",
            "Quelle: Offizielle VMware-Cloud-Foundation-Demonstration „VCF 9.1.2 MSCA Cert based Authentication“ (https://youtu.be/qrK2CQXr3PA).",
          ],
          bullets: [
            "Keine statischen CA-Passwörter mehr: TLS Client Certificate in VCF 9.1.2 härtet die Kommunikation zwischen VCF Operations und Microsoft AD CS deutlich ab.",
            "Fleet-weit & skalierbar: Einheitliche Steuerung von VCF Management, Workload-Domains, Standalone-vSphere-Instanzen und VCF 5.2.x inklusive Bulk-Aktionen.",
            "Stabilität bei Massen-Rotationen: Bulk-Batches immer gestaffelt fahren und laufende Retrust-Aufgaben vollständig abwarten.",
            "60-Tage-Puffer mit Auto-Renewal: Automatisierte, unterbrechungsfreie Zertifikatserneuerung minimiert Betriebsrisiken und manuellen Wartungsaufwand.",
          ],
        },
      ],
      ctaLabel: "VCF-9.1.2-PKI & Zertifikatsmanagement mit uns planen",
    },
    en: {
      title:
        "VCF 9.1.2: Microsoft CA with TLS Client Certificate Authentication and Auto-Renewal in VCF Operations",
      category: "VMware & Security",
      summary:
        "VMware Cloud Foundation 9.1.2 enhances centralized certificate management in VCF Operations with TLS client certificate authentication for Microsoft Certificate Authorities (MSCA), bulk operations, and expanded coverage for additional components, standalone vSphere deployments, and VCF 5.2.x environments. This guide summarizes the full workflow from the official walkthrough.",
      highlights: [
        "New in VCF 9.1.2: Authenticate VCF Operations to a Microsoft CA using a TLS Client Certificate (.crt + .key) instead of Basic Authentication",
        "Expanded scope: Fleet-wide certificate management now extends to additional components, standalone vCenter instances, and VCF 5.2.x deployments",
        "Streamlined vCenter rotation: Generate a CSR, replace the VMCA certificate via Microsoft CA, and stagger bulk rotations safely",
        "Non-disruptive auto-renewal: Automatically generates CSRs, requests signed certificates, and deploys them 60 days before expiration across management appliances, infrastructure components, and ESXi hosts",
      ],
      sections: [
        {
          heading:
            "1. Centralized Certificate Management under Fleet Management in VCF 9.1.2",
          paragraphs: [
            "Certificate management in VMware Cloud Foundation Operations automates and simplifies the lifecycle of digital certificates across your entire private cloud fleet under Manage → Fleet Management → Certificates. Alongside passwords, identity and access, and configuration management, certificate authorities are best configured before moving VCF into production.",
            "With VCF 9.1.2, certificate management covers not only VCF management and infrastructure components, but also additional components, standalone vSphere deployments (Standalone vCenter Instances), and VCF 5.2.x environments — including bulk operations to save administrative effort at scale.",
            "The overview dashboard presents a graphical summary of certificate status, auto-renewal status, and managed VCF components, while the table below tracks each certificate by component name, IP/FQDN/ID, status, type, expiry date, auto-renewal status, and category.",
          ],
          bullets: [
            "Default deployment state: VMware Certificate Authority (VMCA) initially secures communication between VCF components.",
            "Enterprise CA integration: Starting with VCF 9.1, certificate authorities are configured at the fleet level with native support for Microsoft CA, OpenSSL, and manually configured third-party CAs.",
            "Organizational trust chain: Replacing VMCA certificates with enterprise CA-signed certificates ensures internal traffic is encrypted under your corporate trust hierarchy.",
          ],
        },
        {
          heading:
            "2. New in VCF 9.1.2: Basic Auth vs. TLS Client Certificate for Microsoft CA",
          paragraphs: [
            "The Microsoft CA (Active Directory Certificate Services) continues to be configured and managed outside of VCF. New in VCF 9.1.2 is how VCF Operations authenticates against the CA server: alongside Basic Authentication (supported since VCF 9.0), administrators can now choose TLS Client Certificate authentication for a stronger security posture.",
          ],
          table: {
            headers: [
              "Authentication Type",
              "Available Since",
              "Required Credentials",
              "Operational Assessment",
            ],
            rows: [
              [
                "Basic Authentication",
                "VCF 9.0",
                "Username and password",
                "Straightforward setup, but relies on managing static username/password credentials.",
              ],
              [
                "TLS Client Certificate",
                "VCF 9.1.2",
                "Public certificate (.crt) and private key (.key) issued from Microsoft Certificate Services",
                "Recommended, more secure certificate-based authentication without password credentials.",
              ],
            ],
          },
        },
        {
          heading:
            "3. Step-by-Step: Configuring Microsoft CA with TLS Client Certificate",
          paragraphs: [
            "Before starting in VCF Operations, generate both the public certificate file (e.g., vcf-msft-ca.crt) and matching private key file (e.g., vcf-msft-ca.key) from the Windows Server configured for Microsoft Certificate Services.",
          ],
          code: {
            label: "Configuration Workflow: Configure Certificate Authorities for Fleet",
            content:
              "1. VCF Operations > Manage > Fleet Management > Certificates > VCF Management\n2. Click CONFIGURE CA FOR FLEET > select Certificate Authority Type: Microsoft CA\n3. Enter CA Server URL (e.g. https://<ca-host>/certsrv) & Template Name (CN, e.g. VMware)\n4. Select Authentication Type: TLS Client Certificate\n5. Upload Select Certificate File (.crt) & Private Key File (.key) > click SAVE\n6. Verify the green banner: Certificate authorities update successful",
          },
          bullets: [
            "CA Server URL & Template Name (CN): Provide the Microsoft CA endpoint URL (e.g., https://dc1.rainpole.local/certsrv) and template common name (e.g., VMware).",
            "Upload certificate and private key: First attach the public certificate issued by Microsoft Certificate Services under Select Certificate File, then upload the corresponding private key under Private Key File.",
            "Immediate confirmation: Clicking SAVE completes the fleet-level integration and displays a green confirmation banner (Certificate authorities update successful).",
          ],
        },
        {
          heading:
            "4. Example Workflow: Replacing a vCenter Certificate & Staggering Bulk Rotations",
          paragraphs: [
            "Once the Microsoft CA is configured at the fleet level, replacing individual component certificates follows the established workflow. Infrastructure components such as vCenter are managed at the instance or domain level under VCF Instances (for example, the mgmt management domain).",
            "VCF Operations also supports bulk certificate operations of the same type across larger environments. Because each certificate rotation can trigger automated retrust operations across dependent components, VCF Operations advises staggering bulk rotations and waiting for ongoing batch operations to finish before initiating the next rotation.",
          ],
          bullets: [
            "Step 1 – Generate CSR: Select the target vCenter under VCF Instances, choose Generate CSR from the dropdown menu, verify Organization, OU, Country, State/Province, Locality, Key Size (e.g., 2048), Common Name, and DNS/FQDN SAN (green underlines indicate valid entries), and click GENERATE.",
            "Step 2 – Replace with configured CA: Once the green CSR confirmation appears, open Replace With Configured CA Certificate, select Microsoft CA, tick the acknowledgement checkbox confirming you will wait for ongoing operations to complete, and click PROCEED.",
            "Result: VCF Operations replaces the initial VMCA certificate on vCenter with a Microsoft CA-signed certificate, updating the certificate Type column accordingly.",
          ],
        },
        {
          heading:
            "5. Automated Certificate Auto-Renewal & Key Takeaways",
          paragraphs: [
            "To prevent unexpected outages caused by expired TLS certificates, Certificate Auto-Renewal in VCF Operations continuously monitors supported management appliances, infrastructure components, and ESXi hosts. When backed by a configured CA, VCF Operations automatically generates a CSR, requests a signed certificate, and deploys it non-disruptively 60 days prior to expiration — eliminating manual CSR creation, token handling, and individual service restarts.",
            "Auto-renewal can be activated for one or multiple components in a single operation via the Activate Auto-renewal toggle (which turns green once confirmed) and can be toggled off again at any time.",
            "Source: Official VMware Cloud Foundation demonstration “VCF 9.1.2 MSCA Cert based Authentication” (https://youtu.be/qrK2CQXr3PA).",
          ],
          bullets: [
            "Eliminate static CA passwords: TLS Client Certificate authentication in VCF 9.1.2 significantly hardens Microsoft CA integration in VCF Operations.",
            "Unified fleet coverage: Manage VCF management components, workload domains, standalone vSphere instances, and VCF 5.2.x deployments — including bulk operations.",
            "Stagger bulk rotations: Always let active batch rotations and automated retrust tasks finish before launching the next batch.",
            "60-day automated renewal window: Non-disruptive auto-renewal removes manual certificate maintenance and protects against expiry-driven outages.",
          ],
        },
      ],
      ctaLabel: "Plan VCF 9.1.2 PKI & certificate management with us",
    },
  },
  {
    slug: "vks-cloud-native-services-vsan-object-store-leitfaden",
    date: "2026-12-14",
    tags: [
      "VKS",
      "VM-Operator",
      "VCF 9",
      "VCF Automation",
      "vSAN Object Store",
      "Kubernetes",
    ],
    image: {
      src: "/blog/vks-dra-gpu-workloads.png",
      altDe:
        "Architekturdiagramm: Dynamic Resource Allocation (DRA) für GPU-Workloads in vSphere Kubernetes Service (VKS) über ResourceSlice, DeviceClass, ResourceClaimTemplate und CDI",
      altEn:
        "Architecture diagram: Dynamic Resource Allocation (DRA) for GPU workloads in vSphere Kubernetes Service (VKS) via ResourceSlice, DeviceClass, ResourceClaimTemplate, and CDI",
      captionDe:
        "Cloud-Native Ressourcensteuerung im vSphere Kubernetes Service (VKS): Beispiel Dynamic Resource Allocation (DRA) für GPU-Workloads von der Node-Ebene bis zum Container.",
      captionEn:
        "Cloud-native resource orchestration in vSphere Kubernetes Service (VKS): Dynamic Resource Allocation (DRA) example for GPU workloads from node level to container runtime.",
    },
    ctaHref: "/#contact",
    ctaExternal: false,
    de: {
      title:
        "Provisioning Cloud-Native Services & vSAN Object Store auf VMware vSphere Kubernetes Service (VKS): Ein Schritt-für-Schritt Leitfaden",
      category: "VMware & Kubernetes",
      summary:
        "Praxisleitfaden für Architekten und Cloud-Engineers in VCF 9: Wie VKS und VM-Operator VMs und Container über eine gemeinsame Control Plane steuern, wie der Supervisor in VCF Automation aktiviert wird und wie vSAN Object Store sowie Workloads über Namespaces, VM-Klassen und Target Locations sauber bereitgestellt werden.",
      highlights: [
        "Einheitliche Control Plane: VKS und VM-Operator steuern Pods, PVCs, Sandboxes und vollständige VMs deklarativ über Kubernetes-APIs und YAML-Manifeste",
        "Supervisor-Pflichtschritt: Zentrale Aktivierung in VCF Operations (ENABLE SUPERVISOR IN OPS) vor dem Anlegen von Mandanten-Organisationen",
        "Harte Systemabhängigkeit: vSAN Object Store setzt best-effort-xsmall in Ziel-Region und KOD-Bereich sowie globale Storage Profiles voraus",
        "Klare Rollentrennung: Org Administrator erzeugt Key/Secret-Credentials, Cloud-Engineers deklarieren Target Locations und deployen Workloads",
      ],
      sections: [
        {
          heading:
            "1. Einleitung & Überblick: Die Rolle von VKS und VM-Operator in VCF 9",
          paragraphs: [
            "In modernen Enterprise-Architekturen vollzieht sich ein fundamentaler Wandel: Die klassische imperative Steuerung von Infrastruktur wird zunehmend durch deklarative, cloud-native Kontrollschleifen (Control Loops) abgelöst. Innerhalb von VMware Cloud Foundation (VCF) 9 nimmt der vSphere Kubernetes Service (VKS) in Kombination mit dem VM-Operator die Schlüsselrolle ein, um die Brücke zwischen traditioneller ESXi-Virtualisierung und modernen Anwendungsanforderungen zu schlagen.",
            "Der VM-Operator durchlief in den vergangenen sechs bis sieben Jahren einen tiefgreifenden Reifeprozess. Was als Open-Source-Initiative begann, um den Lebenszyklus virtueller Maschinen über Kubernetes-APIs abzubilden, ist in VCF 9 zu einer hochperformanten Steuerungsinstanz herangereift. Sie ermöglicht die nahtlose Verwaltung massiver VM-Flotten direkt auf dem ESXi-Hypervisor über vCenter- und vSphere-Infrastrukturen hinweg.",
            "Architect’s Note: Die Zusammenführung von Container-Workloads und virtuellen Maschinen unter einer gemeinsamen Kubernetes-Control-Plane eliminiert Schatten-IT und ermöglicht Infrastructure-as-Code (IaC) nach echten GitOps-Prinzipien.",
          ],
          bullets: [
            "Einheitliches Datenmodell: Anwendungsarchitekturen deklarieren ihre benötigten Systemressourcen – ob Pod, Persistent Volume Claim (PVC), Sandbox oder vollständige VM – konsistent über YAML-Manifeste.",
            "Entkopplung über Custom Resource Definitions (CRDs): Entwickler und DevOps-Teams fordern Infrastruktur-Primitiven direkt über Kubernetes-APIs an, ohne direkte Rechte in der vCenter-UI zu benötigen.",
          ],
        },
        {
          heading:
            "2. Voraussetzungen und Supervisor-Aktivierung in VCF Automation",
          paragraphs: [
            "Bevor Mandanten IaaS-Dienste oder vSphere Kubernetes Services nutzen können, muss die zugrundeliegende Struktur in VCF Automation 9 initialisiert werden. VCF Automation bildet in der Architektur von VCF 9 die zentrale Konsumtionsplattform für IT-Teams und Provider-Administratoren zur Bereitstellung isolierter Mandantenumgebungen.",
            "Fehlen bei der Erstkonfiguration notwendige Setup-Dateien oder Supervisor-Aktivierungen, zeigt das Provider Management beim Zugriff einen Welcome-Screen mit Hinweis auf die Supervisor-Aktivierung und zwei Optionen:",
            "Architect’s Note: Aus Architektur-Sicht sollten Provider-Administratoren die Supervisor-Aktivierung stets zentral über VCF Operations vornehmen, bevor Mandanten-Organisationen angelegt werden. Nur so ist sichergestellt, dass Ressourcenlimits und Sicherheits-Policies ab Tag 1 greifen.",
          ],
          bullets: [
            "ENABLE SUPERVISOR IN OPS: Führt direkt in die VCF Operations Konsole. Das Aktivieren der Supervisor-Services in Operations ist die zwingende Voraussetzung, um mandanten-isolierte IaaS-Funktionalitäten – wie VM Service, VKS Service und Partner-Integrationen – im Gesamtsystem freizulegen.",
            "CONTINUE TO VCF AUTOMATION: Erlaubt das Fortfahren in der VCF Automation Konsole für bestehende vSphere-Deployments, falls die Supervisor-Integration erst zu einem späteren Zeitpunkt durchgeführt werden soll.",
          ],
        },
        {
          heading:
            "3. Konfiguration von Supervisor Namespaces, VM-Klassen und Storage Profiles",
          paragraphs: [
            "Die strukturierte Zuweisung von Systemressourcen im vSphere Supervisor erfordert das exakte Zusammenspiel aus Namespaces, Hardware-Profilen (VM Classes) und Speicherrichtlinien.",
          ],
          table: {
            headers: [
              "Ressource / Komponente",
              "Supervisor Context",
              "Konfigurations- & Abhängigkeitsregeln",
            ],
            rows: [
              [
                "Namespace-Management",
                "vSphere Namespaces",
                "Erstellung isolierter logischer Grenzen; Verknüpfung mit Content Libraries für VKS-Releases und VM-Provisionierung.",
              ],
              [
                "VM-Klassen (VM Classes)",
                "System-Namespace / KOD-Region",
                "Vordefinierte Hardware-Profile. Wichtig: Für spezifische Dienste wie den vSAN Object Store Service ist die Klasse best-effort-xsmall fest im System vorgegeben (hardcoded).",
              ],
              [
                "Storage Profiles",
                "Regionale Storage Classes",
                "Verknüpfung von Persistent Storage mit globalen Speicherprofilen, die bei der Service-Aktivierung in den Ziel-Regionen erstellt wurden.",
              ],
            ],
          },
          bullets: [
            "Content Libraries: Für den reibungslosen VKS-Betrieb müssen Subscribed Content Libraries für VKS-Releases und VM-Images synchronisiert, abgesichert und explizit den jeweiligen vSphere Namespaces zugewiesen werden.",
            "VM-Klassen-Hardcoding & KOD-Zugriff: Der vSAN Object Store Service setzt zwingend die VM-Klasse best-effort-xsmall voraus. Vor dem Rollout muss sichergestellt sein, dass sowohl die Ziel-Region als auch der zugewiesene Kubernetes-on-Demand-Bereich (KOD) Zugriff auf best-effort-xsmall besitzen, da die Provisionierung andernfalls fehlschlägt.",
            "Storage Profile Inheritance: Speicherklassen innerhalb der Namespaces greifen automatisiert auf die globalen Storage Profiles zurück, die beim initialen Deployment des Object Store Service in den Ziel-Regionen definiert wurden.",
          ],
        },
        {
          heading:
            "4. Step-by-Step Guide: VKS Cluster Management und Workload-Provisionierung",
          paragraphs: [
            "Sobald die Vorarbeiten im Supervisor abgeschlossen und die globalen Speicherprofile aktiv sind, erfolgt das Deployment von Workloads über das vSphere Kubernetes Service Cluster Management in drei klaren Schritten:",
          ],
          code: {
            label: "Provisioning-Ablauf im VKS Cluster Management",
            content:
              "1. Org-Admin erzeugt Key & Secret\n2. vSphere Kubernetes Service Cluster Management > Credentials > Create\n3. Create Target Location (Ziel-Region + vSphere Namespace + KOD/best-effort-xsmall prüfen)\n4. Workload Deployment starten (vSAN Object Store Bucket oder VKS-Cluster)",
          },
          bullets: [
            "Schritt 1 – Organisation-Credentials registrieren: Im vSphere Kubernetes Service Cluster Management die vorab vom Org Administrator generierten Key- und Secret-Zugangsdaten eintragen und mit Create bestätigen, um das Sicherheits-Token im Cluster-Manager zu verankern.",
            "Schritt 2 – Target Location deklarieren: Über Create Target Location die Ziel-Region und den vorbereiteten vSphere Namespace auswählen und validieren, dass die Region-KOD-Zuordnung die VM-Klasse best-effort-xsmall sowie die globalen Storage Profiles vollumfänglich unterstützt.",
            "Schritt 3 – Workload Deployment ausführen: Den Provisionierungsprozess für den Ziel-Workload (z. B. vSAN Object Store Bucket oder VKS-Cluster) starten. Das System greift im Hintergrund automatisch auf best-effort-xsmall und die hinterlegten globalen Storage Profiles zu.",
          ],
        },
        {
          heading: "5. Fazit & Key Takeaways für Cloud-Engineers",
          bullets: [
            "Einheitliche Control Plane: VKS und der weiterentwickelte VM-Operator in VMware Cloud Foundation 9.x ermöglichen die vollständig deklarative Steuerung von VMs und Containern über einheitliche Kubernetes-APIs und YAML-Manifeste.",
            "Zentrale Supervisor-Aktivierung: VCF Automation 9 erfordert die Initialisierung der Supervisor-Services in VCF Operations, um IaaS-Dienste, VKS und Partner-Services mandantenfähig bereitzustellen.",
            "Hardcoded Dependencies beachten: Spezifische Services wie der vSAN Object Store Service besitzen harte Systemabhängigkeiten (z. B. Erreichbarkeit der VM-Klasse best-effort-xsmall in der KOD-Region).",
            "Rollentrennung einhalten: Der Org Administrator stellt die Sicherheits-Credentials (Key/Secret) bereit, während Cloud-Engineers die Target Locations deklarieren und die Workload-Provisionierung orchestrieren.",
          ],
        },
      ],
      ctaLabel: "VKS- & VCF-9-Architektur mit uns besprechen",
    },
    en: {
      title:
        "Provisioning Cloud-Native Services & vSAN Object Store on VMware vSphere Kubernetes Service (VKS): A Step-by-Step Guide",
      category: "VMware & Kubernetes",
      summary:
        "Hands-on guide for architects and cloud engineers on VCF 9: how VKS and VM Operator unify VM and container orchestration on a single Kubernetes control plane, how to enable Supervisor services in VCF Automation, and how to provision vSAN Object Store and workloads cleanly across namespaces, VM classes, and target locations.",
      highlights: [
        "Unified control plane: VKS and VM Operator manage pods, PVCs, sandboxes, and full VMs declaratively via Kubernetes APIs and YAML manifests",
        "Mandatory Supervisor step: enable Supervisor services centrally in VCF Operations (ENABLE SUPERVISOR IN OPS) before onboarding tenant organizations",
        "Hardcoded dependency: vSAN Object Store requires best-effort-xsmall in both the target region and KOD scope alongside global storage profiles",
        "Clear separation of duties: Org Administrators generate Key/Secret credentials while cloud engineers declare target locations and deploy workloads",
      ],
      sections: [
        {
          heading:
            "1. Introduction & Overview: The Role of VKS and VM Operator in VCF 9",
          paragraphs: [
            "Modern enterprise architectures are undergoing a fundamental shift: imperative infrastructure operations are steadily being replaced by declarative, cloud-native control loops. Within VMware Cloud Foundation (VCF) 9, vSphere Kubernetes Service (VKS) combined with the VM Operator serves as the bridge between traditional ESXi virtualization and modern application requirements.",
            "Over the past six to seven years, the VM Operator has matured significantly. What started as an open-source initiative to represent virtual machine lifecycles through Kubernetes APIs has evolved in VCF 9 into a high-performance control plane capable of managing massive VM fleets directly on ESXi across vCenter and vSphere infrastructures.",
            "Architect’s Note: Unifying container workloads and virtual machines under one Kubernetes control plane eliminates shadow IT and enables true GitOps-driven Infrastructure-as-Code (IaC).",
          ],
          bullets: [
            "Unified data model: application architectures declare required infrastructure resources — whether Pod, Persistent Volume Claim (PVC), sandbox, or full VM — consistently through YAML manifests.",
            "Decoupling via Custom Resource Definitions (CRDs): developers and DevOps teams request infrastructure primitives directly via Kubernetes APIs without needing direct vCenter UI permissions.",
          ],
        },
        {
          heading:
            "2. Prerequisites and Supervisor Activation in VCF Automation",
          paragraphs: [
            "Before tenants can consume IaaS services or vSphere Kubernetes Services, the underlying structure must be initialized in VCF Automation 9. In VCF 9, VCF Automation serves as the central consumption platform for IT teams and provider administrators delivering isolated tenant environments.",
            "If required setup files or Supervisor activations are missing during initial configuration, Provider Management displays a welcome screen prompting for Supervisor activation with two paths:",
            "Architect’s Note: From an architecture standpoint, provider administrators should always enable the Supervisor centrally through VCF Operations before creating tenant organizations so resource limits and security policies take effect from Day 1.",
          ],
          bullets: [
            "ENABLE SUPERVISOR IN OPS: Launches the VCF Operations console directly. Enabling Supervisor services in Operations is mandatory to expose tenant-isolated IaaS capabilities — including VM Service, VKS Service, and partner integrations.",
            "CONTINUE TO VCF AUTOMATION: Allows proceeding into the VCF Automation console for existing vSphere deployments when Supervisor integration is scheduled for a later phase.",
          ],
        },
        {
          heading:
            "3. Configuring Supervisor Namespaces, VM Classes, and Storage Profiles",
          paragraphs: [
            "Structured resource allocation inside the vSphere Supervisor relies on precise alignment between namespaces, hardware profiles (VM Classes), and storage policies.",
          ],
          table: {
            headers: [
              "Resource / Component",
              "Supervisor Context",
              "Configuration & Dependency Rules",
            ],
            rows: [
              [
                "Namespace Management",
                "vSphere Namespaces",
                "Creates isolated logical boundaries and binds Content Libraries for VKS releases and VM provisioning.",
              ],
              [
                "VM Classes",
                "System Namespace / KOD Region",
                "Predefined hardware profiles. Important: specific services such as the vSAN Object Store Service hardcode the best-effort-xsmall class.",
              ],
              [
                "Storage Profiles",
                "Regional Storage Classes",
                "Links persistent storage to global storage profiles created in target regions during service activation.",
              ],
            ],
          },
          bullets: [
            "Content Libraries: Subscribed Content Libraries for VKS releases and VM images must be synchronized, secured, and explicitly assigned to the respective vSphere Namespaces.",
            "VM Class hardcoding & KOD access: The vSAN Object Store Service strictly requires best-effort-xsmall. Architects must confirm before rollout that both the target region and the assigned Kubernetes-on-Demand (KOD) scope have access to best-effort-xsmall, otherwise provisioning will fail.",
            "Storage Profile inheritance: Storage classes inside namespaces automatically inherit the global Storage Profiles created during initial Object Store Service deployment in the target regions.",
          ],
        },
        {
          heading:
            "4. Step-by-Step Guide: VKS Cluster Management and Workload Provisioning",
          paragraphs: [
            "Once Supervisor prerequisites are complete and global storage profiles are active, workload deployment proceeds through vSphere Kubernetes Service Cluster Management in three steps:",
          ],
          code: {
            label: "Provisioning workflow in VKS Cluster Management",
            content:
              "1. Org Admin generates Key & Secret credentials\n2. vSphere Kubernetes Service Cluster Management > Credentials > Create\n3. Create Target Location (select target region + vSphere Namespace + verify KOD/best-effort-xsmall)\n4. Launch workload deployment (vSAN Object Store bucket or VKS cluster)",
          },
          bullets: [
            "Step 1 – Register organization credentials: Open vSphere Kubernetes Service Cluster Management, enter the Key and Secret generated by the Org Administrator, and click Create to store the security token in the cluster manager.",
            "Step 2 – Declare Target Location: Click Create Target Location, pick the target region and prepared vSphere Namespace, and confirm that the region-KOD mapping supports best-effort-xsmall and the global storage profiles.",
            "Step 3 – Execute workload deployment: Trigger provisioning for the target workload (such as a vSAN Object Store bucket or VKS cluster). The platform automatically binds the hardcoded best-effort-xsmall VM class and global storage profiles.",
          ],
        },
        {
          heading: "5. Conclusion & Key Takeaways for Cloud Engineers",
          bullets: [
            "Unified control plane: VKS and the matured VM Operator in VMware Cloud Foundation 9.x enable fully declarative management of VMs and containers via unified Kubernetes APIs and YAML manifests.",
            "Central Supervisor activation: VCF Automation 9 requires initializing Supervisor services in VCF Operations to deliver multi-tenant IaaS, VKS, and partner services.",
            "Respect hardcoded dependencies: Services such as vSAN Object Store enforce strict system dependencies (including availability of best-effort-xsmall in the KOD region).",
            "Maintain role separation: Org Administrators issue security credentials (Key/Secret), while cloud engineers declare target locations and orchestrate workload provisioning.",
          ],
        },
      ],
      ctaLabel: "Discuss VKS & VCF 9 Architecture",
    },
  },
  {
    slug: "vsan-object-store-vcf-automation-9-1-2",
    date: "2026-12-12",
    tags: ["vSAN Object Store", "VCF Automation 9.1.2", "VKS", "Kubernetes", "S3 Storage"],
    ctaHref: "/#contact",
    ctaExternal: false,
    de: {
      title: "vSAN Object Store Setup und Provisioning in VCF Automation 9.1.2.0",
      category: "VMware & Storage",
      summary:
        "Praxisleitfaden für die Einrichtung des vSAN Object Store Service in VCF Automation 9.1.2.0: Welche Voraussetzungen im System-Namespace zwingend erfüllt sein müssen (hartcodierte VM-Klasse best-effort-xsmall & global storage profile) und wie S3-Buckets per Target Location sauber an VKS angebunden werden.",
      highlights: [
        "Hartcodierte Control-Plane-Voraussetzung: VM-Klasse „best effort extra small“ muss für Region & Region KOD im System-Namespace freigegeben sein",
        "Speicherbasis: Der Object Store Service nutzt das bei der Erstbereitstellung erzeugte global storage profile als Storage Class",
        "VKS-Anbindung in 3 Schritten: Credentials (Org-Admin Key & Secret) anlegen → create target location abschließen",
      ],
      sections: [
        {
          heading: "1. Einleitung und Überblick zum vSAN Object Store Service",
          paragraphs: [
            "In modernen Enterprise-Architekturen erfordert die Bereitstellung von Cloud-Native-Speicherstrukturen eine strikte Entkopplung der Steuerungsebene von der konsumierenden Applikationsschicht. In VCF Automation 9.1.2.0 fungiert der System-Namespace als zentrale Control Plane für den vSAN Object Store Service und bildet die Brücke zwischen dem unterliegenden vSAN-Speicher-Repository und der Kubernetes-Infrastruktur.",
            "Architektonisch unterscheidet der Ablauf zwei Phasen: die initiale Service-Bereitstellung auf Provider-Ebene — bei der ein global storage profile über die definierten Zielregionen ausgerollt wird — sowie das konsumentenseitige Bucket-Provisioning im vSphere Kubernetes service cluster management (VKS). Eine präzise Abstimmung der Control-Plane-Ressourcen im System-Namespace ist zwingend nötig, um typische Provisionierungshürden im Mandantenkontext zu vermeiden.",
          ],
        },
        {
          heading: "2. Systemanforderungen und Voraussetzungen im System-Namespace",
          paragraphs: [
            "Die Ausführung der Control-Plane-Komponenten des vSAN Object Store Service im System-Namespace unterliegt strikten Compute- und Storage-Vorgaben:",
          ],
          bullets: [
            "Hartcodierte VM-Klasse im System-Namespace: Für die Steuerungsdienste des Object Store Service ist die VM-Klasse best effort extra small fest im System-Namespace hartcodiert.",
            "Zugriffsrechte für Zielregionen: Sowohl die primäre Region als auch die Region KOD müssen expliziten Zugriff auf die VM-Klasse best effort extra small besitzen — fehlt diese Freigabe, schlägt die Instanziierung fehl.",
            "Zugrundeliegende Storage Class: Als Speicherklasse greift der Dienst transparent auf das global storage profile zurück, das bei der initialen Service-Bereitstellung automatisch in den Zielregionen erzeugt wird.",
          ],
        },
        {
          heading: "Wichtiger Hinweis zu Bereitstellungsfehlern",
          paragraphs: [
            "Besitzt die jeweilige Region oder die Region KOD keinen Zugriff auf die hartcodierte VM-Klasse best effort extra small, bricht der Workflow vor oder während der Erstellung der Target Location mit Bereitstellungsfehlern (Failures) ab. Die Berechtigungsprüfung im System-Namespace muss daher zwingend vor allen operationalen Schritten auf Mandantenebene abgeschlossen sein.",
          ],
        },
        {
          heading: "3. Schritt-für-Schritt-Konfiguration: Credentials & Target Location",
          paragraphs: [
            "Nach der Bucket-Erstellung werden die vom Organisationsadministrator (Org Administrator) erzeugten Zugriffsschlüssel im VKS-Cluster-Management an den Zielstandort gebunden, wodurch das S3-kompatible Speichertier im VKS-Scope nutzbar wird:",
          ],
          code: {
            label: "Navigationspfad in der Konsole",
            content: "vSphere Kubernetes service cluster management > Credentials > Create > create target location",
          },
          bullets: [
            "1. Benutzeroberfläche öffnen: In der Verwaltungskonsole zum Bereich „vSphere Kubernetes service cluster management“ wechseln.",
            "2. Anmeldedaten (Credentials) hinterlegen: Die zuvor vom Org-Administrator erstellten Zugriffsparameter Key und Secret unter „Credentials“ eintragen und mit „Create“ speichern.",
            "3. Zielstandort einrichten: Über „create target location“ den Zielstandort für das erstellte Bucket festlegen, an das VKS-Management binden und das Provisioning abschließen.",
          ],
        },
        {
          heading: "4. Zusammenfassung und Best Practices",
          bullets: [
            "Strikte Prerequisite-Prüfung: Vorab verifizieren, dass primäre Region und Region KOD Zugriff auf die hartcodierte VM-Klasse best effort extra small haben.",
            "Einheitliche Speicherbasis: Das bei der Service-Instanziierung erzeugte global storage profile als Storage Class über alle Zielregionen hinweg nutzen.",
            "Sichere Bindung via Org-Admin Credentials: Für das Bucket-Management im VKS-Kontext Key und Secret des Organisationsadministrators sauber hinterlegen.",
            "Vollständiges Routing über Target Locations: Erst mit dem finalen Schritt „create target location“ ist das Bucket im vSphere Kubernetes service cluster management produktiv nutzbar.",
          ],
        },
      ],
      ctaLabel: "vSAN Object Store & VCF-Automation-Setup besprechen",
    },
    en: {
      title: "vSAN Object Store Setup and Provisioning in VCF Automation 9.1.2.0",
      category: "VMware & Storage",
      summary:
        "Practical setup guide for the vSAN Object Store Service in VCF Automation 9.1.2.0: required System Namespace prerequisites (hardcoded best effort extra small VM class and global storage profile) plus the 3-step VKS Target Location binding workflow.",
      highlights: [
        "Hardcoded control-plane requirement: Both the primary region and Region KOD must have access to the best effort extra small VM class in the System Namespace",
        "Storage foundation: The Object Store Service uses the global storage profile created during initial service deployment",
        "3-step VKS integration: Add Org Administrator Key & Secret under Credentials → complete create target location",
      ],
      sections: [
        {
          heading: "1. Overview of the vSAN Object Store Service",
          paragraphs: [
            "In modern enterprise architectures, delivering cloud-native object storage requires cleanly decoupling the control plane from consuming workloads. In VCF Automation 9.1.2.0, the System Namespace acts as the central control plane for the vSAN Object Store Service — bridging the underlying vSAN storage repository with Kubernetes.",
            "Operationally, the lifecycle splits into two phases: initial provider-level service deployment (which provisions a global storage profile across target regions) and tenant-side bucket provisioning within vSphere Kubernetes service cluster management (VKS). Aligning System Namespace resources upfront is essential to avoid provisioning failures.",
          ],
        },
        {
          heading: "2. System Namespace Prerequisites",
          paragraphs: [
            "Running the vSAN Object Store Service control-plane components in the System Namespace enforces strict compute and storage prerequisites:",
          ],
          bullets: [
            "Hardcoded VM class: The Object Store Service control plane hardcodes the best effort extra small VM class inside the System Namespace.",
            "Target region permissions: Both the primary region and Region KOD must explicitly have access to the best effort extra small VM class — otherwise instance allocation fails.",
            "Underlying storage class: The service transparently consumes the global storage profile automatically generated across target regions during initial service enablement.",
          ],
        },
        {
          heading: "Important Warning on Provisioning Failures",
          paragraphs: [
            "If either the target region or Region KOD lacks permission to use the hardcoded best effort extra small VM class, the workflow aborts with provisioning failures before or during Target Location creation. Always complete this System Namespace check before running tenant-level provisioning steps.",
          ],
        },
        {
          heading: "3. Step-by-Step Configuration: Credentials & Target Location",
          paragraphs: [
            "Once the bucket is created, bind the Org Administrator access keys to a Target Location in VKS cluster management so S3-compatible bucket storage becomes available in the VKS scope:",
          ],
          code: {
            label: "Console navigation path",
            content: "vSphere Kubernetes service cluster management > Credentials > Create > create target location",
          },
          bullets: [
            "1. Open VKS management: Navigate to “vSphere Kubernetes service cluster management” in the management console.",
            "2. Add credentials: Enter the Org Administrator Key and Secret under “Credentials” and click “Create”.",
            "3. Configure Target Location: Click “create target location” to bind the bucket to VKS management and complete provisioning.",
          ],
        },
        {
          heading: "4. Summary & Best Practices",
          bullets: [
            "Verify prerequisites first: Confirm both the primary region and Region KOD have access to the hardcoded best effort extra small VM class.",
            "Use a consistent storage policy: Rely on the automatically generated global storage profile across target regions.",
            "Bind securely via Org-Admin credentials: Store the Org Administrator Key and Secret accurately for VKS bucket access.",
            "Complete Target Location routing: The bucket only becomes operational inside VKS cluster management once “create target location” is finalized.",
          ],
        },
      ],
      ctaLabel: "Discuss vSAN Object Store & VCF Automation",
    },
  },
  {
    slug: "vmware-cloud-foundation-9-1-2-ztp-ulm-security",
    date: "2026-12-12",
    tags: ["VCF 9.1.2", "ULM", "Zero Touch Provisioning", "Confidential Computing", "Memory Tiering"],
    ctaHref: "/#contact",
    ctaExternal: false,
    de: {
      title: "VMware Cloud Foundation 9.1.2: Das große Update – Zero Touch Provisioning, User-Level Monitor (ULM) und Sicherheits-Innovationen",
      category: "VMware & Security",
      summary:
        "VCF 9.1.2 markiert einen zentralen Meilenstein der 9.1.x-Reihe: Neben Security-Fixes und der General Availability (GA) des GitOps Service bündelt die Plattform den Hypervisor-Wandel zum User-Level Monitor (ULM), Zero Touch Provisioning (ZTP), konsolidierte Fleet-Services, Confidential Computing und Memory Tiering.",
      highlights: [
        "ESXi-Paradigmenwechsel: User-Level Monitor (ULM) isoliert den Monitor als User-Mode-Prozess statt im privilegierten VMkernel",
        "Zero Touch Provisioning (ZTP) für Cluster, Brownfield-Import von vCenter/ESX 8.0 U3 & GitOps Service GA in VCF 9.1.2",
        "Praxiskritisch für Admins: Memory Tiering (DRAM × Ratio, KB 449016), Mixed-Tenancy-Reihenfolge & vVols-Ablöse vor dem Upgrade",
      ],
      sections: [
        {
          heading: "1. Einleitung: VCF 9.1.2 auf einen Blick",
          paragraphs: [
            "Die Version 9.1.2 markiert einen zentralen Meilenstein in der VCF-9.1.x-Evolution. Während der initiale Hauptsprung von VMware Cloud Foundation (VCF) 9.0 auf die Release-Reihe 9.1.x grundlegende Architekturanpassungen in Flottenverwaltung, Netzwerkstrukturen und Hypervisor-Sicherheit einführte, liefern Wartungsreleases wie VCF 9.1.2 gezielte Security-Fixes, operative Erleichterungen und die allgemeine Verfügbarkeit (General Availability, GA) neuer Kernfeatures wie des GitOps Service.",
          ],
          bullets: [
            "Paradigmenwechsel im ESXi-Hypervisor durch den Wechsel vom klassischen Virtual Machine Monitor (VMM) zum User-Level Monitor (ULM).",
            "Durchgehende Automatisierung von Infrastruktur-Deployments via Zero Touch Provisioning (ZTP) für Cluster.",
            "Konsolidierung der Management- & Flotten-Architektur, Weiterentwicklung von Confidential Computing & Memory Tiering sowie Optimierungen bei Netzwerk-Topologien, Zertifikaten und Lizenzierung.",
          ],
        },
        {
          heading: "2. Paradigmenwechsel im ESXi-Hypervisor: User-Level Monitor (ULM)",
          paragraphs: [
            "In VCF 9.1.x erfährt die ESXi-Architektur eine fundamentale Sicherheitstransformation: Der klassische Virtual Machine Monitor (VMM) wird durch den User-Level Monitor (ULM) abgelöst. Statt privilegiert im zentralen ESX-Kernel („Tresorraum“) zu laufen, arbeitet ULM als abgekapselter User-Mode-Prozess („externes Wachhäuschen“) mit strikt minimalen Rechten.",
            "Sicherheitsfazit: Maximale Reduzierung der Angriffsfläche — ein Ausbruch aus der Gast-VM kompromittiert dank des isolierten Adressraums nicht mehr den Host-Kernel, sondern bleibt strikt auf die einzelne VM-Prozessinstanz begrenzt.",
          ],
          table: {
            headers: ["Kriterium", "Klassischer VMM (bis 9.0)", "User-Level Monitor (ULM, ab 9.1)"],
            rows: [
              [
                "Ausführungskontext & Privilegien",
                "Läuft direkt und privilegiert im ESX-Kernel-Kontext des Hosts.",
                "Vollständige Neuimplementierung als isolierter User-Mode-Prozess mit minimalen Systemrechten.",
              ],
              [
                "Adressraum & Speicherzugriff",
                "Besitzt prinzipbedingt Zugriff auf den gesamten Kernel-Adressraum des Hosts und benachbarte Instanzen.",
                "Strikter, isolierter Adressraum: sieht weder Host-Geheimnisse noch den Arbeitsspeicher anderer VMs.",
              ],
              [
                "Sicherheitsrisiko bei Guest-Escape",
                "Ein erfolgreicher Exploit aus der Gast-VM kann im Worst Case den gesamten ESXi-Host kompromittieren.",
                "Eine Schwachstelle im Monitor beschränkt den Schaden strikt auf den abgekapselten Prozess dieser einen VM.",
              ],
            ],
          },
          code: {
            label: "Admin-Praxis · Aktiven ULM-Status per ESXi-CLI prüfen",
            content: "grep -i 'monitor' /vmfs/volumes/<datastore>/<vm-name>/vmware.log | head",
          },
        },
        {
          heading: "3. Automatisierte Infrastructure-Deployments: ZTP & Cluster-Management",
          bullets: [
            "Zero Touch Provisioning (ZTP) für Cluster: Vollautomatisiertes, regelbasiertes Rollout neuer vSphere-Cluster ohne manuelle Admin-Interaktion — verkürzt Hardware-Erweiterungen im Rechenzentrum deutlich.",
            "Import bestehender Infrastrukturen: Nativer Import bestehender vCenter 8.0 U3a- und ESX 8.0 U3-Instanzen als vollwertig verwaltete VI Workload Domain in die VCF-Flotte.",
            "Migrationspfade für Automatisierung: Dediziertes Migrationstool unterstützt die Überführung bestehender VMware Cloud Director (VCD)-Umgebungen nach VCF Automation.",
          ],
        },
        {
          heading: "4.1 Konsolidierte Management- & Flotten-Architektur + Identity Broker",
          paragraphs: [
            "VCF 9.1 löst die dedizierte Appliance-Struktur früherer Versionen auf: Fleet Lifecycle, Identity Broker, License Server und Log Management sind als konsolidierte VCF Management Services auf der ersten VCF-Instanz gebündelt. Für ressourcenbeschränkte Standorte kam in VCF 9.1.1 zusätzlich die Small-HA-Bereitstellungsoption hinzu.",
            "Der Embedded VCF Identity Broker läuft integriert im vCenter der Management Domain (abgesichert über vSphere HA und reguläre vCenter-Backups):",
          ],
          bullets: [
            "Provider / System-Org: Fest verdrahtet (hard-wired) über VCF SSO mit genau einem zentralen IdP-Mapping für Zonen, Regionen und mandantenübergreifende Netze.",
            "Organisation / Tenant: Dedizierte IdP-Anbindung pro Tenant (OIDC oder SAML 2.0 wie Entra ID / Okta) für strikte Mandantentrennung — im Enterprise-Betrieb idealerweise hybrid mit OIDC-Login plus AD/LDAP via SCIM/JIT für Gruppen-Provisioning.",
            "VKS / Kubernetes Integration: Ab VCF 9.1 delegiert der VMware vSphere Kubernetes Service (VKS) RBAC-Autorisierungen (RoleBindings) über OIDC-Gruppen-Claims direkt an den externen Identity Provider.",
          ],
        },
        {
          heading: "4.2 Confidential Computing & Memory Tiering",
          paragraphs: [
            "Zur Absicherung vertraulicher Daten während der Verarbeitung (Data in Use) unterstützt VCF 9.1.x nativ hardwarebasierte Trusted Execution Environments (TEEs): AMD SEV-SNP (ab AMD EPYC Milan, inkl. Integritätsschutz gegen Replay/Remapping) sowie Intel TDX (ab Intel Xeon 5. Generation, hardware-isolierte Trust Domains für CPU-Zustände und RAM).",
            "Auch das Memory Tiering (Kombination aus DRAM und schnellen NVMe-Medien) wird betrieblich einfacher — weder dedizierte RAID-Controller noch ein ESXi-Host-Reboot sind erforderlich. Zwei architektonische Betriebsparameter bleiben jedoch entscheidend:",
          ],
          bullets: [
            "Kapazitätsgrenze (DRAM × Ratio): Die nutzbare Gesamtkapazität ist strikt durch DRAM × Ratio begrenzt — größere NVMe-Laufwerke allein erhöhen den nutzbaren Speicher nicht, solange das Tiering-Verhältnis unverändert bleibt.",
            "Auslagerungsalgorithmus (Broadcom KB 449016): Die Verschiebung nach Tier 1 (NVMe) erfolgt nicht an einer starren DRAM-Schwelle, sondern dynamisch über Algorithmen zur Erkennung „kalter“ Speicherseiten.",
          ],
        },
        {
          heading: "4.3 Netzwerke, Lizenzierung, Zertifikate & VCF Automation",
          table: {
            headers: ["Themenbereich", "Architektonische Neuerungen & Spezifikationen in VCF 9.1.x / 9.1.2"],
            rows: [
              [
                "Netzwerk / VPC",
                "Mehrere Transit Gateways (CTGW/DTGW) und External Connections pro Tenant kombinierbar; NAT & Load Balancer ohne Edge-Cluster; ab VCF 9.1.1 VLAN-backed VPCs ohne Tunnel Endpoints (TEPs).",
              ],
              [
                "Lizenzierung",
                "Ab VCF 9.0 ersetzen Subscription-Lizenzdateien (vcf.broadcom.com) die alten 25-stelligen Schlüssel, gebunden auf vCenter-Ebene. Ein lokaler License Server in VCF Operations eliminiert den manuellen 180-Tage-Zyklus im Connected Mode; ab 9.1.1 inkl. IPv6, Lizenz-Dashboards und Schwellenwert-Alarmen.",
              ],
              [
                "Zertifikate",
                "Fleet-weite CA-Verwaltung, interne OpenSSL-CA direkt auf der VCF-Operations-Appliance sowie erweiterte Massen-Erneuerung für u. a. NSX Edge, Supervisor, AVI und HCX.",
              ],
              [
                "VCF Automation",
                "Mixed Tenancy (gemeinsame Nutzung von vCenter und Supervisor mit VPC für VM-Apps) — wichtig: die VM-Apps-Organisation muss zwingend zuerst konfiguriert werden! In VCF 9.1.2 erreicht der GitOps Service General Availability (GA).",
              ],
            ],
          },
        },
        {
          heading: "5. Fazit & Checkliste für Administratoren",
          paragraphs: [
            "VCF 9.1.x konsolidiert Kontroll- und Verwaltungsebenen und härtet die Private Cloud spürbar über ULM, Confidential Computing, GitOps und ZTP. Für Planung und Betrieb von VCF 9.1.2 empfehlen sich vier konkrete Schritte:",
          ],
          bullets: [
            "1. Release Notes & BOM abgleichen: Vor jedem Eingriff aktuelle Release Notes und Bill of Materials (BOM) der Zielversion prüfen.",
            "2. Storage-Migrationen vorab abschließen: Da vSphere Virtual Volumes (vVols) ab VCF 9.1 entfernt wurden, müssen bestehende vVols-Datenspeicher vorab auf vSAN, VMFS auf Fibre Channel oder NFS migriert werden.",
            "3. ULM-Monitormodus verifizieren: Nach dem Upgrade den aktiven User-Level-Monitor stichprobenartig in den vmware.log-Dateien per ESXi-CLI bestätigen.",
            "4. Compliance- & Drift-Automatisierung etablieren: VCF Operations und VMware Salt for VCF Components für proaktive Drift-Erkennung, automatisierte Zertifikatserneuerungen und laufendes Security Posture Management einsetzen.",
          ],
        },
      ],
      ctaLabel: "VCF-9.1.2-Upgrade & Architektur besprechen",
    },
    en: {
      title: "VMware Cloud Foundation 9.1.2: Zero Touch Provisioning, User-Level Monitor (ULM), and Security Innovations",
      category: "VMware & Security",
      summary:
        "VCF 9.1.2 marks a key milestone in the 9.1.x series: alongside targeted security fixes and General Availability (GA) of the GitOps Service, this generation brings the ESXi User-Level Monitor (ULM), cluster Zero Touch Provisioning (ZTP), consolidated fleet services, Confidential Computing, and NVMe Memory Tiering.",
      highlights: [
        "ESXi security shift: User-Level Monitor (ULM) isolates the VM monitor in user space instead of the privileged VMkernel",
        "Zero Touch Provisioning (ZTP) for clusters, native import of vCenter/ESX 8.0 U3 & GitOps Service GA in VCF 9.1.2",
        "Critical admin caveats: Memory Tiering (DRAM × Ratio, KB 449016), Mixed Tenancy setup order & pre-upgrade vVols removal",
      ],
      sections: [
        {
          heading: "1. VCF 9.1.2 at a Glance",
          paragraphs: [
            "While the jump from VMware Cloud Foundation (VCF) 9.0 to the 9.1.x line introduced foundational changes across fleet management, networking, and hypervisor security, maintenance releases like VCF 9.1.2 deliver focused security fixes, operational refinements, and General Availability (GA) for core features such as the GitOps Service.",
          ],
          bullets: [
            "ESXi hypervisor paradigm shift from the classic Virtual Machine Monitor (VMM) to the User-Level Monitor (ULM).",
            "End-to-end automated cluster rollouts via Zero Touch Provisioning (ZTP).",
            "Consolidated fleet management, Confidential Computing & NVMe Memory Tiering, plus major updates to VPC networking, certificate management, and subscription licensing.",
          ],
        },
        {
          heading: "2. ESXi Hypervisor Paradigm Shift: User-Level Monitor (ULM)",
          paragraphs: [
            "VCF 9.1.x transforms ESXi isolation by replacing the privileged kernel-space VMM with the User-Level Monitor (ULM), running each monitor as a least-privilege user-space process. Even if a vulnerability occurs inside a guest runtime, the blast radius stays strictly confined to that single VM process rather than exposing the host kernel.",
          ],
          table: {
            headers: ["Dimension", "Classic VMM (up to 9.0)", "User-Level Monitor (ULM, 9.1+)"],
            rows: [
              [
                "Execution Context & Privileges",
                "Runs privileged directly inside the ESXi host kernel context.",
                "Re-engineered as an isolated user-mode process with minimal privileges.",
              ],
              [
                "Address Space & Memory Access",
                "Has kernel-level visibility into host address space and neighboring VMs.",
                "Strictly isolated address space — no visibility into host secrets or neighboring VM memory.",
              ],
              [
                "Guest-Escape Risk",
                "A guest escape exploit can potentially compromise the entire ESXi host.",
                "Monitor vulnerabilities remain confined strictly to that single isolated VM process.",
              ],
            ],
          },
          code: {
            label: "Admin CLI · Verify active ULM monitor mode on an ESXi host",
            content: "grep -i 'monitor' /vmfs/volumes/<datastore>/<vm-name>/vmware.log | head",
          },
        },
        {
          heading: "3. Automated Deployments: Zero Touch Provisioning & Cluster Onboarding",
          bullets: [
            "Zero Touch Provisioning (ZTP) for clusters: Rule-based, fully automated deployment of new vSphere clusters without manual administrator intervention.",
            "Import existing infrastructure: Native import of existing vCenter 8.0 U3a and ESX 8.0 U3 environments as fully managed VI Workload Domains.",
            "Automation migration paths: Dedicated migration tooling helps enterprises transition from VMware Cloud Director (VCD) to VCF Automation.",
          ],
        },
        {
          heading: "4.1 Consolidated Fleet Management & Embedded Identity Broker",
          paragraphs: [
            "VCF 9.1 consolidates Fleet Lifecycle, Identity Broker, License Server, and Log Management into unified VCF Management Services on the initial VCF instance, complemented by a Small-HA deployment option introduced in VCF 9.1.1.",
            "The Embedded VCF Identity Broker runs inside the Management Domain vCenter (protected by vSphere HA and standard vCenter backups):",
          ],
          bullets: [
            "Provider / System Org: Hard-wired through VCF SSO with a single central IdP mapping for zones, regions, and cross-tenant networking.",
            "Tenant Organizations: Dedicated per-tenant IdP integration (OIDC or SAML 2.0 such as Entra ID or Okta) — best operated in hybrid mode combining OIDC login with AD/LDAP via SCIM/JIT for group provisioning.",
            "VKS / Kubernetes Integration: Starting with VCF 9.1, vSphere Kubernetes Service (VKS) delegates RBAC authorization directly to the external IdP via OIDC group claims.",
          ],
        },
        {
          heading: "4.2 Confidential Computing & Memory Tiering",
          paragraphs: [
            "To protect Data in Use, VCF 9.1.x natively supports hardware Trusted Execution Environments (TEEs): AMD SEV-SNP (AMD EPYC Milan+, with hardware replay/remapping integrity protection) and Intel TDX (5th Gen Intel Xeon+, hardware-isolated Trust Domains for CPU state and RAM).",
            "NVMe Memory Tiering no longer requires dedicated RAID controllers or an ESXi host reboot, though two operational rules are vital:",
          ],
          bullets: [
            "Usable capacity limit (DRAM × Ratio): Total usable memory is strictly bounded by DRAM × Ratio — adding larger NVMe drives does not expand usable capacity unless the tiering ratio is adjusted.",
            "Eviction mechanics (Broadcom KB 449016): Moving pages to Tier 1 (NVMe) is driven dynamically by cold-page detection algorithms rather than a static DRAM utilization threshold.",
          ],
        },
        {
          heading: "4.3 Networking, Licensing, Certificates & VCF Automation",
          table: {
            headers: ["Area", "Architectural Highlights in VCF 9.1.x / 9.1.2"],
            rows: [
              [
                "Networking / VPC",
                "Multiple Transit Gateways (CTGW/DTGW) and External Connections per tenant; NAT & Load Balancers without requiring an Edge Cluster; VLAN-backed VPCs without TEPs starting in VCF 9.1.1.",
              ],
              [
                "Licensing",
                "Subscription license files from vcf.broadcom.com replace legacy 25-character keys at the vCenter level. A local License Server in VCF Operations removes the manual 180-day renewal cycle in connected mode; 9.1.1 adds IPv6, license dashboards, and threshold alerts.",
              ],
              [
                "Certificates",
                "Fleet-level CA management, an internal OpenSSL CA on the VCF Operations appliance, and expanded bulk certificate renewal across NSX Edge, Supervisor, AVI, and HCX.",
              ],
              [
                "VCF Automation",
                "Mixed Tenancy (shared vCenter and Supervisor with VPC for VM Apps) — critical sequence: the VM Apps organization must be configured first before creating shared infrastructure. In VCF 9.1.2, the GitOps Service reaches General Availability (GA).",
              ],
            ],
          },
        },
        {
          heading: "5. Administrator Checklist for VCF 9.1.2",
          bullets: [
            "1. Verify Release Notes & BOM: Always match target release notes and Bill of Materials (BOM) ahead of any change.",
            "2. Complete storage migrations first: Because vSphere Virtual Volumes (vVols) were removed in VCF 9.1, migrate existing vVols datastores to vSAN, VMFS on Fibre Channel, or NFS prior to upgrading.",
            "3. Verify ULM monitor mode post-upgrade: Spot-check active ULM status in VM vmware.log files via ESXi CLI.",
            "4. Automate compliance & drift control: Use VCF Operations and VMware Salt for VCF Components for proactive drift detection, automated certificate renewals, and continuous security posture management.",
          ],
        },
      ],
      ctaLabel: "Discuss VCF 9.1.2 Architecture & Upgrade",
    },
  },
  {
    slug: "vcf-9-evolution-der-virtuellen-maschine-ki-kubernetes",
    date: "2026-12-11",
    tags: ["VCF 9.x", "Kubernetes", "Confidential Computing", "Agentic AI", "GitOps"],
    audio: {
      src: "/audio/warum-ki-agenten-wieder-vms-brauchen.m4a",
      mimeType: "audio/mp4",
      duration: "22:26",
      titleDe: "Audio-Blog: Warum KI-Agenten wieder VMs brauchen",
      titleEn: "Audio Blog (German): Why AI Agents Need VMs Again",
      noteDe:
        "Kompakte Audio-Diskussion passend zum Artikel — direkt im Browser anhören oder herunterladen.",
      noteEn:
        "Companion German-language audio discussion for this article — listen directly in your browser or download.",
    },
    ctaHref: "/#contact",
    ctaExternal: false,
    de: {
      title: "Vom Ticket-System zum KI-Baustein: Die Evolution der Virtuellen Maschine in VCF 9.x und Kubernetes",
      category: "Cloud & Architektur",
      summary:
        "Virtuelle Maschinen wandeln sich in VMware Cloud Foundation (VCF) 9.x vom manuell verwalteten Ticket-Objekt zu einem deklarativen, hochisolierten Infrastruktur-Baustein für Private AI und Agentic AI — mit User-Level Monitor (ULM), Confidential Computing (AMD SEV-SNP / Intel TDX) und nativem GitOps.",
      highlights: [
        "User-Level Monitor (ULM) ab VCF 9.1: Standard-Monitor-Modus im User-Space statt privilegiertem VMkernel-VMM",
        "Confidential Computing (Data in Use): Hardware-Speicherisolation via AMD SEV-SNP (inkl. RMP) und Intel TDX",
        "Declarative & Sovereign Ops: VM Operator, KubeVM Service, Salt for VCF Components API (9.1.1) & GitOps Service (9.1.2)",
      ],
      sections: [
        {
          heading: "1. Einleitung: Der Paradigmenwechsel der Virtuellen Maschine",
          paragraphs: [
            "In der traditionellen IT-Infrastruktur war die Bereitstellung einer Virtuellen Maschine (VM) meist an langwierige Ticket-Systeme, manuelle Genehmigungsprozesse und administrative Interaktionen über grafische Benutzeroberflächen (UIs) gebunden. Im Zeitalter von Cloud-Native-Architekturen und souveränen Multi-Cloud-Plattformen vollzieht die VM jedoch einen fundamentalen Paradigmenwechsel: Sie wandelt sich von einem starren Verwaltungsobjekt zu einem deklarativen, API-gesteuerten und hochisolierten Infrastruktur-Baustein.",
            "Gerade im Kontext von Private AI und Agentic AI (KI-Agenten mit autonomer Entscheidungskompetenz) steigen die Anforderungen an Sicherheitsisolierung und operative Agilität drastisch. Virtuelle Maschinen sind im modernen vSphere- und Kubernetes-Ökosystem keineswegs ein Auslaufmodell oder ein Synonym für Legacy-Anwendungen. Vielmehr adaptieren sie in VMware Cloud Foundation (VCF) 9.x ein Pod-ähnliches Betriebsmodell: Sie verschmelzen die kompromisslose Isolation und Ausfallsicherheit des Hypervisors mit den deklarativen Lifecycle-Mechanismen containerisierter Umgebungen.",
          ],
        },
        {
          heading: "2. Architektonischer Wandel im ESXi-Hypervisor: Klassischer VMM vs. User-Level Monitor (ULM)",
          paragraphs: [
            "Ein zentraler Meilenstein in der Evolution von VMware Cloud Foundation ab Version 9.1 ist der tiefgreifende architektonische Umbau des Hypervisors. VMware löst die bisherige VMM-Architektur durch den neu entwickelten User-Level Monitor (ULM) ab. Ab VCF 9.1 ist der ULM als Standard-Monitor-Modus für alle VMs definiert und läutet eine Ära der Zero-Trust-Hypervisor-Architektur ein.",
            "Bisher lief der Virtual Machine Monitor (VMM) privilegiert direkt im Kontext des ESX-Kernels (VMkernel). Obwohl dies performant war, bedeutete es architektonisch eine große Trusted Computing Base (TCB): Bei einem theoretischen Ausbruch aus dem Gastsystem (Guest Escape via Zero-Day-Exploit) konnte ein Angreifer im schlimmsten Fall direkt Ring-0-Zugriff auf den Host-Kernel erlangen und sämtliche auf dem physischen Server befindlichen VMs und Geheimnisse kompromittieren.",
            "Der User-Level Monitor (ULM) bricht mit diesem monolithischen Prinzip und implementiert ein Sandboxing-Modell — vergleichbar mit einem dezentralen „externen Wachhäuschen“ vor dem Hauptgebäude. Der Monitor wird als strikt isolierter User-Mode-Prozess mit minimalen Privilegien ausgeführt. Durch diese TCB-Reduktion besitzt der ULM-Prozess keinerlei Einsicht in Host-Geheimnisse oder den Speicherbereich benachbarter VMs; ein potenzieller Guest Escape endet in der isolierten User-Space-Sandbox.",
          ],
          table: {
            headers: ["Merkmal", "Klassischer VMM (bis VCF 9.0)", "User-Level Monitor (ULM, ab VCF 9.1)"],
            rows: [
              [
                "Ausführungskontext",
                "Privilegiert direkt im ESX-Kernel-Kontext (Ring 0 / Kernel-Space).",
                "Komplett neu implementiert: Läuft als User-Mode-Prozess mit minimalen Rechten.",
              ],
              [
                "Adressraum & Isolation",
                "Zugriff auf den gesamten Kernel-Kontext und Adressraum des ESXi-Hosts.",
                "Strikte Adressraum-Isolation: Kein Zugriff auf Host-Geheimnisse oder Speicher anderer VMs.",
              ],
              [
                "TCB & Angriffsfläche",
                "Große Trusted Computing Base (TCB); Guest Escape kann den gesamten Host kompromittieren.",
                "Minimierte TCB; Schadensausmaß bleibt strikt auf den Prozess der einzelnen VM beschränkt.",
              ],
              [
                "Betriebsstandard",
                "Standard-Betriebsmodus bis VCF 9.0.",
                "Standard-Monitor-Modus für alle VMs ab VCF 9.1.",
              ],
            ],
          },
          code: {
            label: "ESXi-Host · Aktiven Monitor-Modus im VM-Logfile prüfen",
            content: "grep -i 'monitor' /vmfs/volumes/<datastore>/<vm-name>/vmware.log | head",
          },
        },
        {
          heading: "3. Hardware-seitige Sicherheitsisolierung für KI- & Agenten-Workloads (Confidential Computing)",
          paragraphs: [
            "Die Transformation der VM zum sicheren KI-Baustein erfordert Schutzmechanismen, die über klassische Software-Isolierung hinausgehen. Moderne Enterprise-Sicherheitsarchitekturen unterteilen den Datenschutz in drei Dimensionen: Data at Rest (vSAN Encryption / VM-Verschlüsselung), Data in Transit (TLS / IPsec) und Data in Use (Schutz aktiver Daten im Arbeitsspeicher während der Verarbeitung).",
            "Klassische VM-Verschlüsselung schützt Daten vor dem Schreiben auf den Speicher, lässt sie während der Ausführung im Host-Arbeitsspeicher jedoch unverschlüsselt. Hier setzt Confidential Computing an: Durch hardwarebasierte Trusted Execution Environments (TEEs) wird der Arbeitsspeicher der VM direkt auf Prozessor-Ebene kryptografisch abgesichert. Selbst wenn Hypervisor, Host-OS oder Cloud-Management kompromittiert sind, bleibt der Speicherinhalt der Confidential VM (CVM) geschützt — die Grundvoraussetzung für sensible Agentic-AI-, Private-AI-, Key-Management- und Datenbank-Workloads.",
          ],
          bullets: [
            "AMD SEV-SNP (Secure Encrypted Virtualization with Secure Nested Paging): Ab AMD EPYC Milan (4. Gen. EPYC / Genoa / Bergamo u. a.). Nutzt zusätzlich zur Speicherverschlüsselung eine Reverse Map Table (RMP), die hardwareseitig verhindert, dass der Hypervisor Speicherseiten manipuliert, liest, remappt oder Replay-Angriffe ausführt.",
            "Intel TDX (Trust Domain Extensions): Ab Intel Xeon 5. Generation (Emerald Rapids und neuer). Kapselt vertrauliche VMs in hardware-isolierte Trust Domains (TDs) und schützt Vertraulichkeit sowie Integrität von RAM und internen CPU-Registerzuständen.",
          ],
        },
        {
          heading: "4. Sovereign & Declarative Ops: VM API, Salt & GitOps",
          paragraphs: [
            "Der architektonische Wandel transformiert auch die operative Schnittstelle: Über den Open-Source VM Operator (Custom Resource Definitions / CRDs) und den nativen KubeVM Service in VCF/VVF werden VMs direkt über Kubernetes-Manifeste deklariert, gestartet und im Lifecycle verwaltet — genau wie Pods.",
          ],
          code: {
            label: "Kubernetes Manifest · VirtualMachine CRD (VM Operator / KubeVM Service)",
            content: `apiVersion: vmoperator.vmware.com/v1alpha1
kind: VirtualMachine
metadata:
  name: private-ai-agent-vm
  namespace: workload-domain-01
spec:
  className: best-effort-medium
  imageName: ubuntu-2404-vks-v1.30
  powerState: poweredOn
  storageClass: vsan-esa-default-policy
  networkInterfaces:
    - networkName: vpc-subnet-agentic-ai`,
          },
        },
        {
          heading: "VMware Salt for VCF Components API & GitOps (Push vs. Pull)",
          paragraphs: [
            "Mit VCF 9.1.1 wurde die VMware Salt for VCF Components API eingeführt: Während VMware Salt for Workloads das Konfigurationsmanagement im Gast-OS übernimmt, dient Salt for VCF Components der richtlinienbasierten Governance und Compliance der VCF-Infrastruktur-Komponenten selbst — vollständig programmatisch über REST-APIs steuerbar.",
            "Für das Lifecycle-Management deklarativer VM-Manifeste setzt sich das GitOps-Pull-Modell (z. B. Argo CD) gegenüber klassischen Push-Pipelines (z. B. Jenkins) durch. In VCF 9.1.2 ist der GitOps Service zudem als allgemein verfügbares (GA) Feature direkt in VCF Automation integriert.",
          ],
          bullets: [
            "Credential-Sicherheit: Beim Push-Modell braucht die externe CI-Engine Cluster-Schreibrechte; beim Pull-Modell verbleiben alle Secrets im Cluster — CI schreibt nur nach Git.",
            "Kontinuierliche Drift-Erkennung: Statt „Fire & Forget“ nach Job-Ende überwacht ein In-Cluster-Agent laufend den Soll-Zustand und erkennt Configuration Drift sofort.",
            "Auditierbarer Commit-Verlauf: Jede Infrastruktur-Änderung ist ein nachvollziehbarer Git-Commit inklusive Review und Zeitstempel.",
            "Verlässliche Rollbacks: Ein git revert oder argocd app rollback stellt den exakt verifizierten Zustand umgehend wieder her.",
          ],
        },
        {
          heading: "5. Fazit & Ausblick für IT-Architekten",
          paragraphs: [
            "Virtuelle Maschinen und Container bilden in VCF 9.x keine gegensätzlichen Silos mehr. Die VM etabliert sich als gleichberechtigter, hochsicherer und vollständig API-gesteuerter Baustein für moderne Multi-Cloud- und KI-Architekturen:",
          ],
          bullets: [
            "Sicherheitszentrierte Hypervisor-Evolution: Der User-Level Monitor (ULM) in VCF 9.1 minimiert die TCB und sperrt VM-Prozesse in strikte User-Space-Sandboxes ein.",
            "Hardware-gestützte Isolation für sensible Daten: Confidential Computing via AMD SEV-SNP (inkl. RMP) und Intel TDX schützt Data in Use direkt auf CPU-Ebene.",
            "Moderne Entwickler-Workflows: Mit VM Operator, KubeVM Service, Salt Components API und integriertem GitOps Service werden VMs deklarativ und auditierbar wie Kubernetes-Pods betrieben.",
          ],
        },
      ],
      ctaLabel: "VCF 9.x & Private-AI-Architektur besprechen",
    },
    en: {
      title: "From Ticket System to AI Building Block: The Evolution of the Virtual Machine in VCF 9.x and Kubernetes",
      category: "Cloud & Architecture",
      summary:
        "In VMware Cloud Foundation (VCF) 9.x, the virtual machine evolves from a manually ticketed asset into a declarative, API-driven, hardware-isolated building block for Private AI and Agentic AI — powered by User-Level Monitor (ULM), Confidential Computing (AMD SEV-SNP / Intel TDX), and native GitOps.",
      highlights: [
        "User-Level Monitor (ULM) from VCF 9.1: Default user-space monitor mode replacing the privileged VMkernel VMM",
        "Confidential Computing (Data in Use): Hardware memory isolation via AMD SEV-SNP (with RMP) and Intel TDX",
        "Declarative & Sovereign Ops: VM Operator, KubeVM Service, Salt for VCF Components API (9.1.1) & GitOps Service (9.1.2)",
      ],
      sections: [
        {
          heading: "1. Introduction: The Paradigm Shift of the Virtual Machine",
          paragraphs: [
            "In traditional IT infrastructure, provisioning a virtual machine (VM) meant slow ticket queues, manual approval gates, and click-driven UI workflows. In the era of cloud-native architectures and sovereign multi-cloud platforms, the VM is undergoing a fundamental shift: from a static administrative object to a declarative, API-driven, and strongly isolated infrastructure building block.",
            "With Private AI and Agentic AI (autonomous AI agents making operational decisions), requirements for security isolation and operational agility rise sharply. Far from being legacy technology, VMs in VMware Cloud Foundation (VCF) 9.x adopt a pod-like operating model — combining uncompromising hypervisor isolation with Kubernetes-native declarative lifecycle management.",
          ],
        },
        {
          heading: "2. ESXi Hypervisor Architecture Shift: Classic VMM vs. User-Level Monitor (ULM)",
          paragraphs: [
            "A defining milestone starting with VMware Cloud Foundation 9.1 is the architectural overhaul of the hypervisor itself. VMware replaces the traditional privileged VMM with the newly engineered User-Level Monitor (ULM), which becomes the default monitor mode for all VMs starting in VCF 9.1.",
            "Previously, the Virtual Machine Monitor (VMM) ran privileged inside the ESX kernel context (VMkernel). While fast, this created a large Trusted Computing Base (TCB): in a theoretical guest escape scenario via a zero-day exploit, an attacker could threaten Ring-0 host kernel isolation and neighboring workloads.",
            "ULM breaks with this monolithic model by introducing a user-space sandboxing architecture with minimal privileges. With a drastically reduced TCB, the monitor has no visibility into host secrets or neighboring VM memory — containing a potential runtime escape inside an isolated user-space sandbox.",
          ],
          table: {
            headers: ["Attribute", "Classic VMM (up to VCF 9.0)", "User-Level Monitor (ULM, VCF 9.1+)"],
            rows: [
              [
                "Execution Context",
                "Privileged directly inside the ESX kernel context (Ring 0 / kernel space).",
                "Re-engineered from scratch: runs as a least-privilege user-mode process.",
              ],
              [
                "Address Space & Isolation",
                "Access to the ESXi host kernel context and address space.",
                "Strict address-space isolation: no access to host secrets or neighboring VM memory.",
              ],
              [
                "TCB & Blast Radius",
                "Large Trusted Computing Base (TCB); guest escape can jeopardize the entire host.",
                "Minimized TCB; impact of vulnerabilities remains confined to the single VM process.",
              ],
              [
                "Default Mode",
                "Default operating mode through VCF 9.0.",
                "Default monitor mode for all VMs starting in VCF 9.1.",
              ],
            ],
          },
          code: {
            label: "ESXi Host · Verify active monitor mode in the VM log",
            content: "grep -i 'monitor' /vmfs/volumes/<datastore>/<vm-name>/vmware.log | head",
          },
        },
        {
          heading: "3. Hardware Security Isolation for AI & Agent Workloads (Confidential Computing)",
          paragraphs: [
            "Modern enterprise data protection spans three dimensions: Data at Rest (vSAN / VM encryption), Data in Transit (TLS / IPsec), and Data in Use (active memory during processing). Classic VM encryption protects disk writes but leaves active host RAM unencrypted.",
            "Confidential Computing closes this gap with hardware-backed Trusted Execution Environments (TEEs) that cryptographically isolate VM memory directly at the CPU level. Even if the hypervisor, host OS, or management plane is compromised, Confidential VM (CVM) memory remains protected — essential for Agentic AI, Private AI, key management, and sensitive databases.",
          ],
          bullets: [
            "AMD SEV-SNP (Secure Encrypted Virtualization with Secure Nested Paging): Supported on AMD EPYC Milan and newer (4th Gen EPYC / Genoa / Bergamo). Uses a hardware Reverse Map Table (RMP) to prevent the hypervisor from reading, tampering with, remapping, or replaying VM memory pages.",
            "Intel TDX (Trust Domain Extensions): Supported on 5th Gen Intel Xeon (Emerald Rapids) and newer. Encapsulates confidential VMs in hardware-isolated Trust Domains (TDs) protecting both RAM and internal CPU register state.",
          ],
        },
        {
          heading: "4. Sovereign & Declarative Ops: VM API, Salt & GitOps",
          paragraphs: [
            "Combining the open-source VM Operator (Kubernetes Custom Resource Definitions) with VCF's native KubeVM Service lets platform and DevOps teams declare, launch, and manage VMs right alongside containers using standard Kubernetes manifests:",
          ],
          code: {
            label: "Kubernetes Manifest · VirtualMachine CRD (VM Operator / KubeVM Service)",
            content: `apiVersion: vmoperator.vmware.com/v1alpha1
kind: VirtualMachine
metadata:
  name: private-ai-agent-vm
  namespace: workload-domain-01
spec:
  className: best-effort-medium
  imageName: ubuntu-2404-vks-v1.30
  powerState: poweredOn
  storageClass: vsan-esa-default-policy
  networkInterfaces:
    - networkName: vpc-subnet-agentic-ai`,
          },
        },
        {
          heading: "VMware Salt for VCF Components API & GitOps (Push vs. Pull)",
          paragraphs: [
            "VCF 9.1.1 introduces the VMware Salt for VCF Components API: unlike Salt for Workloads (guest OS configuration), Salt for VCF Components governs policy compliance across the VCF infrastructure components themselves via programmatic REST APIs.",
            "For declarative VM lifecycle management, the GitOps pull model (e.g., Argo CD) outperforms traditional push pipelines (e.g., Jenkins). Starting in VCF 9.1.2, the GitOps Service is integrated as a generally available (GA) capability directly inside VCF Automation.",
          ],
          bullets: [
            "Credential security: Push pipelines require cluster write credentials in external CI; pull agents keep secrets inside the cluster while CI only writes to Git.",
            "Continuous drift detection: In-cluster controllers continuously reconcile desired state and surface configuration drift immediately.",
            "Auditable commit history: Every infrastructure change becomes a reviewed, timestamped Git commit instead of scattered build logs.",
            "Reliable rollbacks: Running git revert or argocd app rollback restores a verified historical state cleanly.",
          ],
        },
        {
          heading: "5. Key Takeaways for IT Architects",
          paragraphs: [
            "In VCF 9.x, VMs and containers are no longer competing silos — the VM stands as a first-class, API-driven, hardware-isolated pillar for sovereign multi-cloud and AI architectures:",
          ],
          bullets: [
            "Security-first hypervisor evolution: User-Level Monitor (ULM) in VCF 9.1 minimizes the TCB and confines VM monitors to user-space sandboxes.",
            "Hardware-backed isolation for sensitive data: AMD SEV-SNP (with RMP) and Intel TDX protect Data in Use at the CPU boundary.",
            "Unified Kubernetes-native operations: VM Operator, KubeVM Service, Salt Components API, and integrated GitOps Service bring declarative, auditable lifecycle control to every VM.",
          ],
        },
      ],
      ctaLabel: "Discuss VCF 9.x & Private AI Architecture",
    },
  },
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
  {
    slug: "upgrade-vsphere-8-auf-vcf-9-brownfield-konvergenz",
    date: "2026-09-04",
    tags: ["vSphere 8.0", "VVF 9.0", "VCF 9.0", "vLCM", "Migration"],
    image: {
      src: "/blog/vsphere-8-to-vcf-9-architecture.png",
      altDe: "Architektur-Übersicht: Migration von vSphere 8.0 auf Broadcom VVF 9.0 / VCF 9.0 in 6 Schritten",
      altEn: "Architecture overview: 6-step migration from vSphere 8.0 to Broadcom VVF 9.0 / VCF 9.0",
      captionDe: "Quellarchitektur (vSphere 8.0) → 6-Schritte-Konvergenz über VCF Installer → Zielarchitektur (VVF/VCF 9.0)",
      captionEn: "Source architecture (vSphere 8.0) → 6-step convergence via VCF Installer → Target architecture (VVF/VCF 9.0)",
    },
    ctaHref: "/#contact",
    ctaExternal: false,
    de: {
      title: "Upgrade von vSphere 8.0 auf VVF / VCF 9.0: Der 6-Schritte-Brownfield-Leitfaden",
      category: "VMware & Migration",
      summary:
        "Bei der Migration bzw. Konvergenz einer bestehenden vSphere 8.0-Umgebung auf VMware vSphere Foundation (VVF) 9.0 oder VMware Cloud Foundation (VCF) 9.0 ist ein strikter Ablauf erforderlich — denn Version 9.0 erzwingt tiefgreifende Architekturvorgaben wie vLCM Image-Modus, VDS-Pflicht und die zentrale Orchestrierung über VCF Operations.",
      highlights: [
        "Zwingende Voraussetzungen: mind. vSphere 8.0 U1a (empfohlen 8.0 U3), reine VDS-Topologie, vLCM Image-Modus & aufgelöster ELM",
        "Geordneter Ablauf: vCenter 9.0 (Stage 1 & 2) → ESXi 9.0 Rolling Upgrade → VCF Installer Brownfield-Konvergenz",
        "Zentrale Fleet-Orchestrierung & Core-basierte Lizenzierung über VCF Operations",
      ],
      sections: [
        {
          heading: "1. Voraussetzungen & Cluster-Topologie anpassen",
          paragraphs: [
            "Die Quellumgebung muss vor Beginn zwingend für die Brownfield-Konvergenz vorbereitet werden:",
          ],
          bullets: [
            "Mindestversion: vCenter und ESXi müssen mindestens auf Version 8.0 Update 1a laufen (empfohlen ist 8.0 U3).",
            "Netzwerk: Alle Standard vSwitches (VSS) auflösen. Sämtliche Portgruppen und VMkernel-Adapter müssen auf vSphere Distributed Switches (VDS) migriert sein.",
            "Lifecycle Management: Der Cluster muss vom Baseline-Modus (VUM) zwingend auf den vSphere Lifecycle Manager (vLCM) Image-Modus umgestellt sein.",
            "SSO & Identität: Enhanced Linked Mode (ELM) wird in Version 9 nicht mehr in der bisherigen Form unterstützt und muss vorab aufgelöst werden.",
          ],
        },
        {
          heading: "2. vCenter Server auf Version 9.0 aktualisieren (Stage 1 & Stage 2)",
          paragraphs: [
            "Das bestehende vCenter 8.0 wird vor der eigentlichen Stack-Integration aktualisiert:",
          ],
          bullets: [
            "Stage 1: Starten des vCenter 9.0 Installers (installer.exe / GUI) und Bereitstellung einer neuen vCenter Server Appliance (VCSA) 9.0 unter einer temporären IP-Adresse.",
            "Stage 2: Ausführen der Pre-Upgrade-Checks, Übertragen der Konfigurations- und Inventardaten aus der Quell-Appliance sowie automatische Übernahme der produktiven Netzwerkidentität (IP/FQDN).",
          ],
        },
        {
          heading: "3. ESXi-Hosts auf Version 9.0 heben (Rolling Upgrade)",
          paragraphs: [
            "Vor oder parallel zur Stack-Konvergenz müssen die Hypervisoren clusterweise aktualisiert werden:",
          ],
          bullets: [
            "Das ESXi 9.0 Software-Depot in die vCenter Image Library importieren.",
            "Dem Cluster das neue Ziel-Image zuweisen, den Pre-Check durchführen und die Hosts nacheinander über vLCM in den Wartungsmodus versetzen und aktualisieren.",
          ],
        },
        {
          heading: "4. VCF Installer Appliance bereitstellen (Brownfield-Konvergenz)",
          paragraphs: [
            "Für das Onboarding in VVF bzw. VCF wird das zentrale Deployment-Tool aufgesetzt:",
          ],
          bullets: [
            "Die VCF/SDDC Manager Appliance OVA im vCenter deployen (diese startet initial im Installer-Modus).",
            "Notwendige Binärpakete über das Broadcom Online Depot oder ein lokales Offline-Depot bereitstellen.",
            "Den Installationsassistenten öffnen und die Option „Existing vCenter“ (Brownfield / Converge) wählen.",
          ],
        },
        {
          heading: "5. Management-Stack ausrollen & validieren",
          paragraphs: [
            "Der automatisierte Workflow bindet die bestehende Umgebung nahtlos in den neuen Management-Stack ein:",
          ],
          bullets: [
            "VCF Operations: Dimensionierung und Parameter für die VCF Operations Appliance festlegen — sie dient in VVF/VCF 9 als zentrale Verwaltungs- und Lizenzierungsinstanz.",
            "NSX / Management: Je nach Edition (VVF vs. VCF) werden NSX-Komponenten und Management-Services automatisiert ausgerollt bzw. registriert.",
            "Pre-Validation starten, Validierungsfehler (z. B. MTU-Diskrepanzen, Zertifikate, DNS-PTR-Einträge) beheben und den Rollout ausführen.",
          ],
        },
        {
          heading: "6. Post-Konfiguration & Lizenzierung",
          bullets: [
            "VVF/VCF 9.0 Core-basierte Abonnement-Lizenzen in VCF Operations bzw. vCenter zuweisen.",
            "Backups der neuen Management-Appliances (VCSA, VCF Operations, ggf. SDDC Manager / NSX) konfigurieren und eine abschließende Funktionsprüfung der Workloads durchführen.",
          ],
        },
      ],
      ctaLabel: "vSphere-8-auf-VCF-9-Migration planen",
    },
    en: {
      title: "Upgrading vSphere 8.0 to VVF / VCF 9.0: The 6-Step Brownfield Convergence Guide",
      category: "VMware & Migration",
      summary:
        "Migrating and converging an existing vSphere 8.0 environment to VMware vSphere Foundation (VVF) 9.0 or VMware Cloud Foundation (VCF) 9.0 requires a strict sequence — version 9.0 mandates image-based vLCM lifecycle management, full VDS adoption, and centralized orchestration via VCF Operations.",
      highlights: [
        "Mandatory prerequisites: vSphere 8.0 U1a+ (8.0 U3 recommended), VDS-only networking, vLCM Image Mode & dissolved ELM",
        "Ordered upgrade path: vCenter 9.0 (Stage 1 & 2) → ESXi 9.0 rolling upgrade → VCF Installer brownfield convergence",
        "Centralized fleet orchestration and core-based subscription licensing via VCF Operations",
      ],
      sections: [
        {
          heading: "1. Prerequisites & Cluster Topology Preparation",
          paragraphs: [
            "Before starting, verify and prepare the source environment for brownfield convergence:",
          ],
          bullets: [
            "Minimum version: Both vCenter and ESXi must run at least 8.0 Update 1a (8.0 U3 recommended).",
            "Networking: Remove all Standard vSwitches (VSS). Every port group and VMkernel adapter must be migrated to vSphere Distributed Switches (VDS).",
            "Lifecycle Management: Clusters must transition from legacy baselines (VUM) to vSphere Lifecycle Manager (vLCM) Image Mode.",
            "SSO & Identity: Enhanced Linked Mode (ELM) is no longer supported in its legacy form in version 9 and must be dissolved beforehand.",
          ],
        },
        {
          heading: "2. Upgrade vCenter Server to Version 9.0 (Stage 1 & Stage 2)",
          paragraphs: [
            "Upgrade the existing vCenter 8.0 appliance prior to stack integration:",
          ],
          bullets: [
            "Stage 1: Launch the vCenter 9.0 Installer and deploy a new vCenter Server Appliance (VCSA) 9.0 using a temporary IP address.",
            "Stage 2: Run pre-upgrade checks, migrate configuration and inventory data from the source appliance, and automatically assume the production network identity (IP/FQDN).",
          ],
        },
        {
          heading: "3. Upgrade ESXi Hosts to Version 9.0 (Cluster Rolling Upgrade)",
          paragraphs: [
            "Before or alongside stack convergence, upgrade the cluster hypervisors:",
          ],
          bullets: [
            "Import the ESXi 9.0 software depot into the vCenter Image Library.",
            "Assign the target image to the cluster, run pre-checks, and roll through the hosts sequentially via vLCM maintenance mode.",
          ],
        },
        {
          heading: "4. Deploy the VCF Installer Appliance (Brownfield Convergence)",
          paragraphs: [
            "Set up the deployment appliance for VVF/VCF onboarding:",
          ],
          bullets: [
            "Deploy the VCF / SDDC Manager Appliance OVA in vCenter (it boots initially in Installer mode).",
            "Provide the required binary bundles via the Broadcom Online Depot or a local offline depot.",
            "Open the installation wizard and choose “Existing vCenter” (Brownfield / Converge).",
          ],
        },
        {
          heading: "5. Deploy & Validate the Management Stack",
          paragraphs: [
            "The automated workflow integrates the existing environment into the new management plane:",
          ],
          bullets: [
            "VCF Operations: Define sizing and parameters for the VCF Operations Appliance — the central fleet management and licensing authority in VVF/VCF 9.",
            "NSX / Management: Depending on edition (VVF vs. VCF), NSX components and management services are deployed or registered automatically.",
            "Run Pre-Validation, resolve any flagged issues (MTU mismatches, certificates, DNS PTR records), and execute the rollout.",
          ],
        },
        {
          heading: "6. Post-Configuration & Licensing",
          bullets: [
            "Assign VVF/VCF 9.0 core-based subscription licenses in VCF Operations / vCenter.",
            "Configure backups for the new management appliances (VCSA, VCF Operations, and SDDC Manager / NSX where applicable) and validate workload health.",
          ],
        },
      ],
      ctaLabel: "Plan Your vSphere 8 to VCF 9 Migration",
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

"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Link } from "@/i18n/routing";
import {
  FileText,
  Laptop,
  HardDrive,
  Cog,
  Shield,
  Lock,
  Users,
  RefreshCw,
  KeyRound,
  Server,
  Folder,
  ArrowRight,
  Download,
} from "lucide-react";
import { AiVmPictogram } from "@/components/AiVmPictogram";

const prototypeFiles = [
  {
    id: "ansible",
    name: "Ansible Hardening & Multi-User",
    filename: "ansible/ai-agent-vm.yml",
    language: "yaml",
    category: "ansible",
    icon: Shield,
    description:
      "Idempotentes Playbook für Ubuntu 22.04/24.04 (OCI/Hetzner) und Rocky Linux 9/10 (WIIT/myLoc): SSH-Härtung, Auto-Patching, IDS/IPS und isolierte AI-User.",
    securityNotes: [
      "SSH Key-Only + AllowTcpForwarding yes (Antigravity Remote-SSH)",
      "rpcbind (:111) & cockpit (:9090) deaktiviert und maskiert",
      "Auto-Patching: unattended-upgrades (03:30 Idle-Reboot) / dnf-automatic",
      "Isolierte User (chmod 0700), kein sudo & kein docker-Zugriff per Default",
    ],
    content: `---
- name: Private AI Agent VM – Hardening, Auto-Patching & Multi-User Isolation
  hosts: "{{ target_hosts | default('ai_vm') }}"
  become: true
  vars:
    target_hostname: ""
    swap_size_mb: 2048
    vm_swappiness: 10
    ssh_allow_tcp_forwarding: "yes"
    ssh_permit_root_login: "{{ 'no' if ansible_facts['os_family'] == 'Debian' else 'prohibit-password' }}"
    ubuntu_auto_reboot_time: "03:30"
    rocky_security_update_calendar: "Wed *-*-* 02:00:00 Europe/Vienna"
    ai_users: []
    # Beispiel:
    # - name: alice
    #   ssh_pubkey: "ssh-ed25519 AAAA... alice@firma.at"
    #   docker_access: false  # docker-Gruppe = Root-Äquivalent

  tasks:
    - name: Install SSH hardening drop-in (key-only, Remote-SSH preserved)
      ansible.builtin.copy:
        dest: /etc/ssh/sshd_config.d/01-hardening.conf
        mode: "0600"
        validate: "sshd -t -f %s"
        content: |
          PermitRootLogin {{ ssh_permit_root_login }}
          PasswordAuthentication no
          KbdInteractiveAuthentication no
          PubkeyAuthentication yes
          X11Forwarding no
          MaxAuthTries 4
          AllowTcpForwarding {{ ssh_allow_tcp_forwarding }}

    - name: Configure automatic security upgrades (Ubuntu)
      ansible.builtin.copy:
        dest: /etc/apt/apt.conf.d/51-auto-patch
        mode: "0644"
        content: |
          Unattended-Upgrade::Remove-Unused-Kernel-Packages "true";
          Unattended-Upgrade::Remove-Unused-Dependencies "true";
          Unattended-Upgrade::Automatic-Reboot "true";
          Unattended-Upgrade::Automatic-Reboot-WithUsers "false";
          Unattended-Upgrade::Automatic-Reboot-Time "{{ ubuntu_auto_reboot_time }}";
      when: ansible_facts['os_family'] == 'Debian'

    - name: Create isolated AI agent users (chmod 0700, no sudo/docker by default)
      ansible.builtin.user:
        name: "{{ item.name }}"
        shell: /bin/bash
        create_home: true
        groups: "{{ ['docker'] if (item.docker_access | default(false)) else [] }}"
        append: true
      loop: "{{ ai_users }}"`,
  },
  {
    id: "inventory",
    name: "Ansible Inventory",
    filename: "ansible/inventory.ini.example",
    language: "bash",
    category: "ansible",
    icon: Users,
    description:
      "Inventar-Vorlage für OCI-Demo-VMs und dedizierte EU-Kunden-VPS (1 VM pro Mandant).",
    securityNotes: [
      "1 dedizierte VM pro Kunde (echte Mandantentrennung)",
      "Multi-User-Liste deklarativ pro Host pflegbar",
      "Unterstützt Ubuntu (OCI/Hetzner) und Rocky Linux 9/10 (WIIT)",
    ],
    content: `[ai_vm]
oci-ai ansible_user=ubuntu

# Dedizierter EU-Kunden-VPS (Rocky Linux 10):
# kunde-ai-01 ansible_host=203.0.113.10 ansible_user=root

[ai_vm:vars]
# target_hostname=oci-ai
# ai_users=[{"name": "alice", "ssh_pubkey": "ssh-ed25519 AAAA... alice@firma.at", "docker_access": false}]`,
  },
  {
    id: "variables",
    name: "Terraform Variables",
    filename: "variables.tf",
    language: "hcl",
    category: "terraform",
    icon: FileText,
    description:
      "Parametrisiertes Terraform-Modul auf OCI Always Free Defaults (2 OCPUs, 12 GB RAM, 100 GB Block Volume).",
    securityNotes: [
      "provisioning_mode validiert ('ai-vm' oder 'coolify')",
      "Always-Free-konform: 2 OCPUs / 12 GB RAM / 150 GB Storage",
      "Sensible OCIDs und Keys strikt über terraform.tfvars",
    ],
    content: `variable "instance_display_name" {
  type    = string
  default = "oci-ai-vm"
}

variable "provisioning_mode" {
  type        = string
  default     = "ai-vm"
  description = "Provisioning profile: 'ai-vm' (AI Agent VM + Ansible) or 'coolify'"

  validation {
    condition     = contains(["ai-vm", "coolify"], var.provisioning_mode)
    error_message = "provisioning_mode must be 'ai-vm' or 'coolify'."
  }
}

variable "instance_shape" {
  type    = string
  default = "VM.Standard.A1.Flex"
}

variable "instance_ocpus" {
  type    = number
  default = 2
}

variable "instance_memory_gb" {
  type    = number
  default = 12
}

variable "docker_volume_size_gb" {
  type    = number
  default = 100
}`,
  },
  {
    id: "compute",
    name: "Compute & Cloud-Init",
    filename: "compute.tf",
    language: "hcl",
    category: "terraform",
    icon: Laptop,
    description:
      "Provisioniert die ARM64-VM in eu-frankfurt-1 und startet den AI-VM-Bootstrap via cloud-init.",
    securityNotes: [
      "SSH-Key-Injection beim ersten Boot (kein Passwort)",
      "Umschaltbar zwischen AI-VM-Bootstrap und PaaS-Profil",
      "Boot-Volume 50 GB getrennt vom 100-GB-Daten-Volume",
    ],
    content: `resource "oci_core_instance" "coolify_vm" {
  availability_domain = data.oci_identity_availability_domains.ads.availability_domains[0].name
  compartment_id      = var.compartment_ocid
  display_name        = var.instance_display_name
  shape               = var.instance_shape

  shape_config {
    ocpus         = var.instance_ocpus
    memory_in_gbs = var.instance_memory_gb
  }

  source_details {
    source_type             = "image"
    source_id               = data.oci_core_images.ubuntu.images[0].id
    boot_volume_size_in_gbs = 50
  }

  metadata = {
    ssh_authorized_keys = file(var.ssh_public_key_path)
    user_data = base64encode(
      var.provisioning_mode == "ai-vm"
      ? file("\${path.module}/scripts/init_ai_vm.sh")
      : templatefile("\${path.module}/scripts/install_coolify.sh", {
          docker_lv_size_gb = var.docker_lv_size_gb
        })
    )
  }
}`,
  },
  {
    id: "bootstrap",
    name: "AI-VM Cloud-Init Bootstrap",
    filename: "scripts/init_ai_vm.sh",
    language: "bash",
    category: "automation",
    icon: Cog,
    description:
      "Richtet 100-GB-LVM boot-sicher (nofail,_netdev) ein und konfiguriert Docker CE auf /mnt/docker.",
    securityNotes: [
      "Boot-sicheres fstab-Mount (defaults,noatime,nofail,_netdev)",
      "Docker Log-Rotation (10 MB × 3) & dedizierter Address-Pool",
      "Übergibt Härtung & Multi-User sauber an Ansible",
    ],
    content: `#!/bin/bash
set -euo pipefail

# LVM auf 100-GB-Block-Volume (100%FREE) & boot-sicher mounten
pvcreate -y "$DISK"
vgcreate docker-vg "$DISK"
lvcreate -y -l 100%FREE -n docker-lv docker-vg
mkfs.ext4 /dev/docker-vg/docker-lv
mkdir -p /mnt/docker
mount /dev/docker-vg/docker-lv /mnt/docker
echo "/dev/docker-vg/docker-lv  /mnt/docker  ext4  defaults,noatime,nofail,_netdev  0  2" >> /etc/fstab

# Docker CE mit data-root auf /mnt/docker konfigurieren
cat > /etc/docker/daemon.json <<'EOF'
{
  "data-root": "/mnt/docker",
  "log-driver": "json-file",
  "log-opts": { "max-size": "10m", "max-file": "3" },
  "default-address-pools": [{ "base": "10.0.0.0/8", "size": 24 }]
}
EOF
systemctl enable --now docker`,
  },
];

const categories = [
  { id: "all", label: "All", icon: Folder },
  { id: "ansible", label: "Ansible", icon: Shield },
  { id: "terraform", label: "Terraform", icon: HardDrive },
  { id: "automation", label: "Bootstrap", icon: Cog },
];

const securityLayers = [
  {
    icon: Server,
    title: "Dedizierte EU-VM pro Mandant",
    items: [
      "Keine gemeinsame VM zwischen Kunden (echte Isolation)",
      "EU-Rechenzentren (WIIT / Hetzner DE) für Produktivbetrieb",
      "OCI Always Free (2 OCPU / 12 GB) als Demo- & Pilot-Umgebung",
      "Reproduzierbar per Terraform / OpenTofu & Ansible",
    ],
  },
  {
    icon: Lock,
    title: "SSH & Remote-SSH Härtung",
    items: [
      "SSH Key-Only, Passwort-Auth & Root-Login deaktiviert",
      "AllowTcpForwarding für Antigravity Remote-SSH erhalten",
      "Fail2ban (Ubuntu) bzw. CrowdSec + nftables (Rocky 9/10)",
      "Minimale Angriffsfläche: nur Port 22 extern, rpcbind/cockpit maskiert",
    ],
  },
  {
    icon: Users,
    title: "Multi-User-Isolation",
    items: [
      "Eigener Linux-Account & SSH-Key pro Teammitglied",
      "Strikte chmod-0700-Home-Verzeichnisse für Secrets & .env",
      "Kein sudo und keine docker-Gruppe für Standard-Nutzer",
      "Kompatibel mit Antigravity, Claude Code & OpenAI Codex CLI",
    ],
  },
  {
    icon: RefreshCw,
    title: "Automatisches Patching",
    items: [
      "Tägliche Security-Patches (unattended-upgrades) oder wöchentlich (dnf-automatic)",
      "Automatische Kernel-Reboots nur im Wartungsfenster ohne aktive User",
      "Automatisches Aufräumen alter Kernel & ungenutzter Pakete",
      "Idempotenter Soll-Zustand jederzeit per Ansible überprüfbar",
    ],
  },
  {
    icon: HardDrive,
    title: "Storage, LVM & Swap",
    items: [
      "Getrenntes Daten-Volume (LVM ext4) für Docker & AI-Daten",
      "Boot-sichere Mount-Optionen (nofail,_netdev)",
      "2 GB Swapfile mit vm.swappiness=10 gegen Build-Spitzen",
      "Docker Log-Rotation (10 MB × 3) verhindert volllaufende Disks",
    ],
  },
  {
    icon: KeyRound,
    title: "BYOK, DSGVO & EU AI Act",
    items: [
      "Bring Your Own Key: direkte Kostenkontrolle beim Kunden",
      "Unterstützt EU-Endpoints (Vertex AI EU, Mistral, Zero-Retention APIs)",
      "Human-in-the-Loop-Leitplanken für schreibende Agent-Aktionen",
      "Übergabe inkl. AVV- & Unterauftragsverarbeiter-Checkliste",
    ],
  },
];

export default function AiAgentVmPage() {
  const [selectedFile, setSelectedFile] = useState(prototypeFiles[0]);
  const [activeCategory, setActiveCategory] = useState("all");
  const codeRef = useRef<HTMLElement>(null);

  const filteredFiles =
    activeCategory === "all"
      ? prototypeFiles
      : prototypeFiles.filter((f) => f.category === activeCategory);

  const handleDownloadAll = useCallback(() => {
    prototypeFiles.forEach((file) => {
      const blob = new Blob([file.content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.filename.split("/").pop() || file.filename;
      a.click();
      URL.revokeObjectURL(url);
    });
  }, []);

  useEffect(() => {
    const loadPrism = async () => {
      const Prism = (await import("prismjs")).default;
      // @ts-expect-error - prismjs components don't have type definitions
      await import("prismjs/components/prism-hcl.js");
      // @ts-expect-error - prismjs components don't have type definitions
      await import("prismjs/components/prism-bash.js");
      // @ts-expect-error - prismjs components don't have type definitions
      await import("prismjs/components/prism-yaml.js");
      // @ts-expect-error - prismjs themes don't have type definitions
      await import("prismjs/themes/prism-tomorrow.css");
      if (codeRef.current) Prism.highlightElement(codeRef.current);
    };
    loadPrism();
  }, [selectedFile]);

  const SelectedIcon = selectedFile.icon;

  return (
    <div className="min-h-screen bg-[var(--bg-color)] text-slate-200">
      <section className="container" style={{ paddingTop: "8rem", paddingBottom: "2.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          <AiVmPictogram size={60} label="Private AI-Agent VM Piktogramm" />
          <div style={{ flex: 1, minWidth: "260px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "0.25rem 0.75rem",
                borderRadius: "9999px",
                background: "rgba(125, 211, 192, 0.12)",
                border: "1px solid rgba(125, 211, 192, 0.3)",
                color: "var(--accent-teal)",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginBottom: "0.6rem",
              }}
            >
              Managed Service · Terraform + Ansible Prototyp
            </span>
            <h1 style={{ fontSize: "clamp(2rem, 4.5vw, 2.75rem)", marginBottom: "0.5rem" }}>
              Private <span className="gradient-text">AI-Agent VM</span>
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.08rem", maxWidth: "740px", lineHeight: 1.65 }}>
              Dedizierte, gehärtete Linux-VMs in der EU für autonome AI-Agenten und Coding-Workspaces —
              vollständig automatisiert mit Terraform &amp; Ansible, isolierten Multi-User-Accounts und BYOK.
            </p>
          </div>
        </div>

        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1.75rem" }}>
          <Link href="/tools/solution" className="btn glass">
            ← Zurück zu Lösungen
          </Link>
          <a href="/#contact" className="btn btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
            <span>Pilot-VM anfragen</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <button
            onClick={handleDownloadAll}
            className="btn glass"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", color: "var(--accent-teal)" }}
          >
            <Download size={16} aria-hidden="true" />
            <span>Blueprint herunterladen</span>
          </button>
        </div>
      </section>

      <section className="container" style={{ paddingTop: "1rem", paddingBottom: "4rem" }}>
        <h2 style={{ fontSize: "1.9rem", marginBottom: "1.75rem", color: "var(--accent-teal)" }}>
          Referenzarchitektur
        </h2>

        <div className="glass" style={{ padding: "2rem", marginBottom: "2.5rem" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1.25rem",
              alignItems: "stretch",
            }}
          >
            <div className="glass" style={{ padding: "1.4rem", borderColor: "rgba(91, 155, 213, 0.35)" }}>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", color: "var(--accent-blue)", marginBottom: "0.5rem" }}>
                01 · Zugriff
              </div>
              <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Team &amp; Clients</h3>
              <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
                Antigravity Remote-SSH, Claude Code CLI, Codex CLI oder Web-Workspace über SSH Key-Only (Port 22).
              </p>
            </div>

            <div className="glass" style={{ padding: "1.4rem", borderColor: "rgba(125, 211, 192, 0.4)" }}>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", color: "var(--accent-teal)", marginBottom: "0.5rem" }}>
                02 · Gehärteter EU-Host
              </div>
              <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Dedicated AI-Agent VM</h3>
              <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
                Firewall + CrowdSec/Fail2ban, Auto-Patching, isolierte <code className="text-xs">chmod 0700</code> User, Docker CE auf separatem LVM-Volume.
              </p>
            </div>

            <div className="glass" style={{ padding: "1.4rem", borderColor: "rgba(155, 143, 184, 0.4)" }}>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", color: "var(--accent-purple)", marginBottom: "0.5rem" }}>
                03 · Modelle (BYOK)
              </div>
              <h3 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>EU- &amp; Enterprise-LLMs</h3>
              <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.55 }}>
                Kunden-eigene API-Keys (Gemini / Vertex AI EU, Claude, OpenAI, Mistral oder lokale Embeddings) ohne Lock-in.
              </p>
            </div>
          </div>
        </div>

        <h2 style={{ fontSize: "1.9rem", marginBottom: "1.75rem", color: "var(--accent-teal)" }}>
          Sicherheits- &amp; Betriebs-Kontrollen
        </h2>
        <div className="grid grid-2">
          {securityLayers.map((layer, i) => {
            const Icon = layer.icon;
            return (
              <div key={layer.title} className="glass" style={{ padding: "2rem", borderRadius: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.9rem", marginBottom: "1rem" }}>
                  <div style={{ color: "var(--accent-teal)" }} aria-hidden="true">
                    <Icon size={28} strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: "1.2rem", color: "var(--text-primary)" }}>{layer.title}</h3>
                    <p style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-secondary)" }}>
                      Control Layer 0{i + 1}
                    </p>
                  </div>
                </div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {layer.items.map((item) => (
                    <li key={item} style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="container" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "3.5rem", paddingBottom: "5rem" }}>
        <h2 style={{ fontSize: "1.9rem", marginBottom: "1.5rem", color: "var(--accent-teal)" }}>
          Terraform &amp; Ansible Prototyp-Code
        </h2>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.5rem" }}>
          {categories.map((cat) => {
            const CatIcon = cat.icon;
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.45rem 0.9rem",
                  borderRadius: "8px",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  cursor: "pointer",
                  border: active ? "1px solid var(--accent-teal)" : "1px solid rgba(255,255,255,0.1)",
                  background: active ? "rgba(125, 211, 192, 0.16)" : "rgba(255,255,255,0.04)",
                  color: active ? "var(--text-primary)" : "var(--text-secondary)",
                }}
              >
                <CatIcon size={15} aria-hidden="true" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-2" style={{ marginBottom: "1.75rem" }}>
          {filteredFiles.map((file) => {
            const FileIcon = file.icon;
            const active = selectedFile.id === file.id;
            return (
              <button
                key={file.id}
                onClick={() => setSelectedFile(file)}
                className="glass"
                style={{
                  textAlign: "left",
                  padding: "1.25rem",
                  cursor: "pointer",
                  borderColor: active ? "var(--accent-teal)" : "var(--glass-border)",
                  background: active ? "rgba(125, 211, 192, 0.1)" : "var(--glass-bg)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <FileIcon size={22} style={{ color: active ? "var(--accent-teal)" : "var(--accent-blue)", flexShrink: 0 }} aria-hidden="true" />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text-primary)" }}>{file.name}</div>
                    <div style={{ fontSize: "0.78rem", fontFamily: "monospace", color: "var(--text-secondary)" }}>{file.filename}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="glass" style={{ padding: "1.5rem", marginBottom: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.5rem" }}>
            <SelectedIcon size={22} style={{ color: "var(--accent-teal)" }} aria-hidden="true" />
            <h3 style={{ fontSize: "1.2rem", color: "var(--text-primary)" }}>{selectedFile.name}</h3>
            <code style={{ fontSize: "0.78rem", padding: "0.2rem 0.5rem", borderRadius: "6px", background: "rgba(91, 155, 213, 0.15)", color: "var(--accent-blue)" }}>
              {selectedFile.filename}
            </code>
          </div>
          <p style={{ fontSize: "0.92rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>{selectedFile.description}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "0.5rem" }}>
            {selectedFile.securityNotes.map((note) => (
              <div key={note} style={{ fontSize: "0.84rem", color: "var(--accent-teal)" }}>
                ✓ <span style={{ color: "var(--text-primary)" }}>{note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass" style={{ overflow: "hidden" }}>
          <div
            style={{
              padding: "0.65rem 1.25rem",
              borderBottom: "1px solid var(--glass-border)",
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.78rem",
              color: "var(--text-secondary)",
              fontFamily: "monospace",
            }}
          >
            <span>{selectedFile.filename}</span>
            <span>{selectedFile.language.toUpperCase()}</span>
          </div>
          <pre style={{ background: "var(--bg-color)", margin: 0, padding: "1.5rem", overflowX: "auto" }}>
            <code ref={codeRef} className={`language-${selectedFile.language}`}>
              {selectedFile.content}
            </code>
          </pre>
        </div>
      </section>
    </div>
  );
}

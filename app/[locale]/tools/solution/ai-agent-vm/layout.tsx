import { buildMetadata } from "@/components/MetaTags";

export const metadata = buildMetadata({
  title: "Private AI-Agent VM – Terraform & Ansible Blueprint",
  description:
    "Dedizierte, gehärtete AI-Agent-VM in der EU via Terraform & Ansible: SSH Key-Only, Auto-Patching, LVM-Storage, Multi-User-Isolation und BYOK für Antigravity, Claude Code & Codex.",
  canonical: "/tools/solution/ai-agent-vm",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

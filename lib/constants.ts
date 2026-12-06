export const SITE_NAME = "Listvero";
export const SITE_URL = "https://www.listvero.com";
export const SITE_HOST = "www.listvero.com";
export const SITE_DESCRIPTION =
  "Expert reviews of open-source GitHub tools for Windows domain sysadmins—Active Directory, GPO, PowerShell, monitoring, and security.";
export const SITE_TAGLINE =
  "Open-source tools for corporate Windows domains—reviewed like a sysadmin would.";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/brand/listvero-og-editorial-placeholder.jpg`;
export const POSTS_PER_PAGE = 12;
export const INDEXNOW_KEY = "261c5592f26132551a4dfef58396d510";

export const CATEGORIES = [
  { slug: "active-directory", name: "Active Directory", description: "LDAP, AD health, and identity tooling." },
  { slug: "group-policy", name: "Group Policy", description: "GPO deployment and management." },
  { slug: "powershell", name: "PowerShell", description: "Modules and automation for Windows." },
  { slug: "remote-access", name: "Remote Access", description: "Remote support and unattended access." },
  { slug: "monitoring", name: "Monitoring", description: "Uptime, metrics, and alerting." },
  { slug: "inventory-asset-management", name: "Inventory & Assets", description: "CMDB, hardware, and software inventory." },
  { slug: "patching-deployment", name: "Patching & Deployment", description: "Updates, packages, and software delivery." },
  { slug: "security-hardening", name: "Security & Hardening", description: "Hardening, auditing, and threat detection." },
  { slug: "backup-recovery", name: "Backup & Recovery", description: "Backup tools relevant to Windows estates." },
  { slug: "logging-siem", name: "Logging & SIEM", description: "Log collection, SIEM, and detection." },
  { slug: "networking", name: "Networking", description: "Network discovery and domain connectivity." },
  { slug: "troubleshooting", name: "Troubleshooting", description: "Diagnostics for Windows and AD issues." },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];
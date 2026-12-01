import { ogImageResponse } from "@/lib/og";

export const alt = "Listvero";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogImageResponse({
    title: "Open-source tools for Windows domain sysadmins",
    subtitle: "Expert GitHub reviews for AD, GPO, PowerShell, and security teams.",
  });
}
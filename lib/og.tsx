import { ImageResponse } from "next/og";

export function ogImageResponse({
  title,
  subtitle,
  badge,
}: {
  title: string;
  subtitle?: string;
  badge?: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #064e3b 0%, #0f172a 55%, #09090b 100%)",
          color: "white",
          padding: 64,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "#059669",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            LV
          </div>
          <span style={{ fontSize: 28, fontWeight: 600 }}>Listvero</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {badge ? (
            <div
              style={{
                display: "flex",
                fontSize: 22,
                color: "#6ee7b7",
                marginBottom: 12,
                textTransform: "uppercase",
                letterSpacing: 2,
              }}
            >
              {badge}
            </div>
          ) : null}
          <div style={{ display: "flex", fontSize: 56, fontWeight: 700, lineHeight: 1.15, maxWidth: 1000 }}>
            {title}
          </div>
          {subtitle ? (
            <div style={{ display: "flex", fontSize: 26, color: "#d4d4d8", marginTop: 20, maxWidth: 900 }}>
              {subtitle}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#a1a1aa" }}>listvero.com</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
import { ImageResponse } from "next/og";
import { getDictionary } from "@/content";
import type { Locale } from "@/lib/i18n";

/** Text-based branded social image (1200×630). No photos or logos. */
export function socialImage(locale: Locale) {
  const t = getDictionary(locale);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#13233a",
          color: "#f8f5ef",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>
          {t.common.brand}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            {t.home.h1}
          </div>
          <div style={{ display: "flex", width: 120, height: 6, background: "#9fdad3" }} />
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#c9d2de" }}>
          {t.common.footerLocation}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}

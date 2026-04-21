import { ImageResponse } from "next/og"
import { brandMarkDataUrl } from "@/lib/brand-mark"
import { SITE_NAME, SITE_TITLE } from "@/lib/site-metadata"

export const alt = SITE_TITLE
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  const src = brandMarkDataUrl()
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#ffffff",
          backgroundImage:
            "linear-gradient(to right, rgba(37,37,40,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,37,40,0.05) 1px, transparent 1px)",
          backgroundSize: "160px 160px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <img src={src} width={92} height={92} alt="" />
          <div
            style={{
              fontSize: 84,
              fontWeight: 500,
              color: "#111114",
              fontFamily:
                'system-ui, -apple-system, "Segoe UI", Inter, sans-serif',
              letterSpacing: -1.5,
              lineHeight: 1,
            }}
          >
            {SITE_NAME}
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}

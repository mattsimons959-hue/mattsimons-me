import { ImageResponse } from "next/og"
import { brandMarkDataUrl } from "@/lib/brand-mark"
import { SITE_NAME, SITE_TITLE } from "@/lib/site-metadata"

const OG_TAGLINE =
  "Cyber Security Doctoral Candidate & AI Founder — human-centric AI security."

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
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#f5f6f8",
          padding: 48,
          gap: 28,
        }}
      >
        <img src={src} width={220} height={220} alt="" />
        <div
          style={{
            fontSize: 64,
            fontWeight: 500,
            color: "#252528",
            fontFamily: 'Georgia, "Times New Roman", serif',
            textAlign: "center",
            lineHeight: 1.15,
          }}
        >
          {SITE_NAME}
        </div>
        <div
          style={{
            fontSize: 30,
            color: "#5c5c62",
            fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
            textAlign: "center",
            maxWidth: 920,
            lineHeight: 1.35,
          }}
        >
          {OG_TAGLINE}
        </div>
      </div>
    ),
    { ...size }
  )
}

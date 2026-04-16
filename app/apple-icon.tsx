import { ImageResponse } from "next/og"
import { brandMarkDataUrl } from "@/lib/brand-mark"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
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
          background: "#f5f6f8",
        }}
      >
        <img src={src} width={128} height={128} alt="" />
      </div>
    ),
    { ...size }
  )
}

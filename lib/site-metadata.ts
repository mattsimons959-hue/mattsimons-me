import type { Metadata } from "next"

export const SITE_NAME = "Matt Simons"

export const SITE_TITLE =
  "Matt Simons | Cyber Security Doctoral Candidate & AI Founder"

export const SITE_DESCRIPTION =
  "Matt Simons is a Cyber Security Doctoral Candidate and AI Founder specializing in human-centric AI security solutions. Creator of AI Safe Cyber, AI Armory Defense, and AI for Carers."

/** Resolves absolute URLs for OG/Twitter; set `NEXT_PUBLIC_SITE_URL` in production. */
export function getMetadataBase(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null) ||
    "https://mattsimons.me"
  const trimmed = raw.replace(/\/$/, "")
  return new URL(trimmed)
}

export function buildOpenGraphTwitter(
  base: URL
): Pick<Metadata, "openGraph" | "twitter"> {
  const ogImageUrl = new URL("/opengraph-image", base).toString()
  return {
    openGraph: {
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      url: base.href,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: SITE_TITLE,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: [ogImageUrl],
    },
  }
}

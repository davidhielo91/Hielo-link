const DEFAULT_SITE_URL = "https://link.hieloco.de"

/** Public origin of the site, without trailing slash. Override with NEXT_PUBLIC_SITE_URL. */
export function getSiteUrl(raw: string | undefined = process.env.NEXT_PUBLIC_SITE_URL): string {
  const value = raw?.trim()
  if (!value) return DEFAULT_SITE_URL
  try {
    const url = new URL(value)
    if (url.protocol !== "https:" && url.protocol !== "http:") return DEFAULT_SITE_URL
    return url.origin
  } catch {
    return DEFAULT_SITE_URL
  }
}

import { describe, expect, it } from "vitest"
import { getSiteUrl } from "./site"

describe("getSiteUrl", () => {
  it("falls back to the default domain", () => {
    expect(getSiteUrl(undefined)).toBe("https://link.hieloco.de")
    expect(getSiteUrl("  ")).toBe("https://link.hieloco.de")
  })

  it("normalizes a configured URL to its origin", () => {
    expect(getSiteUrl("https://example.com/")).toBe("https://example.com")
    expect(getSiteUrl("https://example.com/path?x=1")).toBe("https://example.com")
  })

  it("ignores invalid or non-http values", () => {
    expect(getSiteUrl("not a url")).toBe("https://link.hieloco.de")
    expect(getSiteUrl("javascript:alert(1)")).toBe("https://link.hieloco.de")
  })
})

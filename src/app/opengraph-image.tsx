/* eslint-disable @next/next/no-img-element */

import { ImageResponse } from "next/og"
import { connection } from "next/server"
import { getSafeAvatarDataUrl } from "@/lib/avatar"
import { readData } from "@/lib/storage"

export const alt = "Perfil"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const FALLBACK = {
  name: "Hielo.link",
  bio: "Link in Bio personalizable",
  avatar: null as string | null,
  from: "#1e1b4b",
  to: "#7c3aed",
  text: "#ffffff",
}

export default async function OpengraphImage() {
  await connection()

  let data = FALLBACK
  try {
    const profile = await readData()
    data = {
      name: profile.name || FALLBACK.name,
      bio: profile.bio || FALLBACK.bio,
      avatar: getSafeAvatarDataUrl(profile.avatar),
      from: profile.theme.bgFrom || FALLBACK.from,
      to: profile.theme.bgTo || FALLBACK.to,
      text: profile.theme.textPrimary || FALLBACK.text,
    }
  } catch {
    // Fall back to the default card when profile storage is unavailable.
  }

  const response = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: 80,
          background: `linear-gradient(135deg, ${data.from}, ${data.to})`,
          color: data.text,
        }}
      >
        {data.avatar && (
          <img
            src={data.avatar}
            alt=""
            width="240"
            height="240"
            style={{ width: 240, height: 240, borderRadius: 120, objectFit: "cover" }}
          />
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 20, flex: 1 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>{data.name}</div>
          <div style={{ fontSize: 36, opacity: 0.85, lineHeight: 1.3 }}>
            {data.bio.slice(0, 140)}
          </div>
        </div>
      </div>
    ),
    size,
  )
  response.headers.set("Cache-Control", "public, max-age=0, s-maxage=300")
  return response
}

/* eslint-disable @next/next/no-img-element */

import { ImageResponse } from "next/og"
import { connection } from "next/server"
import { getSafeAvatarDataUrl } from "@/lib/avatar"
import { readData } from "@/lib/storage"

export const size = { width: 32, height: 32 }
export const contentType = "image/png"

function createIcon(avatar: string | null) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#7c3aed",
        }}
      >
        {avatar ? (
          <img
            src={avatar}
            alt=""
            width="32"
            height="32"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <div style={{ color: "white", fontSize: 20, fontWeight: 700 }}>H</div>
        )}
      </div>
    ),
    size,
  )
}

export default async function Icon() {
  await connection()

  let avatar: string | null = null

  try {
    avatar = getSafeAvatarDataUrl((await readData()).avatar)
  } catch {
    // The fallback icon remains available when profile storage is unavailable.
  }

  const response = createIcon(avatar)
  response.headers.set("Cache-Control", "no-store")
  return response
}

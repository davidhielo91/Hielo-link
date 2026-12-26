const MAX_AVATAR_DATA_URL_LENGTH = 3 * 1024 * 1024
const PNG_SIGNATURE = "iVBORw0KGgo"
const JPEG_SIGNATURE = "/9j/"

export function getSafeAvatarDataUrl(avatar: string | null): string | null {
  if (!avatar || avatar.length > MAX_AVATAR_DATA_URL_LENGTH) return null

  const match = /^data:image\/(png|jpeg);base64,([A-Za-z0-9+/]+={0,2})$/.exec(avatar)
  if (!match) return null

  const [, type, data] = match
  if (data.length % 4 !== 0) return null
  if (type === "png" && !data.startsWith(PNG_SIGNATURE)) return null
  if (type === "jpeg" && !data.startsWith(JPEG_SIGNATURE)) return null

  return avatar
}

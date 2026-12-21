// One year, sent on top-level navigations from other sites too, so a link into the app renders in the right zone.
export const COOKIE_ATTRIBUTES = '; Path=/; Max-Age=31536000; SameSite=Lax'

export function timeZoneCookie(name: string, timeZone: string, secure: boolean): string {
  return `${name}=${encodeURIComponent(timeZone)}${COOKIE_ATTRIBUTES}${secure ? '; Secure' : ''}`
}

export function cookieValue(header: string | undefined, name: string): string | undefined {
  if (!header) return undefined

  const nameLen = name.length
  const len = header.length
  let start = 0
  while (start < len) {
    let end = header.indexOf(';', start)
    if (end < 0) end = len
    let i = start
    while (i < end) {
      const c = header.charCodeAt(i)
      if (c !== 32 && (c < 9 || c > 13)) break
      i++
    }
    let j = end
    while (j > i) {
      const c = header.charCodeAt(j - 1)
      if (c !== 32 && (c < 9 || c > 13)) break
      j--
    }
    if (j - i > nameLen && header.charCodeAt(i + nameLen) === 61 && header.startsWith(name, i)) {
      let valStart = i + nameLen + 1
      let valEnd = j
      // RFC 6265 cookie-value may be a quoted-string; h3 stripped the quotes, so keep that behavior.
      if (valEnd - valStart >= 2 && header.charCodeAt(valStart) === 34 && header.charCodeAt(valEnd - 1) === 34) {
        valStart++
        valEnd--
      }
      const value = header.slice(valStart, valEnd)
      if (!value.includes('%')) return value
      try {
        return decodeURIComponent(value)
      } catch {
        return value
      }
    }
    start = end + 1
  }

  return undefined
}

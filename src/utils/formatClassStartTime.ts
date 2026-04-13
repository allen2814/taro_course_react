/**
 * 开课时间展示：如 `2025-09-26T19:03:22+08:00` → `2025-09-26 19:03`
 * 有完整日期段时按字面值截取，避免设备时区与接口东八区语义不一致。
 */
export function formatClassStartTimeForDisplay(raw: string): string {
  const s = (raw || '').trim()
  if (!s || s.startsWith('0001-')) return ''

  const m = s.match(/^(\d{4}-\d{2}-\d{2})[T\s](\d{2}:\d{2})(?::\d{2})?/)
  if (m) return `${m[1]} ${m[2]}`

  const t = Date.parse(s)
  if (!Number.isNaN(t)) {
    const d = new Date(t)
    const y = d.getFullYear()
    const mo = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const h = String(d.getHours()).padStart(2, '0')
    const mi = String(d.getMinutes()).padStart(2, '0')
    return `${y}-${mo}-${day} ${h}:${mi}`
  }

  return s
}

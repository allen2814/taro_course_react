import { getAuthSession } from '@/utils/authStorage'

/**
 * 登录 token 仅来自 `auth_session` JSON 中的 `token`（与 {@link getAuthSession} 一致）。
 */
export function getStoredToken(): string {
  const t = getAuthSession()?.token
  if (typeof t !== 'string') return ''
  return t.trim()
}

/** 供 `Taro.request` 的 `header` */
export function getAuthRequestHeaders(): Record<string, string> {
  const token = getStoredToken()
  if (!token) return {}
  const value = /^Bearer\s+/i.test(token) ? token : `Bearer ${token}`
  return { Authorization: value }
}

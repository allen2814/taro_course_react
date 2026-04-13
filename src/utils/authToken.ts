import Taro from '@tarojs/taro'

/** 与登录态写入保持一致 */
export const AUTH_TOKEN_STORAGE_KEY = 'token'

/**
 * 读取登录 token：优先浏览器 `localStorage`（H5），其次 Taro 存储；未登录返回空串（不再使用内置默认 JWT）。
 */
export function getStoredToken(): string {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY)
      if (raw != null && String(raw).trim() !== '') {
        return String(raw).trim()
      }
    }
  } catch {
    /* 无痕模式等 */
  }
  try {
    const v = Taro.getStorageSync(AUTH_TOKEN_STORAGE_KEY)
    if (v != null && String(v).trim() !== '') {
      return String(v).trim()
    }
  } catch {
    /* 忽略 */
  }
  return ''
}

/** 供 `Taro.request` 的 `header`（始终可带默认 token） */
export function getAuthRequestHeaders(): Record<string, string> {
  const token = getStoredToken()
  if (!token) return {}
  const value = /^Bearer\s+/i.test(token) ? token : `Bearer ${token}`
  return { Authorization: value }
}

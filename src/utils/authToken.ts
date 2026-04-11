import Taro from '@tarojs/taro'

/** 与登录态写入保持一致 */
export const AUTH_TOKEN_STORAGE_KEY = 'token'

/**
 * 本地未写入 token 时使用的默认 JWT（便于联调；上线后建议删除或改为仅开发环境生效）。
 */
export const DEFAULT_AUTH_TOKEN =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjaGFubmVsIjoiMSIsImV4cCI6MTgwNzQwODY3NSwiaWF0IjoxNzc1ODcyNjc1LCJ1c2VyaWQiOiI2MDI0Mzk3In0.WsIEAvXDscbWY4Bn5-zlD7Z1Mzn2GCh_ehSLMiaMqqA'

/**
 * 读取登录 token：优先浏览器 `localStorage`（H5），其次 Taro 存储；都没有则用 {@link DEFAULT_AUTH_TOKEN}。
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
  return DEFAULT_AUTH_TOKEN
}

/** 供 `Taro.request` 的 `header`（始终可带默认 token） */
export function getAuthRequestHeaders(): Record<string, string> {
  const token = getStoredToken()
  if (!token) return {}
  const value = /^Bearer\s+/i.test(token) ? token : `Bearer ${token}`
  return { Authorization: value }
}

import Taro from '@tarojs/taro'

import { AUTH_TOKEN_STORAGE_KEY } from '@/utils/authToken'

/** 与 Vue 模板项目一致：整段登录态 JSON */
export const AUTH_STORAGE_KEY = 'auth_session'

export type AuthSession = {
  token: string
  user_id: number
}

function coerceUserId(raw: unknown): number | null {
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw
  if (typeof raw === 'string' && raw.length > 0) {
    const n = Number(raw)
    return Number.isFinite(n) ? n : null
  }
  return null
}

const USER_ID_KEYS = ['user_id', 'id', 'userId', 'uid', 'userid', 'member_id', 'memberId'] as const

function pickUserIdFromRecord(o: Record<string, unknown>): number | null {
  for (const k of USER_ID_KEYS) {
    const v = o[k]
    const n = coerceUserId(v)
    if (n != null) return n
  }
  return null
}

function tryUserIdFromJwtToken(token: string): number | null {
  const parts = token.split('.')
  if (parts.length < 2) return null
  try {
    let b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    while (b64.length % 4) b64 += '='
    const decoded = typeof globalThis.atob === 'function' ? globalThis.atob(b64) : ''
    if (!decoded) return null
    const json = JSON.parse(decoded) as Record<string, unknown>
    for (const k of USER_ID_KEYS) {
      const n = coerceUserId(json[k])
      if (n != null) return n
    }
    return null
  } catch {
    return null
  }
}

function parseSession(raw: unknown): AuthSession | null {
  if (raw == null || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const tokenRaw = o.token ?? o.access_token
  if (typeof tokenRaw !== 'string' || tokenRaw.length === 0) return null
  let id =
    pickUserIdFromRecord(o) ??
    (() => {
      const nested = o.data
      if (nested != null && typeof nested === 'object') {
        return pickUserIdFromRecord(nested as Record<string, unknown>)
      }
      return null
    })()
  if (id == null) {
    const u = o.user
    if (u != null && typeof u === 'object') {
      id = pickUserIdFromRecord(u as Record<string, unknown>)
    }
  }
  if (id == null) id = tryUserIdFromJwtToken(tokenRaw)
  /* 仅有 token、无用户 id 时仍落库，供 Authorization 使用（user_id 占位 0） */
  if (id == null) return { token: tokenRaw, user_id: 0 }
  return { token: tokenRaw, user_id: id }
}

/** 与 Vue 项目 `normalizeLoginResponse` 一致；`data` 为空时仅用根级字段 */
export function normalizeLoginResponse(result: unknown): AuthSession | null {
  const direct = parseSession(result)
  if (direct) return direct
  if (result && typeof result === 'object' && 'data' in result) {
    const data = (result as { data: unknown }).data
    if (data != null && typeof data === 'object') return parseSession(data)
  }
  return null
}

function syncPlainTokenForLegacyRequests(token: string) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token)
    }
  } catch {
    /* 忽略 */
  }
  try {
    Taro.setStorageSync(AUTH_TOKEN_STORAGE_KEY, token)
  } catch {
    /* 忽略 */
  }
}

export function saveAuthSession(session: AuthSession) {
  const payload = JSON.stringify(session)
  if (process.env.TARO_ENV === 'h5') {
    try {
      globalThis.localStorage?.setItem(AUTH_STORAGE_KEY, payload)
    } catch {
      /* 忽略 */
    }
  } else {
    try {
      Taro.setStorageSync(AUTH_STORAGE_KEY, payload)
    } catch {
      /* 忽略 */
    }
  }
  syncPlainTokenForLegacyRequests(session.token)
}

export function getAuthSession(): AuthSession | null {
  try {
    let raw: string | undefined
    if (process.env.TARO_ENV === 'h5') {
      raw = globalThis.localStorage?.getItem(AUTH_STORAGE_KEY) ?? undefined
    } else {
      raw = Taro.getStorageSync(AUTH_STORAGE_KEY) as string | undefined
    }
    if (raw == null || raw === '') return null
    return parseSession(JSON.parse(raw) as unknown)
  } catch {
    return null
  }
}

export function hasAuthToken(): boolean {
  return Boolean(getAuthSession()?.token)
}

export function clearAuthSession() {
  if (process.env.TARO_ENV === 'h5') {
    try {
      globalThis.localStorage?.removeItem(AUTH_STORAGE_KEY)
      globalThis.localStorage?.removeItem(AUTH_TOKEN_STORAGE_KEY)
    } catch {
      /* 忽略 */
    }
  } else {
    try {
      Taro.removeStorageSync(AUTH_STORAGE_KEY)
      Taro.removeStorageSync(AUTH_TOKEN_STORAGE_KEY)
    } catch {
      /* 忽略 */
    }
  }
}

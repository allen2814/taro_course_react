/** 环境与 API 配置 */
export const API_BASE = (process.env.TARO_APP_API_BASE || '').replace(/\/$/, '')

export const API_CONFIG = {
  baseURL: API_BASE,
  timeout: 15000,
} as const

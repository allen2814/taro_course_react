import Taro from '@tarojs/taro'

import { getApiBaseUrl } from '@/config/apiBase'
import type { AuthSession } from '@/utils/authStorage'

/** 与 Vue 项目 axios 拦截器对 `{ code, data }` 的解包规则一致 */
function unwrapServicePayload(payload: unknown): unknown {
  if (payload != null && typeof payload === 'object' && 'code' in payload) {
    const o = payload as Record<string, unknown>
    const c = String(o.code)
    if (c === '0' || c === '200') {
      return 'data' in o ? o.data : payload
    }
    return null
  }
  return payload
}

/**
 * 登录接口返回 token 并执行 `saveAuthSession` 之后调用（与 taro-template-vue-main 一致）。
 * 当前仓库未接用户资料落库，仅请求 `/user/info/{user_id}` 以对齐「拉取用户信息」语义。
 */
export async function refreshUserProfileAfterLoginSession(session: AuthSession): Promise<boolean> {
  const base = getApiBaseUrl().replace(/\/$/, '')
  if (!base) return false
  try {
    const res = await Taro.request<unknown>({
      url: `${base}/user/info/${session.user_id}`,
      method: 'GET',
      header: { Authorization: `Bearer ${session.token}` },
    })
    if (res.statusCode != null && res.statusCode !== 200) return false
    const body = unwrapServicePayload(res.data)
    return body != null
  } catch {
    return false
  }
}

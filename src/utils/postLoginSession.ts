import type { AuthSession } from '@/utils/authStorage'
import { httpRequest } from '@/utils/httpClient'

/**
 * 登录接口返回 token 并执行 `saveAuthSession` 之后调用（与 taro-template-vue-main 一致）。
 * 当前仓库未接用户资料落库，仅请求 `/user/info/{user_id}` 以对齐「拉取用户信息」语义。
 */
export async function refreshUserProfileAfterLoginSession(session: AuthSession): Promise<boolean> {
  if (!session.user_id) return false
  try {
    const { data } = await httpRequest({
      url: `/user/info/${session.user_id}`,
      method: 'GET',
      auth: false,
      header: { Authorization: `Bearer ${session.token}` },
    })
    return data != null
  } catch {
    return false
  }
}

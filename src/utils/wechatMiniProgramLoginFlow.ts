/**
 * 微信小程序登录两阶段逻辑。
 * 阶段一：`POST /login`，JSON `{ code }` → 返回 `token`、`needPhone`、`bindToken`。
 * 阶段二：`token` 为空时未绑手机：`POST /wx/bindphone`，JSON `{ phoneCode, bindToken }`（`phoneCode` 为 getPhoneNumber 的 code）。
 *
 * 路径以 `/course/` 开头（见 {@link WECHAT_MINI_SILENT_LOGIN_API_PATH} 等）：请求发往 {@link WECHAT_COURSE_AUTH_PROXY_ORIGIN}，
 * **保留** path 中的 `/course`（如 `/course/login` → `https://api.easyipx.zuidie.net/course/login`），与 `TARO_APP_API_BASE` 无关。
 *
 * 本地看实际请求 URL：开发构建默认会在 Console 打印 `[wechat-auth-url]`；不需要时可设 `TARO_APP_DEBUG_AUTH_URL=0`。
 */
import Taro from '@tarojs/taro'

import { getApiBaseUrl } from '@/config/apiBase'
import { normalizeLoginResponse, saveAuthSession, type AuthSession } from '@/utils/authStorage'
import { httpRequest } from '@/utils/httpClient'
import { refreshUserProfileAfterLoginSession } from '@/utils/postLoginSession'

/** 静默登录第一步：`wx.login` → `POST /login` + JSON `{ code }` */
export const WECHAT_MINI_SILENT_LOGIN_API_PATH = '/course/login'

/** 第二步：手机号绑定（需第一步返回的 `bindToken`） */
export const WECHAT_BIND_PHONE_API_PATH = '/course/wx/bindphone'

/** @deprecated 请使用 {@link WECHAT_BIND_PHONE_API_PATH} */
export const WECHAT_MINI_PHONE_LOGIN_API_PATH = WECHAT_BIND_PHONE_API_PATH

export const WECHAT_MINI_PROGRAM_LOGIN_API_PATH = WECHAT_MINI_SILENT_LOGIN_API_PATH

/** `/course/...` 登录接口走独立域名，path 原样拼接（含 `/course`） */
export const WECHAT_COURSE_AUTH_PROXY_ORIGIN = 'https://api.easyipx.zuidie.net'

const WECHAT_PENDING_BIND_TOKEN_STORAGE_KEY = 'wechat_pending_bind_token_for_login'
/** 旧版存 openid，清除会话时一并删掉 */
const WECHAT_PENDING_OPENID_STORAGE_KEY = 'wechat_pending_openid_for_login'

export const wechatMiniLoginConfig = {
  requirePrivacyAuthorizeBeforeLogin: true,
  subscribeMessageTmplIds: [] as string[],
  requestUserProfileAfterLogin: false,
  getPhoneNumberButtonOpenType:
    'getPhoneNumber|agreePrivacyAuthorization' as
      | 'getPhoneNumber'
      | 'getPhoneNumber|agreePrivacyAuthorization',

  navigateHomeWhenSilentLoginHasToken: true,
  navigateHomeWhenPhoneLoginSuccess: true,
}

export type WechatGetPhoneNumberDetail = {
  errMsg: string
  errno?: number
  code?: string
  encryptedData?: string
  iv?: string
}

export function parseGetPhoneNumberEvent(
  e: { detail?: WechatGetPhoneNumberDetail },
): WechatGetPhoneNumberDetail | null {
  const d = e?.detail
  if (!d || typeof d.errMsg !== 'string') return null
  return d
}

export function getPendingBindTokenForLogin(): string {
  if (process.env.TARO_ENV === 'h5') return ''
  try {
    const v = Taro.getStorageSync(WECHAT_PENDING_BIND_TOKEN_STORAGE_KEY)
    return typeof v === 'string' ? v : ''
  } catch {
    return ''
  }
}

export function setPendingBindTokenForLogin(bindToken: string) {
  if (process.env.TARO_ENV === 'h5') return
  try {
    Taro.setStorageSync(WECHAT_PENDING_BIND_TOKEN_STORAGE_KEY, bindToken)
  } catch {
    /* ignore */
  }
}

export function clearPendingBindTokenForLogin() {
  if (process.env.TARO_ENV === 'h5') return
  try {
    Taro.removeStorageSync(WECHAT_PENDING_BIND_TOKEN_STORAGE_KEY)
    Taro.removeStorageSync(WECHAT_PENDING_OPENID_STORAGE_KEY)
  } catch {
    /* ignore */
  }
}

/** @deprecated 请使用 {@link getPendingBindTokenForLogin} */
export function getPendingWechatOpenIdForLogin(): string {
  return getPendingBindTokenForLogin()
}

/** @deprecated 请使用 {@link setPendingBindTokenForLogin} */
export function setPendingWechatOpenIdForLogin(bindToken: string) {
  setPendingBindTokenForLogin(bindToken)
}

/** @deprecated 请使用 {@link clearPendingBindTokenForLogin} */
export function clearPendingWechatOpenIdForLogin() {
  clearPendingBindTokenForLogin()
}

function usesCourseAuthProxyPath(path: string): boolean {
  const p = path.startsWith('/') ? path : `/${path}`
  return p === '/course' || p.startsWith('/course/')
}

function shouldLogWechatAuthUrl(): boolean {
  try {
    const raw = String(process.env.TARO_APP_DEBUG_AUTH_URL ?? '').trim().toLowerCase()
    if (raw === '0' || raw === 'false' || raw === 'off') return false
    if (raw === '1' || raw === 'true' || raw === 'on') return true
    return process.env.NODE_ENV === 'development'
  } catch {
    return false
  }
}

function logWechatAuthResolvedUrl(payload: {
  path: string
  resolvedUrl: string
  mode: 'course_proxy' | 'api_base'
}) {
  if (!shouldLogWechatAuthUrl()) return
  console.info('[wechat-auth-url]', payload)
}

/** 登录相关 JSON 请求 URL：`/course/...` → 走 {@link WECHAT_COURSE_AUTH_PROXY_ORIGIN}，否则走 `TARO_APP_API_BASE` */
function buildWechatAuthJsonUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (!usesCourseAuthProxyPath(normalized)) {
    const base = getApiBaseUrl().replace(/\/$/, '')
    if (!base) throw new Error('no_api_base')
    const url = `${base}${normalized}`
    logWechatAuthResolvedUrl({ path: normalized, resolvedUrl: url, mode: 'api_base' })
    return url
  }
  const origin = WECHAT_COURSE_AUTH_PROXY_ORIGIN.replace(/\/$/, '')
  const url = `${origin}${normalized}`
  logWechatAuthResolvedUrl({ path: normalized, resolvedUrl: url, mode: 'course_proxy' })
  return url
}

async function weappPostJson(path: string, body: Record<string, string>): Promise<unknown> {
  const url = buildWechatAuthJsonUrl(path)
  const { data } = await httpRequest({
    url,
    method: 'POST',
    data: body,
    auth: false,
    header: {
      'Content-Type': 'application/json',
    },
  })
  return data
}

function strTrim(v: unknown): string {
  if (typeof v !== 'string') return ''
  return v.trim()
}

type LoginStep1Parse =
  | { kind: 'session'; session: AuthSession }
  | { kind: 'need_bind_phone'; bindToken: string }
  | { kind: 'error'; reason: 'token_parse_failed' | 'unrecognized_response' | 'no_bind_token' }

/** 解析 `POST /login`：`token` 非空则视为已登录；否则需第二步并携带 `bindToken` */
function parseLoginStep1Response(result: unknown): LoginStep1Parse {
  if (result == null || typeof result !== 'object') {
    return { kind: 'error', reason: 'unrecognized_response' }
  }
  const o = result as Record<string, unknown>
  const token = strTrim(o.token ?? o.access_token)
  const bindToken = strTrim(o.bindToken ?? o.bind_token)

  if (token.length > 0) {
    const session = normalizeLoginResponse(result)
    if (session) return { kind: 'session', session }
    console.warn('[parseLoginStep1Response] token 存在但无法解析为会话', result)
    return { kind: 'error', reason: 'token_parse_failed' }
  }

  if (bindToken.length > 0) return { kind: 'need_bind_phone', bindToken }

  return { kind: 'error', reason: 'no_bind_token' }
}

export type WechatUserProfilePayload = {
  nickName: string
  avatarUrl: string
  encryptedData?: string
  iv?: string
}

export type WechatMiniProgramLoginOutcome = { ok: true } | { ok: false; reason: string }

export type SilentWechatLoginOnPageResult =
  | { status: 'has_token'; userInfoLoaded: boolean }
  | { status: 'need_phone' }
  | { status: 'error'; reason: string }

function isWeapp(): boolean {
  return process.env.TARO_ENV === 'weapp'
}

async function getPrivacySettingAsync(): Promise<{
  needAuthorization: boolean
  privacyContractName: string
}> {
  return new Promise((resolve, reject) => {
    Taro.getPrivacySetting({
      success: (res) => {
        resolve({
          needAuthorization: Boolean(res.needAuthorization),
          privacyContractName: res.privacyContractName ?? '',
        })
      },
      fail: reject,
    })
  })
}

async function ensurePrivacyAuthorizeIfConfigured(): Promise<void> {
  if (!isWeapp() || !wechatMiniLoginConfig.requirePrivacyAuthorizeBeforeLogin) return
  try {
    const { needAuthorization } = await getPrivacySettingAsync()
    if (!needAuthorization) return
    await new Promise<void>((resolve) => {
      Taro.requirePrivacyAuthorize({
        success: () => resolve(),
        fail: () => resolve(),
      })
    })
  } catch {
    /* ignore */
  }
}

async function requestSubscribeMessagesIfConfigured(): Promise<void> {
  if (!isWeapp()) return
  const ids = wechatMiniLoginConfig.subscribeMessageTmplIds.filter(
    (id) => typeof id === 'string' && id.length > 0,
  )
  if (ids.length === 0) return
  const tmplIds = ids.slice(0, 3)
  try {
    await Taro.requestSubscribeMessage({ tmplIds } as Parameters<typeof Taro.requestSubscribeMessage>[0])
  } catch {
    /* ignore */
  }
}

async function requestUserProfileIfConfigured(
  onUserProfileSuccess?: (payload: WechatUserProfilePayload) => void,
): Promise<void> {
  if (!isWeapp() || !wechatMiniLoginConfig.requestUserProfileAfterLogin) return
  try {
    const res = await Taro.getUserProfile({ desc: '用于完善会员资料' })
    const u = res.userInfo
    if (u && onUserProfileSuccess) {
      onUserProfileSuccess({
        nickName: u.nickName,
        avatarUrl: u.avatarUrl,
        encryptedData: res.encryptedData,
        iv: res.iv,
      })
    }
  } catch {
    /* ignore */
  }
}

async function afterSessionEstablished(
  session: AuthSession,
  options: {
    navigateToHome: boolean
    toastSuccess: boolean
    userInfoLoadedHint: boolean
    onUserProfileSuccess?: (p: WechatUserProfilePayload) => void
  },
): Promise<{ userInfoLoaded: boolean }> {
  const userInfoLoaded = await refreshUserProfileAfterLoginSession(session)

  await requestSubscribeMessagesIfConfigured()
  await requestUserProfileIfConfigured(options.onUserProfileSuccess)

  if (options.toastSuccess) {
    Taro.showToast({ title: '登录成功', icon: 'success' })
  }

  if (options.navigateToHome) {
    setTimeout(() => {
      void Taro.switchTab({ url: '/pages/index/index' })
    }, 300)
  }

  return { userInfoLoaded }
}

export async function runSilentWechatLoginOnLoginPageEnter(): Promise<SilentWechatLoginOnPageResult> {
  if (!isWeapp()) return { status: 'error', reason: 'not_weapp' }

  try {
    await ensurePrivacyAuthorizeIfConfigured()
    const wxRes = await Taro.login()
    if (!wxRes.code) {
      return { status: 'error', reason: 'no_code' }
    }

    const result = await weappPostJson(WECHAT_MINI_SILENT_LOGIN_API_PATH, {
      code: wxRes.code,
    })

    const parsed = parseLoginStep1Response(result)
    if (parsed.kind === 'session') {
      clearPendingBindTokenForLogin()
      saveAuthSession(parsed.session)
      const { userInfoLoaded } = await afterSessionEstablished(parsed.session, {
        navigateToHome: wechatMiniLoginConfig.navigateHomeWhenSilentLoginHasToken,
        toastSuccess: true,
        userInfoLoadedHint: true,
      })
      return { status: 'has_token', userInfoLoaded }
    }

    if (parsed.kind === 'need_bind_phone') {
      setPendingBindTokenForLogin(parsed.bindToken)
      return { status: 'need_phone' }
    }

    if (parsed.kind === 'error') {
      return { status: 'error', reason: parsed.reason }
    }

    return { status: 'error', reason: 'unrecognized_response' }
  } catch (err) {
    console.warn('[runSilentWechatLoginOnLoginPageEnter]', err)
    return { status: 'error', reason: 'request_error' }
  }
}

export async function completeWechatLoginWithOpenidAndPhoneFromEvent(
  e: { detail?: WechatGetPhoneNumberDetail },
  options?: { onUserProfileSuccess?: (p: WechatUserProfilePayload) => void },
): Promise<WechatMiniProgramLoginOutcome> {
  const bindToken = getPendingBindTokenForLogin()
  if (!bindToken) {
    Taro.showToast({ title: '缺少绑定凭证，请重新进入本页', icon: 'none' })
    return { ok: false, reason: 'no_bind_token' }
  }

  const d = parseGetPhoneNumberEvent(e)
  if (!d) {
    Taro.showToast({ title: '授权数据异常', icon: 'none' })
    return { ok: false, reason: 'bad_event' }
  }
  if (d.errMsg !== 'getPhoneNumber:ok') {
    const deny = d.errMsg.includes('deny') || d.errMsg.includes('cancel')
    Taro.showToast({ title: deny ? '已取消授权' : '获取手机号失败', icon: 'none' })
    return { ok: false, reason: 'phone_denied' }
  }

  if (!d.code) {
    if (d.encryptedData && d.iv) {
      Taro.showToast({
        title: '请升级微信版本后使用手机号快捷登录',
        icon: 'none',
      })
      return { ok: false, reason: 'legacy_phone_payload' }
    }
    Taro.showToast({ title: '未返回手机号凭证', icon: 'none' })
    return { ok: false, reason: 'no_phone_payload' }
  }

  Taro.showLoading({ title: '登录中...', mask: true })
  try {
    const result = await weappPostJson(WECHAT_BIND_PHONE_API_PATH, {
      phoneCode: d.code,
      bindToken,
    })

    const session = normalizeLoginResponse(result)
    if (!session) {
      Taro.showToast({ title: '登录返回异常', icon: 'none' })
      return { ok: false, reason: 'invalid_session' }
    }

    clearPendingBindTokenForLogin()
    saveAuthSession(session)

    await afterSessionEstablished(session, {
      navigateToHome: wechatMiniLoginConfig.navigateHomeWhenPhoneLoginSuccess,
      toastSuccess: true,
      userInfoLoadedHint: true,
      onUserProfileSuccess: options?.onUserProfileSuccess,
    })

    return { ok: true }
  } catch (err) {
    console.error('[completeWechatLoginWithOpenidAndPhoneFromEvent]', err)
    Taro.showToast({ title: '登录失败', icon: 'none' })
    return { ok: false, reason: 'request_error' }
  } finally {
    Taro.hideLoading()
  }
}

/** 退出登录时可调用，与 Vue 项目 `clearAuthSession` 语义一致 */
export { clearAuthSession } from '@/utils/authStorage'

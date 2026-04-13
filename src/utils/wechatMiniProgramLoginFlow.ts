/**
 * 微信小程序登录两阶段逻辑（从 taro-template-vue-main 的 `wechatMiniProgramLoginFlow.ts` 对齐）。
 * 阶段一：`/wxlogin/user/wechat/login_code`（dev）或 `/user/wechat/login_code`（prod）
 * 阶段二：`/wxlogin/user/wechat/login_phone`（dev）或 `/user/wechat/login_phone`（prod）
 *
 * 请求体：与 Vue 一致，小程序端为 `application/x-www-form-urlencoded`（等价于原项目 `buildMultipartFormData` 在 weapp 上的行为）。
 */
import Taro from '@tarojs/taro'

import { getApiBaseUrl } from '@/config/apiBase'
import {
  clearAuthSession,
  getAuthSession,
  hasAuthToken,
  normalizeLoginResponse,
  saveAuthSession,
  type AuthSession,
} from '@/utils/authStorage'
import { getLoginClientType } from '@/utils/loginClientType'
import { refreshUserProfileAfterLoginSession } from '@/utils/postLoginSession'

export const WECHAT_MINI_SILENT_LOGIN_API_PATH =
  process.env.NODE_ENV === 'development'
    ? '/wxlogin/user/wechat/login_code'
    : '/user/wechat/login_code'

export const WECHAT_MINI_PHONE_LOGIN_API_PATH =
  process.env.NODE_ENV === 'development'
    ? '/wxlogin/user/wechat/login_phone'
    : '/user/wechat/login_phone'

export const WECHAT_MINI_PROGRAM_LOGIN_API_PATH = WECHAT_MINI_SILENT_LOGIN_API_PATH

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

  skipSilentLoginWhenAlreadyLoggedIn: true,

  phoneCredentialField: 'phone_code' as 'phone_code' | 'code' | 'mobile',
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

export function getPendingWechatOpenIdForLogin(): string {
  if (process.env.TARO_ENV === 'h5') return ''
  try {
    const v = Taro.getStorageSync(WECHAT_PENDING_OPENID_STORAGE_KEY)
    return typeof v === 'string' ? v : ''
  } catch {
    return ''
  }
}

export function setPendingWechatOpenIdForLogin(openid: string) {
  if (process.env.TARO_ENV === 'h5') return
  try {
    Taro.setStorageSync(WECHAT_PENDING_OPENID_STORAGE_KEY, openid)
  } catch {
    /* ignore */
  }
}

export function clearPendingWechatOpenIdForLogin() {
  if (process.env.TARO_ENV === 'h5') return
  try {
    Taro.removeStorageSync(WECHAT_PENDING_OPENID_STORAGE_KEY)
  } catch {
    /* ignore */
  }
}

function encodeUrlEncodedFields(fields: Record<string, string>): string {
  return Object.keys(fields)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(String(fields[k] ?? ''))}`)
    .join('&')
}

/** 与 Vue `request` 拦截器对 `{ code, data }` 的解包一致 */
function unwrapServicePayload(payload: unknown): unknown {
  if (payload != null && typeof payload === 'object' && 'code' in payload) {
    const o = payload as Record<string, unknown>
    const c = String(o.code)
    if (c === '0' || c === '200') {
      return 'data' in o ? o.data : payload
    }
    const msg = String(o.msg ?? o.message ?? '请求失败')
    throw new Error(msg)
  }
  return payload
}

async function weappPostForm(path: string, fields: Record<string, string>): Promise<unknown> {
  const base = getApiBaseUrl().replace(/\/$/, '')
  if (!base) {
    throw new Error('no_api_base')
  }
  const body = encodeUrlEncodedFields(fields)
  const res = await Taro.request<unknown>({
    url: `${base}${path}`,
    method: 'POST',
    header: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
    },
    data: body,
  })
  if (res.statusCode != null && res.statusCode !== 200) {
    throw new Error(`http_${res.statusCode}`)
  }
  return unwrapServicePayload(res.data)
}

function extractOpenidFromResponse(result: unknown): string | null {
  if (result == null || typeof result !== 'object') return null
  const r = result as Record<string, unknown>
  if (typeof r.openid === 'string' && r.openid.length > 0) return r.openid
  const data = r.data
  if (data != null && typeof data === 'object') {
    const o = (data as Record<string, unknown>).openid
    if (typeof o === 'string' && o.length > 0) return o
  }
  return null
}

type SilentParse =
  | { kind: 'session'; session: AuthSession }
  | { kind: 'openid'; openid: string }
  | { kind: 'none' }
  | { kind: 'error'; reason: 'token_parse_failed' }

function responsePayloadHasTokenString(result: unknown): boolean {
  if (result == null || typeof result !== 'object') return false
  const scan = (o: Record<string, unknown>): boolean => {
    if (typeof o.token === 'string' && o.token.length > 0) return true
    if (typeof o.access_token === 'string' && o.access_token.length > 0) return true
    return false
  }
  const o = result as Record<string, unknown>
  if (scan(o)) return true
  const d = o.data
  if (d != null && typeof d === 'object') return scan(d as Record<string, unknown>)
  return false
}

function parseSilentWechatLoginBody(result: unknown): SilentParse {
  const session = normalizeLoginResponse(result)
  if (session) return { kind: 'session', session }
  if (responsePayloadHasTokenString(result)) {
    console.warn(
      '[parseSilentWechatLoginBody] response contains token but cannot normalize session',
      result,
    )
    return { kind: 'error', reason: 'token_parse_failed' }
  }
  const openid = extractOpenidFromResponse(result)
  if (openid) return { kind: 'openid', openid }
  return { kind: 'none' }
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
    Taro.showToast({
      title:
        userInfoLoaded || options.userInfoLoadedHint ? '登录成功' : '登录成功，用户信息未加载',
      icon: userInfoLoaded ? 'success' : 'none',
    })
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

  if (wechatMiniLoginConfig.skipSilentLoginWhenAlreadyLoggedIn && hasAuthToken()) {
    clearPendingWechatOpenIdForLogin()
    const existing = getAuthSession()
    const userInfoLoaded = existing ? await refreshUserProfileAfterLoginSession(existing) : false
    return { status: 'has_token', userInfoLoaded }
  }

  try {
    await ensurePrivacyAuthorizeIfConfigured()
    const wxRes = await Taro.login()
    if (!wxRes.code) {
      return { status: 'error', reason: 'no_code' }
    }

    const type = getLoginClientType()
    const result = await weappPostForm(WECHAT_MINI_SILENT_LOGIN_API_PATH, {
      code: wxRes.code,
      type,
      channel: '1',
    })

    const parsed = parseSilentWechatLoginBody(result)
    if (parsed.kind === 'session') {
      clearPendingWechatOpenIdForLogin()
      saveAuthSession(parsed.session)
      const { userInfoLoaded } = await afterSessionEstablished(parsed.session, {
        navigateToHome: wechatMiniLoginConfig.navigateHomeWhenSilentLoginHasToken,
        toastSuccess: true,
        userInfoLoadedHint: true,
      })
      return { status: 'has_token', userInfoLoaded }
    }

    if (parsed.kind === 'openid') {
      setPendingWechatOpenIdForLogin(parsed.openid)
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
  const openid = getPendingWechatOpenIdForLogin()
  if (!openid) {
    Taro.showToast({ title: '缺少微信标识，请重新进入本页', icon: 'none' })
    return { ok: false, reason: 'no_openid' }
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

  let data: Record<string, string>
  if (d.code) {
    const key = wechatMiniLoginConfig.phoneCredentialField
    data = { openid, [key]: d.code }
  } else if (d.encryptedData && d.iv) {
    Taro.showToast({
      title: '请升级微信版本后使用手机号快捷登录',
      icon: 'none',
    })
    return { ok: false, reason: 'legacy_phone_payload' }
  } else {
    Taro.showToast({ title: '未返回手机号凭证', icon: 'none' })
    return { ok: false, reason: 'no_phone_payload' }
  }

  Taro.showLoading({ title: '登录中...', mask: true })
  try {
    const result = await weappPostForm(WECHAT_MINI_PHONE_LOGIN_API_PATH, data)

    const session = normalizeLoginResponse(result)
    if (!session) {
      Taro.showToast({ title: '登录返回异常', icon: 'none' })
      return { ok: false, reason: 'invalid_session' }
    }

    clearPendingWechatOpenIdForLogin()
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

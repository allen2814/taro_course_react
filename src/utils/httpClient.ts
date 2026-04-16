import Taro from '@tarojs/taro'

import { getApiBaseUrl } from '@/config/apiBase'
import { getAuthRequestHeaders } from '@/utils/authToken'
import { friendlyMessageFromHttpFailure } from '@/utils/requestErrorMessage'
import { navigateToWechatLogin } from '@/utils/navigateWechatLogin'

export class HttpError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly body?: unknown,
  ) {
    super(message)
    this.name = 'HttpError'
  }
}

/**
 * 与 Vue 项目 axios 拦截器对 `{ code, data }` 的解包一致；`code` 非成功时抛错。
 * `data` 为 null/非 object 时仍返回整段 payload（与登录第二步等场景一致）。
 */
export function unwrapServicePayload(payload: unknown): unknown {
  if (payload != null && typeof payload === 'object' && 'code' in payload) {
    const o = payload as Record<string, unknown>
    const c = String(o.code)
    if (c === '0' || c === '200') {
      if ('data' in o) {
        const d = o.data
        if (d != null && typeof d === 'object') return d
      }
      return payload
    }
    const msg = String(o.msg ?? o.message ?? '请求失败')
    throw new Error(msg)
  }
  return payload
}

function pickResponseMessage(body: unknown): string {
  if (body != null && typeof body === 'object') {
    const o = body as Record<string, unknown>
    for (const key of ['msg', 'message', 'errMsg'] as const) {
      const v = o[key]
      if (typeof v === 'string' && v.trim()) return v
    }
  }
  return '未知错误'
}

function resolveRequestUrl(rawUrl: string): string {
  const u = rawUrl.trim()
  if (/^https?:\/\//i.test(u)) return u
  const base = getApiBaseUrl()
  if (!base) throw new Error('未配置 TARO_APP_API_BASE')
  const path = u.startsWith('/') ? u : `/${u}`
  return `${base}${path}`
}

export type HttpRequestOptions = Omit<Taro.request.Option, 'url'> & {
  url: string
  /** 默认 true：合并 {@link getAuthRequestHeaders} */
  auth?: boolean
  /** 默认 true：在 HTTP 200 后对响应体做 {@link unwrapServicePayload} */
  unwrap?: boolean
  /**
   * 当 HTTP 400 且提示为缺少/无效 token 时是否 `navigateTo` 登录页。
   * 设为 `false` 时仅抛错，用于首页「学习计划 / 我的课程」等需展示底部登录条、不强制跳转的场景。
   */
  authRedirectOnMissingToken?: boolean
}

/**
 * 统一请求：拼 base、可选鉴权头、校验 HTTP 状态码、可选业务体解包。
 */
export async function httpRequest<T = unknown>(
  config: HttpRequestOptions,
): Promise<{ statusCode: number; data: T }> {
  const {
    auth = true,
    unwrap = true,
    authRedirectOnMissingToken = true,
    url: rawUrl,
    header: userHeader,
    ...rest
  } = config
  const url = resolveRequestUrl(rawUrl)
  const header: Taro.request.Option['header'] = {
    ...(auth ? getAuthRequestHeaders() : {}),
    ...userHeader,
  }
  const res = await Taro.request<unknown>({
    ...rest,
    url,
    header,
  })
  const sc = res.statusCode ?? 0
  if (sc !== 200) {
    const hint = pickResponseMessage(res.data)
    const missingAuthToken = sc === 400 && ['缺少认证token', 'token无效'].includes(hint.trim())
    if (missingAuthToken) {
      if (authRedirectOnMissingToken !== false) {
        void navigateToWechatLogin()
      }
    } else {
      void Taro.showToast({ title: friendlyMessageFromHttpFailure(sc, res.data), icon: 'none' })
    }
    throw new HttpError(`请求失败 ${sc}`, sc, res.data)
  }
  const raw = res.data
  const data = (unwrap ? unwrapServicePayload(raw) : raw) as T
  return { statusCode: sc, data }
}

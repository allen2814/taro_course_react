/**
 * 将请求失败转换为用户可读文案，避免出现「请求失败 400」这类生硬提示。
 */

function pickBodyMessage(body: unknown): string {
  if (body != null && typeof body === 'object') {
    const o = body as Record<string, unknown>
    for (const key of ['msg', 'message', 'errMsg'] as const) {
      const v = o[key]
      if (typeof v === 'string' && v.trim()) return v
    }
  }
  return ''
}

function statusFallbackMessage(statusCode: number): string {
  if (statusCode === 400) return '服务暂时无法处理该请求，请稍后再试'
  if (statusCode === 401 || statusCode === 403) return '登录状态已失效，请重新登录后再试'
  if (statusCode === 404) return '内容不存在或已下架'
  if (statusCode >= 500) return '服务器繁忙，请稍后再试'
  if (statusCode > 0) return '网络异常，请稍后再试'
  return '网络异常，请稍后再试'
}

/** 根据 HTTP 状态与响应体生成展示用短句（不含「请求失败 数字」） */
export function friendlyMessageFromHttpFailure(statusCode: number, body: unknown): string {
  const fromBody = pickBodyMessage(body)
  if (fromBody) return fromBody
  return statusFallbackMessage(statusCode)
}

/** 将任意 catch 到的错误转为列表页、详情页可用的说明文案 */
export function getFriendlyRequestErrorMessage(error: unknown): string {
  if (error instanceof Error && error.name === 'HttpError') {
    const he = error as Error & { statusCode?: number; body?: unknown }
    return friendlyMessageFromHttpFailure(he.statusCode ?? 0, he.body)
  }
  if (error instanceof Error) {
    const m = error.message.trim()
    if (/^请求失败\s*\d+\s*$/.test(m)) return '网络异常，请稍后再试'
    if (m) return m
  }
  return '网络异常，请稍后再试'
}

/** 过长或配置类说明单独放到次要文案，主标题保持简短 */
export function presentationForLoadHint(raw: string): { message: string; detail?: string } {
  if (raw.length > 72 || raw.includes('未配置接口')) {
    return { message: '当前页面无法完成加载', detail: raw }
  }
  return { message: raw }
}

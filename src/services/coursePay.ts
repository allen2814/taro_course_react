import Taro from '@tarojs/taro'

import { httpRequest } from '@/utils/httpClient'
import { WECHAT_COURSE_AUTH_PROXY_ORIGIN } from '@/utils/wechatMiniProgramLoginFlow'

const COURSE_PAY_PATH = '/course/pay'

function coursePayRequestUrl(): string {
  const origin = WECHAT_COURSE_AUTH_PROXY_ORIGIN.replace(/\/$/, '')
  const path = COURSE_PAY_PATH.startsWith('/') ? COURSE_PAY_PATH : `/${COURSE_PAY_PATH}`
  return `${origin}${path}`
}

function str(v: unknown): string {
  if (v == null) return ''
  return String(v).trim()
}

/** 从 `/course/pay` 解包后的 `data` 中取出小程序 `wx.requestPayment` / `Taro.requestPayment` 所需字段（兼容 snake_case、一层 `data` 包裹） */
export function parseWechatMiniPayRequestOptions(payload: unknown): Taro.requestPayment.Option | null {
  const tryFrom = (o: Record<string, unknown>): Taro.requestPayment.Option | null => {
    let timeStamp = str(o.timeStamp ?? o.time_stamp)
    const nonceStr = str(o.nonceStr ?? o.nonce_str)
    let pkg = str(o.package)
    const prepayId = str(o.prepay_id ?? o.prepayId)
    if (!pkg && prepayId) {
      pkg = prepayId.includes('=') ? prepayId : `prepay_id=${prepayId}`
    }
    const paySign = str(o.paySign ?? o.pay_sign)
    let signType = str(o.signType ?? o.sign_type)
    if (!signType) signType = 'RSA'

    if (!timeStamp || !nonceStr || !pkg || !paySign) return null

    if (!/^\d+$/.test(timeStamp)) {
      const n = Number(timeStamp)
      if (Number.isFinite(n)) timeStamp = String(Math.trunc(n))
    }

    return {
      timeStamp,
      nonceStr,
      package: pkg,
      signType,
      paySign,
    }
  }

  const walk = (v: unknown, depth: number): Taro.requestPayment.Option | null => {
    if (depth > 5 || v == null || typeof v !== 'object' || Array.isArray(v)) return null
    const o = v as Record<string, unknown>
    const direct = tryFrom(o)
    if (direct) return direct

    const nestedKeys = ['data', 'result', 'payload', 'pay_params', 'payParams', 'jsapi', 'wx_pay', 'wxPay', 'payment']
    for (const k of nestedKeys) {
      const inner = o[k]
      const got = walk(inner, depth + 1)
      if (got) return got
    }
    return null
  }

  return walk(payload, 0)
}

/** `POST /course/pay`，`application/json`，body：`{ courseId }`（与 `/course/login` 同源） */
export async function postCoursePay(courseId: string | number) {
  const n = typeof courseId === 'number' ? courseId : Number(String(courseId).trim())
  if (!Number.isFinite(n)) {
    throw new Error('无效的课程 id')
  }
  return httpRequest({
    url: coursePayRequestUrl(),
    method: 'POST',
    data: { courseId: n },
    header: { 'Content-Type': 'application/json' },
  })
}

/**
 * 先调 {@link postCoursePay}，再调微信小程序 `Taro.requestPayment`（微信 JSAPI 调起参数由接口返回）。
 */
export async function runCourseWechatMiniProgramPay(courseId: string | number): Promise<void> {
  if (process.env.TARO_ENV !== 'weapp') {
    throw new Error('请在微信小程序中完成支付')
  }
  const { data } = await postCoursePay(courseId)
  const opts = parseWechatMiniPayRequestOptions(data)
  if (!opts) {
    throw new Error('下单成功但未返回微信支付参数，请后端对齐 timeStamp、nonceStr、package、paySign 等字段')
  }
  try {
    await Taro.requestPayment(opts)
  } catch (e: unknown) {
    const errMsg = typeof e === 'object' && e !== null && 'errMsg' in e ? str((e as { errMsg: unknown }).errMsg) : str(e)
    if (/cancel|取消/i.test(errMsg)) {
      throw new Error('已取消支付')
    }
    throw new Error(errMsg || '支付失败')
  }
}

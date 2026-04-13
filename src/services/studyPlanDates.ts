import Taro from '@tarojs/taro'

import { getAuthRequestHeaders } from '@/utils/authToken'

const STUDY_PLAN_DATES_PATH = '/v1/course/studyPlanDates'

function apiBase(): string {
  return (process.env.TARO_APP_API_BASE ?? '').trim().replace(/\/$/, '')
}

function buildMultipartBody(fields: Record<string, string>, boundary: string): string {
  const CRLF = '\r\n'
  const chunks: string[] = []
  for (const [name, value] of Object.entries(fields)) {
    chunks.push(
      `--${boundary}${CRLF}Content-Disposition: form-data; name="${name}"${CRLF}${CRLF}${value}${CRLF}`,
    )
  }
  chunks.push(`--${boundary}--`)
  return chunks.join('')
}

/** `YYYY-MM-DD`，用于与接口 `study_plan_dates` 对齐 */
export function formatStudyPlanDateKey(y: number, m: number, d: number): string {
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

function pickInnerData(body: unknown): unknown {
  if (body != null && typeof body === 'object' && 'data' in body) {
    return (body as { data: unknown }).data
  }
  return body
}

/**
 * 从接口响应中解析「有课」的自然日集合（`YYYY-MM-DD`）。
 * 兼容：`study_plan_dates` 为 `null`、字符串数组、`{ date: '...' }[]` 等。
 */
export function parseStudyPlanDateKeys(resData: unknown): Set<string> {
  const out = new Set<string>()
  const inner = pickInnerData(resData)
  if (inner == null || typeof inner !== 'object') return out
  const raw = (inner as Record<string, unknown>).study_plan_dates
  if (raw == null) return out

  const addStr = (s: string) => {
    const t = s.trim().slice(0, 10)
    if (/^\d{4}-\d{2}-\d{2}$/.test(t)) out.add(t)
  }

  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (typeof item === 'string') addStr(item)
      else if (item != null && typeof item === 'object') {
        const o = item as Record<string, unknown>
        const d = o.date ?? o.plan_date ?? o.study_date ?? o.day ?? o.study_plan_date
        if (typeof d === 'string') addStr(d)
      }
    }
    return out
  }

  if (typeof raw === 'object') {
    for (const k of Object.keys(raw as Record<string, unknown>)) {
      addStr(k)
    }
  }

  return out
}

/** 某自然月首日与末日，格式 YYYY-MM-DD */
export function getMonthDateRangeISO(year: number, month1to12: number): {
  start_date: string
  end_date: string
} {
  const m = String(month1to12).padStart(2, '0')
  const start_date = `${year}-${m}-01`
  const lastD = new Date(year, month1to12, 0).getDate()
  const end_date = `${year}-${m}-${String(lastD).padStart(2, '0')}`
  return { start_date, end_date }
}

/**
 * 学习计划日历月份数据。
 *
 * 文档若为「GET + multipart/form-data」：微信小程序 `wx.request` 对 **GET** 不会发送 multipart 正文，
 * `data` 会被拼成 **query**。此处用 GET + query 传 `start_date`、`end_date`，与表单字段名一致。
 *
 * 若后端只认 multipart 正文，请改用 {@link fetchStudyPlanDatesMultipartPost}（POST 同路径）。
 */
export async function fetchStudyPlanDates(params: { start_date: string; end_date: string }) {
  const base = apiBase()
  if (!base) {
    return Promise.reject(new Error('未配置 TARO_APP_API_BASE'))
  }
  return Taro.request<unknown>({
    url: `${base}${STUDY_PLAN_DATES_PATH}`,
    method: 'GET',
    data: {
      start_date: params.start_date,
      end_date: params.end_date,
    },
    header: {
      ...getAuthRequestHeaders(),
    },
  })
}

/** POST + multipart/form-data（与课程列表 multipart 用法一致） */
export async function fetchStudyPlanDatesMultipartPost(params: { start_date: string; end_date: string }) {
  const base = apiBase()
  if (!base) {
    return Promise.reject(new Error('未配置 TARO_APP_API_BASE'))
  }
  const boundary = `----studyPlan${Date.now()}`
  const body = buildMultipartBody(
    { start_date: params.start_date, end_date: params.end_date },
    boundary,
  )
  return Taro.request<unknown>({
    url: `${base}${STUDY_PLAN_DATES_PATH}`,
    method: 'POST',
    header: {
      ...getAuthRequestHeaders(),
      'Content-Type': `multipart/form-data; boundary=${boundary}`,
    },
    data: body,
  })
}

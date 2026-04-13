import Taro from '@tarojs/taro'

import { getAuthRequestHeaders } from '@/utils/authToken'
import { formatClassStartTimeForDisplay } from '@/utils/formatClassStartTime'

const USER_STUDY_PLAN_PATH = '/v1/course/userStudyPlan'

function isRecord(v: unknown): v is Record<string, unknown> {
  return v != null && typeof v === 'object'
}

/** 与接口 `today_plan_result` / `week_plan_result` 单项一致 */
export type UserStudyPlanRow = {
  id: number
  course_id: number
  type: number
  type_id: number
  title: string
  cover: string
  description: string
  is_copy: number
  is_free: number
  /** 1 已购买（与课程详情 `is_purchased` 一致） */
  is_purchased?: number
  /** 部分接口用 `is_buy` 表示是否购买 */
  is_buy?: number
  publish_time: string
  class_start_time: string
  created_at?: string
  updated_at?: string
}

function pickPlanRows(v: unknown): UserStudyPlanRow[] {
  if (!Array.isArray(v)) return []
  return v.filter((x) => x != null && typeof x === 'object' && 'id' in (x as object)) as UserStudyPlanRow[]
}

/**
 * 解析 `userStudyPlan` 响应体（`res.data`）。
 * 兼容：`{ page, data: { today_plan_result, week_plan_result } }` 或再包一层 `data`。
 */
export function parseUserStudyPlanPayload(resData: unknown): {
  today_plan_result: UserStudyPlanRow[]
  week_plan_result: UserStudyPlanRow[]
} {
  const empty = { today_plan_result: [] as UserStudyPlanRow[], week_plan_result: [] as UserStudyPlanRow[] }
  if (!isRecord(resData)) return empty

  let mid: Record<string, unknown> = resData
  for (let i = 0; i < 4; i++) {
    if ('today_plan_result' in mid || 'week_plan_result' in mid) break
    if ('data' in mid && isRecord(mid.data)) mid = mid.data
    else break
  }

  return {
    today_plan_result: pickPlanRows(mid.today_plan_result),
    week_plan_result: pickPlanRows(mid.week_plan_result),
  }
}

/** 今日课堂左侧：已是「今日」列表，只展示时分；优先 `class_start_time`，否则 `publish_time` */
export function formatTodayPlanTime(row: UserStudyPlanRow): string {
  for (const raw of [row.class_start_time, row.publish_time]) {
    const t = (raw || '').trim()
    if (!t || t.startsWith('0001-')) continue
    const line = formatClassStartTimeForDisplay(t)
    const hm = line.match(/\d{2}:\d{2}$/)
    if (hm) return hm[0]
    const m = t.match(/[T\s](\d{2}:\d{2})/)
    if (m) return m[1]
  }
  return '--'
}

/** 本周计划卡片「开课时间」行 */
export function formatWeekPlanStartLine(row: UserStudyPlanRow): string {
  const t = (row.publish_time || '').trim()
  if (!t || t.startsWith('0001-')) return '时间待定'
  return t.length >= 16 ? t.slice(0, 16) : t
}

function apiBase(): string {
  return (process.env.TARO_APP_API_BASE ?? '').trim().replace(/\/$/, '')
}

export type UserStudyPlanQuery = {
  /** 默认 1 */
  page?: number
  /** 默认 10 */
  pageSize?: number
  year: number
  month: number
  day: number
}

/**
 * 某日学习计划列表。
 * 文档若为「GET + multipart/form-data」：小程序端 GET 的 `data` 会作为 **query** 传递，字段名与表单一致。
 */
export async function fetchUserStudyPlan(params: UserStudyPlanQuery) {
  const base = apiBase()
  if (!base) {
    return Promise.reject(new Error('未配置 TARO_APP_API_BASE'))
  }
  const page = params.page ?? 1
  const pageSize = params.pageSize ?? 10
  return Taro.request<unknown>({
    url: `${base}${USER_STUDY_PLAN_PATH}`,
    method: 'GET',
    data: {
      page,
      pageSize,
      year: params.year,
      month: params.month,
      day: params.day,
    },
    header: {
      ...getAuthRequestHeaders(),
    },
  })
}

import Taro from '@tarojs/taro'

import { getAuthRequestHeaders } from '@/utils/authToken'
import { mapCourseResultRowToCard, pickCourseListRows } from '@/services/courseList'

const MY_COURSE_LIST_PATH = '/v1/course/myCourseList'

function apiBase(): string {
  return (process.env.TARO_APP_API_BASE ?? '').trim().replace(/\/$/, '')
}

export type MyCourseListQuery = {
  /** 0 已购课程，1 最近学习 */
  type: 0 | 1
  /** 默认 1 */
  page?: number
  /** 默认 10 */
  pageSize?: number
}

/**
 * 我的课程列表。
 * Query：`type`、`page`、`pageSize`（小程序 GET 的 `data` 会序列化为 query）。
 */
export async function fetchMyCourseList(params: MyCourseListQuery) {
  const base = apiBase()
  if (!base) {
    return Promise.reject(new Error('未配置 TARO_APP_API_BASE'))
  }
  const page = params.page ?? 1
  const pageSize = params.pageSize ?? 10
  return Taro.request<unknown>({
    url: `${base}${MY_COURSE_LIST_PATH}`,
    method: 'GET',
    data: {
      type: params.type,
      page,
      pageSize,
    },
    header: {
      ...getAuthRequestHeaders(),
    },
  })
}

/** 从 `myCourseList` 响应中取出课程行（在通用 {@link pickCourseListRows} 之上兼容常见字段名） */
export function pickMyCourseListRows(resData: unknown): Record<string, unknown>[] {
  const fromGeneric = pickCourseListRows(resData)
  if (fromGeneric.length > 0) return fromGeneric

  const d = resData as Record<string, unknown> | null | undefined
  if (!d || typeof d !== 'object') return []
  const inner = d.data
  if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
    const o = inner as Record<string, unknown>
    const keys = ['my_course_result', 'course_result', 'list', 'records', 'rows', 'items', 'courses'] as const
    for (const k of keys) {
      const v = o[k]
      if (Array.isArray(v)) return v as Record<string, unknown>[]
    }
  }
  return []
}

/** 行数据 → 与首页精选一致的卡片结构（封面缺省时由页面兜底图） */
export function mapMyCourseListToCards(resData: unknown) {
  return pickMyCourseListRows(resData)
    .map((row) => mapCourseResultRowToCard(row))
    .filter((c) => Boolean(c.id))
}

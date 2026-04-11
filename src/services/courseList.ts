import Taro from '@tarojs/taro'

import { getAuthRequestHeaders } from '@/utils/authToken'

const COURSE_LIST_PATH = '/v1/course/courseList'

export type CourseListQuery = {
  page: number
  pageSize: number
  /** 销售类型，示例：0 */
  saleType: number
}

const DEFAULT_QUERY: CourseListQuery = {
  page: 1,
  pageSize: 10,
  saleType: 0,
}

function apiBase(): string {
  return (process.env.TARO_APP_API_BASE ?? '').replace(/\/$/, '')
}

function buildMultipartBody(
  fields: Record<string, string | number>,
  boundary: string,
): string {
  const CRLF = '\r\n'
  const chunks: string[] = []
  for (const [name, value] of Object.entries(fields)) {
    chunks.push(
      `--${boundary}${CRLF}Content-Disposition: form-data; name="${name}"${CRLF}${CRLF}${String(value)}${CRLF}`,
    )
  }
  chunks.push(`--${boundary}--`)
  return chunks.join('')
}

/**
 * 课程列表 `/v1/course/courseList`
 *
 * 说明：文档若写「GET + multipart/form-data」，在微信小程序里 **GET 无法携带 multipart 正文**
 *（`wx.request` 会把 `data` 拼到 URL query）。默认实现为 **GET + query**，字段与表单一致。
 *
 * 若后端 **只认 multipart 正文**（且允许用 POST 调同一逻辑），可改用 {@link fetchCourseCourseListMultipartPost}。
 */
export async function fetchCourseCourseList(query: Partial<CourseListQuery> = {}) {
  const base = apiBase()
  if (!base) {
    return Promise.reject(new Error('未配置 TARO_APP_API_BASE'))
  }
  const params = { ...DEFAULT_QUERY, ...query }
  return Taro.request<unknown>({
    url: `${base}${COURSE_LIST_PATH}`,
    method: 'GET',
    data: params,
    header: {
      ...getAuthRequestHeaders(),
    },
  })
}

/**
 * 同字段以 `multipart/form-data` 提交（**POST**）。
 * 仅在后端不接受 GET query、且提供 POST 入口时使用。
 */
export async function fetchCourseCourseListMultipartPost(query: Partial<CourseListQuery> = {}) {
  const base = apiBase()
  if (!base) {
    return Promise.reject(new Error('未配置 TARO_APP_API_BASE'))
  }
  const params = { ...DEFAULT_QUERY, ...query }
  const boundary = `----taroCourse${Date.now()}`
  const body = buildMultipartBody(params, boundary)
  return Taro.request<unknown>({
    url: `${base}${COURSE_LIST_PATH}`,
    method: 'POST',
    header: {
      ...getAuthRequestHeaders(),
      'Content-Type': `multipart/form-data; boundary=${boundary}`,
    },
    data: body,
  })
}

/** 从常见响应结构中取出列表数组（字段名按常见后端习惯做多路兼容） */
export function pickCourseListRows(resData: unknown): Record<string, unknown>[] {
  const d = resData as Record<string, unknown> | null | undefined
  if (!d || typeof d !== 'object') return []
  if (Array.isArray(d)) return d as Record<string, unknown>[]
  const inner = d.data
  if (Array.isArray(inner)) return inner as Record<string, unknown>[]
  if (inner && typeof inner === 'object') {
    const o = inner as Record<string, unknown>
    if (Array.isArray(o.list)) return o.list as Record<string, unknown>[]
    if (Array.isArray(o.records)) return o.records as Record<string, unknown>[]
    if (Array.isArray(o.rows)) return o.rows as Record<string, unknown>[]
  }
  if (Array.isArray(d.list)) return d.list as Record<string, unknown>[]
  if (Array.isArray(d.records)) return d.records as Record<string, unknown>[]
  return []
}

function str(v: unknown): string {
  return v == null ? '' : String(v)
}

function num(v: unknown): number {
  const n = Number(v)
  return Number.isFinite(n) ? n : 0
}

/** 将接口行映射为首页列表卡片字段（兼容多种命名字段） */
export function mapRowToListCourseItem(row: Record<string, unknown>): {
  id: string
  title: string
  startTime: string
  intro: string
  price: number
} {
  const id =
    str(row.id) ||
    str(row.courseId) ||
    str(row.course_id) ||
    str(row.uuid) ||
    Math.random().toString(36).slice(2)
  const title =
    str(row.title) ||
    str(row.courseName) ||
    str(row.course_name) ||
    str(row.name) ||
    '课程'
  const startTime =
    str(row.startTime) ||
    str(row.start_time) ||
    str(row.saleStartTime) ||
    str(row.openTime) ||
    str(row.beginTime) ||
    '开课时间待定'
  const intro =
    str(row.intro) ||
    str(row.description) ||
    str(row.subtitle) ||
    str(row.summary) ||
    '课程简介'
  const price = num(row.price ?? row.salePrice ?? row.sale_price ?? row.amount ?? row.payPrice ?? 0)
  return { id, title, startTime, intro, price }
}

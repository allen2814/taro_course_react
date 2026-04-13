import Taro from '@tarojs/taro'

import { getAuthRequestHeaders } from '@/utils/authToken'
import { formatClassStartTimeForDisplay } from '@/utils/formatClassStartTime'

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
    /* 分页包裹：`{ page, pageSize, total, data: [...] }`（我的课程等） */
    if (Array.isArray(o.data)) return o.data as Record<string, unknown>[]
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
    str(row.uuid)
  const title =
    str(row.title) ||
    str(row.courseName) ||
    str(row.course_name) ||
    str(row.name)
  const startTimeRaw =
    str(row.class_start_time) ||
    str(row.startTime) ||
    str(row.start_time) ||
    str(row.saleStartTime) ||
    str(row.openTime) ||
    str(row.beginTime)
  const startTime = startTimeRaw ? formatClassStartTimeForDisplay(startTimeRaw) : ''
  const intro =
    str(row.remark) ||
    str(row.intro) ||
    str(row.description) ||
    str(row.subtitle) ||
    str(row.summary)
  const price = num(row.price ?? row.salePrice ?? row.sale_price ?? row.amount ?? row.payPrice ?? 0)
  return { id, title, startTime, intro, price }
}

/** 首页 `/v1/course/courseList` 嵌套结构：`data.rec_album_result` + `data.course_group_result` */
export type RecAlbumResultItem = {
  id: number
  album_id: number
  thumb_url: string
  description?: string
}

export type CourseGroupResultItem = {
  group_id: number
  group_title: string
  group_remark: string
  course_result: Record<string, unknown>[] | null
}

/**
 * 解析分页里的业务对象（兼容 `data` 直接为数组的旧结构）。
 * 期望形态：`{ page, data: { rec_album_result, course_group_result } }`
 */
export function parseCourseListFeaturedPayload(resData: unknown): {
  recAlbumResult: RecAlbumResultItem[]
  courseGroups: CourseGroupResultItem[]
} {
  const empty = { recAlbumResult: [] as RecAlbumResultItem[], courseGroups: [] as CourseGroupResultItem[] }
  const root = resData as Record<string, unknown> | null | undefined
  if (!root || typeof root !== 'object') return empty

  const tryPayload = (o: Record<string, unknown>) => {
    const albums = o.rec_album_result
    const groups = o.course_group_result
    const recAlbumResult = Array.isArray(albums)
      ? (albums as Record<string, unknown>[]).map((a) => ({
          id: num(a.id),
          album_id: num(a.album_id),
          thumb_url: str(a.thumb_url),
          description: str(a.description),
        }))
      : []
    const courseGroups = Array.isArray(groups)
      ? (groups as Record<string, unknown>[]).map((g) => ({
          group_id: num(g.group_id),
          group_title: str(g.group_title),
          group_remark: str(g.group_remark),
          course_result: Array.isArray(g.course_result)
            ? (g.course_result as Record<string, unknown>[])
            : g.course_result == null
              ? null
              : [],
        }))
      : []
    return { recAlbumResult, courseGroups }
  }

  const inner = root.data
  if (inner && typeof inner === 'object' && !Array.isArray(inner)) {
    const payload = inner as Record<string, unknown>
    const nested = payload.data
    if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
      const got = tryPayload(nested as Record<string, unknown>)
      if (got.recAlbumResult.length || got.courseGroups.length) return got
    }
    const got = tryPayload(payload)
    if (got.recAlbumResult.length || got.courseGroups.length) return got
  }

  return empty
}

/** 分组内课程行 → 列表卡片（含封面、金额展示策略） */
export function mapCourseResultRowToCard(row: Record<string, unknown>): {
  id: string
  title: string
  startTime: string
  intro: string
  price: number
  coverSrc: string
} {
  const base = mapRowToListCourseItem(row)
  const coverSrc = str(row.cover) || str(row.cover_url) || str(row.thumb_url)
  const salePrice = num(row.sale_price)
  const listPrice = num(row.price)
  /** 列表主价：优先非零售价，否则取标价（含双 0 时展示 0） */
  const price = salePrice > 0 ? salePrice : listPrice > 0 ? listPrice : salePrice
  return {
    id: base.id,
    title: base.title,
    startTime: base.startTime,
    intro: base.intro,
    price,
    coverSrc,
  }
}

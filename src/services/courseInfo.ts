import type { OfficialLessonRow } from '@/constants/officialLessons'
import { formatClassStartTimeForDisplay } from '@/utils/formatClassStartTime'
import { httpRequest } from '@/utils/httpClient'

const COURSE_INFO_PATH = '/v1/course/courseInfo'

function str(v: unknown): string {
  return v == null ? '' : String(v)
}

function num(v: unknown): number {
  const n = Number(v)
  return Number.isFinite(n) ? n : 0
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v)
}

function parseContactInfo(v: unknown): Record<string, unknown> | undefined {
  if (isRecord(v)) return v
  if (typeof v !== 'string') return undefined
  const s = v.trim()
  if (!s) return undefined
  try {
    const parsed = JSON.parse(s) as unknown
    return isRecord(parsed) ? parsed : undefined
  } catch {
    return undefined
  }
}

/**
 * 课程详情 `GET /v1/course/courseInfo`，query：`course_id`
 */
export async function fetchCourseCourseInfo(courseId: string | number) {
  return httpRequest({
    url: COURSE_INFO_PATH,
    method: 'GET',
    data: { course_id: courseId },
  })
}

/** 从响应中取出课程对象（兼容 `data` / `data.data`；拦截解包后根即课程对象） */
export function pickCourseInfoObject(resData: unknown): Record<string, unknown> | null {
  const d = resData as Record<string, unknown> | null | undefined
  if (!d || typeof d !== 'object') return null
  const inner = d.data
  if (inner == null || typeof inner !== 'object' || Array.isArray(inner)) {
    if (d.chapter_info != null || d.title || d.course_name || d.course_id != null) {
      return d
    }
    return null
  }
  const o = inner as Record<string, unknown>
  const nested = o.data
  if (nested && typeof nested === 'object' && !Array.isArray(nested)) {
    return nested as Record<string, unknown>
  }
  return o
}

/** 顶栏轮播：`header_cover` → `cover`（`remark_cover` 仅在「简介」tab 展示，避免与简介配图重复） */
export function pickCourseDetailBannerUrls(info: Record<string, unknown>): string[] {
  const ordered: string[] = []
  const add = (u: unknown) => {
    const s = str(u).trim()
    if (s) ordered.push(s)
  }
  add(info.header_cover)
  add(info.cover)

  const fromArray = (arr: unknown) => {
    if (!Array.isArray(arr)) return
    for (const x of arr) {
      if (typeof x === 'string') add(x)
      else if (x && typeof x === 'object') {
        const r = x as Record<string, unknown>
        add(r.url ?? r.src ?? r.thumb_url ?? r.image)
      }
    }
  }
  fromArray(info.images)
  fromArray(info.banners)
  fromArray(info.banner_list)
  fromArray(info.carousel)
  add(info.thumb_url)

  return [...new Set(ordered)]
}

function formatDurationClock(totalSec: number): string {
  if (!Number.isFinite(totalSec) || totalSec <= 0) return ''
  const m = Math.floor(totalSec / 60)
  const s = Math.floor(totalSec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

/** 目录行 meta：时长 + 课程维度「已购买/未购买」（不再用章节 is_free 的免费/付费） */
function formatChapterMeta(durationSec: unknown, isPurchased: boolean, studyStatus: unknown): string {
  const parts: string[] = []
  const clock = formatDurationClock(num(durationSec))
  if (clock) parts.push(`录播·${clock}`)
  else parts.push('录播')
  parts.push(isPurchased ? '已购买' : '未购买')
  const st = num(studyStatus)
  if (st === 0) parts.push('未开始')
  return parts.join('·')
}

/** `chapter_info` → 详情/播放目录用行（`hlsVideoUrl` 优先 HLS） */
export function parseChapterInfoToLessonRows(
  chapterInfo: unknown,
  isPurchased: boolean,
): OfficialLessonRow[] {
  if (!Array.isArray(chapterInfo)) return []
  const out: OfficialLessonRow[] = []
  let episode = 0
  for (const raw of chapterInfo) {
    if (!raw || typeof raw !== 'object') continue
    const ch = raw as Record<string, unknown>
    const videos = ch.chapter_video_info
    if (!Array.isArray(videos) || videos.length === 0) continue
    const v0 = videos[0] as Record<string, unknown>
    const id = str(v0.id)
    if (!id) continue
    episode += 1
    const title = str(ch.title)
    const hls =
      str(v0.hls_video_url) || str(v0.vod_video_url) || str(v0.video_url) || undefined
    const catalogLine = title
    const meta = formatChapterMeta(v0.duration, isPurchased, v0.study_status)
    out.push({
      id,
      episode,
      title,
      meta,
      catalogLine,
      hlsVideoUrl: hls,
    })
  }
  return out
}

export type CourseDetailViewModel = {
  title: string
  remark: string
  description: string
  remarkCoverUrl: string
  classStartTime: string
  /** 接口 `is_purchased === 1` 为已购买 */
  isPurchased: boolean
  /** 售价（含 0，与接口 `sale_price` 一致） */
  salePrice: number
  /** 原价/划线价（含 0，与接口 `price` 一致） */
  listPrice: number
  metaLine: string
  /** 课程联系信息（含 `wechat_link`） */
  contactInfo?: Record<string, unknown>
  bannerUrls: string[]
  chapters: OfficialLessonRow[]
}

export function courseInfoToViewModel(info: Record<string, unknown>): CourseDetailViewModel {
  const title = str(info.title) || str(info.course_name) || str(info.name)
  const remark = str(info.remark)
  const description = str(info.description)
  const remarkCoverUrl = str(
    info.remark_cover ?? info.remarkCover ?? info.remark_cover_url ?? info.remarkCoverUrl,
  ).trim()
  const classStartTimeRaw = str(info.class_start_time)
  const classStartTime = classStartTimeRaw ? formatClassStartTimeForDisplay(classStartTimeRaw) : ''

  const saleP = num(info.sale_price)
  const listP = num(info.price)
  const salePrice = saleP
  const listPrice = listP

  const preset = str(info.stats_line ?? info.statistics_desc ?? info.sub_title)
  const parts: string[] = []
  if (preset) {
    parts.push(preset)
  } else {
    const c = num(info.concerned_total)
    const h = num(info.heat_total)
    if (c > 0) parts.push(`${c}人感兴趣`)
    if (h > 0) parts.push(`${h}热度`)
  }
  const metaLine = parts.join(' · ')
  const isPurchased = !!info.is_purchased
  const contactInfo = parseContactInfo(info.contact_info)

  return {
    title,
    remark,
    description,
    remarkCoverUrl,
    classStartTime,
    isPurchased,
    salePrice,
    listPrice,
    metaLine,
    contactInfo,
    bannerUrls: pickCourseDetailBannerUrls(info),
    chapters: parseChapterInfoToLessonRows(info.chapter_info, isPurchased),
  }
}

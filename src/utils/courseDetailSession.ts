/**
 * 课程详情 → 播放页 共用的**内存**数据（不写 `storage`，仅保留 token 等由 auth 模块持久化）。
 * 从详情页拉取 `courseInfo` 后写入；播放页凭 URL `courseId` 读取。
 */

export type CourseDetailLessonDraft = {
  title: string
  hlsVideoUrl: string
}

export type CourseDetailCatalogItem = {
  id: string
  catalogLine: string
}

export type CourseDetailSession = {
  courseId: string
  title: string
  isPurchased: boolean
  /** 详情接口 `sale_price`，用于播放页「去购买」支付弹窗 */
  salePrice?: number
  /** 详情接口 `contact_info`，用于展示联系顾问二维码 */
  contactInfo?: Record<string, unknown>
  catalog: CourseDetailCatalogItem[]
  lessonDrafts: Record<string, CourseDetailLessonDraft>
}

let session: CourseDetailSession | null = null

export function setCourseDetailSession(next: CourseDetailSession | null) {
  session = next
}

/** 仅当 `courseId` 与最近一次详情写入一致时命中 */
export function getCourseDetailSession(courseId: string): CourseDetailSession | null {
  if (!courseId || !session || session.courseId !== courseId) return null
  return session
}

export function getLessonPlaybackDraft(courseId: string, lessonId: string): CourseDetailLessonDraft | null {
  const s = getCourseDetailSession(courseId)
  return s?.lessonDrafts[lessonId] ?? null
}

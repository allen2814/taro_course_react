/** 课程详情 / 学习计划详情「正式课」目录；播放页目录与之共用 */
export type OfficialLessonRow = {
  id: string
  episode: number
  /** 详情页列表主文案 */
  title: string
  meta: string
  /** 播放页目录：第N课 | 标题 */
  catalogLine: string
  /** 接口 `chapter_info` 课时：播放地址由详情页写入 `courseDetailSession` 供播放页读取 */
  hlsVideoUrl?: string
}

/** 与「共 N 节」展示一致 */
export const OFFICIAL_LESSON_TOTAL = 28

/** 演示用视频（小程序需在后台配置 downloadFile / 媒体业务域名） */
export const LESSON_DEMO_VIDEO_SRC =
  'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/2minute-demo.mp4'

const STEMS = [
  '短片爆款解析：3秒抓住读者的黄金开头法则',
  '人物弧光与冲突设计：让读者站队',
  '情节推进与节奏把控',
  '对话写作：潜台词与信息差',
  '开篇结构：钩子、铺垫与 payoff',
  '类型文套路拆解与反套路',
  '改稿清单：从逻辑到语感',
  '连载期读者留存与断章技巧',
] as const

function formatMeta(episode: number): string {
  if (episode === 1) return '录播·30:32·学习中'
  if (episode <= 6) return '录播·28:15·未开始'
  return '录播·25:00·未开始'
}

export const OFFICIAL_LESSONS: OfficialLessonRow[] = Array.from(
  { length: OFFICIAL_LESSON_TOTAL },
  (_, i) => {
    const episode = i + 1
    const stem = STEMS[i % STEMS.length]
    const catalogLine = `第${episode}课 | ${stem}`
    return {
      id: `l${episode}`,
      episode,
      title: `${episode}. ${stem}`,
      meta: formatMeta(episode),
      catalogLine,
    }
  },
)

export function getOfficialLessonById(id: string): OfficialLessonRow | undefined {
  return OFFICIAL_LESSONS.find((l) => l.id === id)
}

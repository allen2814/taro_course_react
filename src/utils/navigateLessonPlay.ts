import Taro from '@tarojs/taro'

/** 正式课 / 今日课堂 → 课时播放页（分包）；`courseId` 与详情页课程 id 一致时播放页可读接口写入的目录缓存 */
export function navigateToLessonPlay(lessonId: string, courseId?: string) {
  const q = encodeURIComponent(lessonId)
  let url = `/packageCourse/pages/lessonPlay/index?id=${q}`
  if (courseId) {
    url += `&courseId=${encodeURIComponent(courseId)}`
  }
  Taro.navigateTo({ url })
}

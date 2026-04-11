import Taro from '@tarojs/taro'

/** 正式课 / 今日课堂 → 课时播放页（分包） */
export function navigateToLessonPlay(lessonId: string) {
  const q = encodeURIComponent(lessonId)
  Taro.navigateTo({
    url: `/packageCourse/pages/lessonPlay/index?id=${q}`,
  })
}

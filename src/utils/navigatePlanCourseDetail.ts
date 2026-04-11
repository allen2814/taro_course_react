import Taro from '@tarojs/taro'

/** 学习计划内 CommonCover → 课程目录详情（分包页） */
export function navigateToPlanCourseDetail(id: string) {
  const q = encodeURIComponent(id)
  Taro.navigateTo({
    url: `/packageCourse/pages/planCourseDetail/index?id=${q}`,
  })
}

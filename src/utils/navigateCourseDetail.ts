import Taro from '@tarojs/taro'

/** 与 `app.config` 分包 `root` + `pages` 一致；须以 `/` 开头，否则会被当成相对当前页路径 */
export function navigateToCourseDetail(id: string) {
  const q = encodeURIComponent(id)
  Taro.navigateTo({
    url: `/packageCourse/pages/detail/index?id=${q}`,
  })
}

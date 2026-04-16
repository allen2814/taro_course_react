import Taro from '@tarojs/taro'

export const APP_HOME_PAGE_PATH = '/pages/index/index'

/** 回到应用首页（当前工程未配置 tabBar，不能用 switchTab） */
export function reLaunchToAppHome() {
  void Taro.reLaunch({ url: APP_HOME_PAGE_PATH })
}

/**
 * 登录成功后的去向：从课程详情等页 `navigateTo` 登录时，应回到上一页而非首页。
 * 仅当栈中只有登录页（无返回目标）时才 `reLaunch` 首页。
 */
export function navigateBackAfterLoginOrFallbackHome() {
  try {
    const pages = Taro.getCurrentPages()
    if (pages.length > 1) {
      void Taro.navigateBack()
      return
    }
  } catch {
    /* ignore */
  }
  reLaunchToAppHome()
}

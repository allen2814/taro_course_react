import Taro from '@tarojs/taro'

export const APP_HOME_PAGE_PATH = '/pages/index/index'

/** 回到应用首页（当前工程未配置 tabBar，不能用 switchTab） */
export function reLaunchToAppHome() {
  void Taro.reLaunch({ url: APP_HOME_PAGE_PATH })
}

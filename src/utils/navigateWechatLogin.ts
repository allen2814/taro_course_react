import Taro from '@tarojs/taro'

/** 微信登录页（分包 `packageWechatLogin`，仅 UI、不接接口） */
export function navigateToWechatLogin() {
  Taro.navigateTo({
    url: '/packageWechatLogin/pages/wechatLogin/index',
  })
}

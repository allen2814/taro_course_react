/**
 * 登录相关运行时判断（勿在此引入 request / 重模块，避免小程序循环依赖）。
 */
import Taro from '@tarojs/taro'

export function isWechatMiniProgramRuntime(): boolean {
  try {
    return Taro.getEnv() === Taro.ENV_TYPE.WEAPP
  } catch {
    return false
  }
}

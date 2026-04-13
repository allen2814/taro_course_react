import Taro from '@tarojs/taro'

/** 登录接口 type 字段：ios | android（其余平台归到 android） */
export function getLoginClientType(): 'ios' | 'android' {
  try {
    const p = Taro.getSystemInfoSync().platform?.toLowerCase?.() ?? ''
    if (p === 'ios') return 'ios'
    return 'android'
  } catch {
    return 'android'
  }
}

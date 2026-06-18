import Taro from '@tarojs/taro'

const AUTH_TOKEN_KEY = 'auth_token'

export function getAuthToken(): string {
  const token = Taro.getStorageSync(AUTH_TOKEN_KEY)
  return typeof token === 'string' ? token : ''
}

export function hasAuthToken(): boolean {
  return getAuthToken().length > 0
}

export function setAuthToken(token: string) {
  Taro.setStorageSync(AUTH_TOKEN_KEY, token)
}

export function clearAuthToken() {
  Taro.removeStorageSync(AUTH_TOKEN_KEY)
}

/** 登录成功后写入 token（后续可替换为真实接口） */
export async function performLogin(): Promise<void> {
  setAuthToken('logged_in')
}

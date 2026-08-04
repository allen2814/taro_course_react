import Taro from '@tarojs/taro'

import { API_CONFIG } from '@/constants/env'

type RequestMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'OPTIONS' | 'HEAD' | 'TRACE' | 'CONNECT'

type RequestOptions = {
  url: string
  method?: RequestMethod
  data?: Record<string, unknown> | unknown
  header?: Record<string, string>
  timeout?: number
}

function resolveUrl(url: string) {
  if (/^https?:\/\//.test(url)) {
    return url
  }

  const path = url.startsWith('/') ? url : `/${url}`
  return `${API_CONFIG.baseURL}${path}`
}

export async function request<T = unknown>(options: RequestOptions): Promise<T> {
  const { url, method = 'GET', data, header, timeout = API_CONFIG.timeout } = options

  const response = await Taro.request({
    url: resolveUrl(url),
    method,
    data,
    timeout,
    header: {
      'Content-Type': 'application/json',
      ...header,
    },
  })

  if (response.statusCode < 200 || response.statusCode >= 300) {
    throw new Error(`请求失败(${response.statusCode})`)
  }

  return response.data as T
}

export const http = {
  get: <T = unknown>(url: string, data?: Record<string, unknown>, header?: Record<string, string>) =>
    request<T>({ url, method: 'GET', data, header }),
  post: <T = unknown>(url: string, data?: unknown, header?: Record<string, string>) =>
    request<T>({ url, method: 'POST', data, header }),
}

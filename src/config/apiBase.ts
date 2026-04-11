/**
 * 接口根地址（无末尾 `/`）。
 * 在根目录 `.env.development` / `.env.production` 中配置 `TARO_APP_API_BASE`，修改后需重新编译。
 */
export function getApiBaseUrl(): string {
  return (process.env.TARO_APP_API_BASE ?? '').trim().replace(/\/$/, '')
}

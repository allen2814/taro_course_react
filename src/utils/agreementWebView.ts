import Taro from '@tarojs/taro'

/** 仅允许在小程序 web-view 中打开的协议域名与路径前缀（防任意链接跳转） */
const AGREEMENT_WEBVIEW_URL_PREFIX = 'https://d.zuidie.net/article/rabbit_u/'

export function isAgreementWebViewUrl(url: string): boolean {
  try {
    const u = new URL(url.trim())
    return u.protocol === 'https:' && u.href.startsWith(AGREEMENT_WEBVIEW_URL_PREFIX)
  } catch {
    return false
  }
}

/**
 * 在小程序内打开协议 H5（`web-view` 页）。
 * 须在微信公众平台配置「业务域名」为 `d.zuidie.net`（含下载校验文件）。
 */
export function navigateToAgreementWebView(url: string, title: string) {
  if (!isAgreementWebViewUrl(url)) {
    void Taro.showToast({ title: '链接无效', icon: 'none' })
    return
  }
  const q = encodeURIComponent(url)
  const t = encodeURIComponent(title)
  void Taro.navigateTo({
    url: `/packageWechatLogin/pages/agreementWebview/index?url=${q}&title=${t}`,
  })
}

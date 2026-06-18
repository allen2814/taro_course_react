import { WebView } from '@tarojs/components'
import { useRouter } from '@tarojs/taro'

export default function WebViewPage() {
  const { url: urlParam = '' } = useRouter().params
  const rawUrl = Array.isArray(urlParam) ? urlParam[0] : urlParam
  const src = decodeURIComponent(rawUrl ?? '')

  return <WebView src={src} />
}

import { Text, View, WebView } from '@tarojs/components'
import Taro, { getCurrentInstance } from '@tarojs/taro'
import { useEffect, useState } from 'react'

import { isAgreementWebViewUrl } from '@/utils/agreementWebView'

export default function AgreementWebviewPage() {
  const [src, setSrc] = useState('')

  useEffect(() => {
    const p = getCurrentInstance()?.router?.params
    const raw = p?.url ? decodeURIComponent(p.url) : ''
    if (!raw || !isAgreementWebViewUrl(raw)) return
    setSrc(raw)
    const title = p?.title ? decodeURIComponent(p.title) : '协议'
    void Taro.setNavigationBarTitle({ title })
  }, [])

  if (!src) {
    return (
      <View className='box-border flex h-screen w-full flex-col items-center justify-center bg-white px-6'>
        <Text className='text-center text-[14px] leading-relaxed text-[#a6a7af]'>
          无法打开该页面。请确认已在微信公众平台配置业务域名 d.zuidie.net，且链接在白名单内。
        </Text>
      </View>
    )
  }

  return <WebView className='h-screen w-full' src={src} />
}

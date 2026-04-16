import { Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useDidShow } from '@tarojs/plugin-framework-react/dist/runtime'
import type { FC } from 'react'
import { useEffect, useState } from 'react'

import { hasAuthToken } from '@/utils/authStorage'
import { navigateToWechatLogin } from '@/utils/navigateWechatLogin'

const DISMISSED_KEY = 'index_login_prompt_dismissed'

export type IndexLoginPromptBarProps = {
  /** 首页 Tab：1 学习计划、2 我的课程 */
  activeTab: number
}

/**
 * 未登录时仅在「学习计划」「我的课程」底部展示；点击登录进分包登录页。
 * 关闭状态持久化到本地，避免与接口层自动跳转登录冲突（见 {@link HttpRequestOptions.authRedirectOnMissingToken}）。
 */
export const IndexLoginPromptBar: FC<IndexLoginPromptBarProps> = ({ activeTab }) => {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return Taro.getStorageSync(DISMISSED_KEY) === '1'
    } catch {
      return false
    }
  })
  const [loggedIn, setLoggedIn] = useState(() => hasAuthToken())

  useDidShow(() => {
    setLoggedIn(hasAuthToken())
  })

  useEffect(() => {
    const id = setInterval(() => {
      setLoggedIn(hasAuthToken())
    }, 500)
    return () => clearInterval(id)
  }, [])

  const visible = !loggedIn && !dismissed && (activeTab === 1 || activeTab === 2)

  if (!visible) {
    return null
  }

  return (
    <View
      className='pointer-events-none fixed left-0 right-0 z-[10000] flex justify-center px-5'
      style={{ bottom: 'calc(env(safe-area-inset-bottom) + 16px)' }}
    >
      <View className='box-border flex min-h-[57px] w-[335px] max-w-full flex-row items-center rounded-[18px] bg-[#000000ad] py-[10px] pl-[14px] pr-[10px] pointer-events-auto'>
        <Text className='min-w-0 flex-1 pr-2 text-[13px] font-normal leading-snug tracking-[0.78px] text-white'>
          登录解锁更多优质课程，畅学无阻！
        </Text>
        <View
          className='box-border flex w-[69px] shrink-0 items-center justify-center rounded-[6px] bg-[#ff5730] px-[10px] py-[6px]'
          onClick={() => navigateToWechatLogin()}
        >
          <Text className='whitespace-nowrap text-[13px] font-normal leading-normal tracking-[0.78px] text-white'>
            立即登录
          </Text>
        </View>
        <View
          className='ml-1 flex h-[28px] w-[28px] shrink-0 items-center justify-center'
          onClick={() => {
            try {
              Taro.setStorageSync(DISMISSED_KEY, '1')
            } catch {
              /* 忽略 */
            }
            setDismissed(true)
          }}
        >
          <Text className='text-[18px] font-light leading-none text-white'>×</Text>
        </View>
      </View>
    </View>
  )
}

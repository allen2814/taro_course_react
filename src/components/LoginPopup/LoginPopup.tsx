import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'

import { LOGIN_POPUP } from '@/constants/loginPopup'

type LoginPopupProps = {
  visible: boolean
  onClose: () => void
  onLoginSuccess?: () => void
}

import { WEBVIEW_PAGE } from '@/constants/pageHeader'

function openAgreementPage(url: string) {
  void Taro.navigateTo({
    url: `${WEBVIEW_PAGE.path}?url=${encodeURIComponent(url)}`,
  })
}

export function LoginPopup({ visible, onClose, onLoginSuccess }: LoginPopupProps) {
  const [agreed, setAgreed] = useState(false)

  if (!visible) return null

  const handleClose = () => {
    setAgreed(false)
    onClose()
  }

  const handleLogin = () => {
    if (!agreed) {
      void Taro.showToast({ title: '请先阅读并同意相关协议', icon: 'none' })
      return
    }
    onLoginSuccess?.()
    setAgreed(false)
    onClose()
  }

  const {
    width,
    height,
    background,
    borderRadiusTop,
    paddingTop,
    paddingX,
    closeIcon,
    closeSize,
    checkboxUnchecked,
    checkboxChecked,
    checkboxSize,
    userAgreementUrl,
    privacyPolicyUrl,
  } = LOGIN_POPUP

  const agreementLineHeight = 18.82

  return (
    <View className='fixed inset-0 z-[9999] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={handleClose} />
      <View
        className='absolute bottom-0 left-0 box-border w-full overflow-hidden'
        style={{
          width: `${width}px`,
          height: `${height}px`,
          backgroundColor: background,
          paddingTop: `${paddingTop}px`,
          paddingLeft: `${paddingX}px`,
          paddingRight: `${paddingX}px`,
          borderTopLeftRadius: `${borderRadiusTop}px`,
          borderTopRightRadius: `${borderRadiusTop}px`,
        }}
      >
        <View
          className='absolute box-border flex items-center justify-center'
          style={{
            top: `${paddingTop}px`,
            right: `${paddingX}px`,
            width: `${closeSize}px`,
            height: `${closeSize}px`,
          }}
          onClick={handleClose}
        >
          <Image
            className='block'
            style={{ width: `${closeSize}px`, height: `${closeSize}px` }}
            src={closeIcon}
            mode='aspectFit'
          />
        </View>

        <Text
          className='block text-center text-[19px] font-bold leading-[30px] text-[#f7f7f7] opacity-90'
          style={{ marginTop: `${35 - paddingTop}px` }}
        >
          登录解锁视频创作功能
        </Text>

        <Text className='mt-[12px] block self-stretch text-center text-[13px] font-normal leading-normal text-[#d0d0d0] opacity-90'>
          新用户登录立领100积分（有效期7天）
        </Text>

        <View
          className='mt-[26px] box-border flex h-[40px] w-[343px] items-center justify-center rounded-[20px] bg-[#6366F1]'
          onClick={handleLogin}
        >
          <Text className='text-[14px] font-medium leading-[18px] text-white'>立即登录</Text>
        </View>

        <Text
          className='mt-[16px] block text-center text-[13px] font-normal leading-normal text-[#f7f7f7] opacity-90'
          onClick={handleClose}
        >
          取消
        </Text>

        <View className='mt-[27px] box-border flex w-full flex-row items-start'>
          <View
            className='box-border flex shrink-0 items-center justify-center'
            style={{
              width: `${checkboxSize}px`,
              height: `${agreementLineHeight}px`,
            }}
            onClick={() => setAgreed((prev) => !prev)}
          >
            <Image
              className='block'
              style={{ width: `${checkboxSize}px`, height: `${checkboxSize}px` }}
              src={agreed ? checkboxChecked : checkboxUnchecked}
              mode='aspectFit'
            />
          </View>
          <Text className='ml-[8px] min-w-0 flex-1 text-[13px] font-normal leading-[18.82px]'>
            <Text className='text-[#a6a7af]'>我已阅读并同意</Text>
            <Text className='text-[#6366f1]' onClick={() => openAgreementPage(userAgreementUrl)}>
              《兔U用户协议》
            </Text>
            <Text className='text-[#6366f1]' onClick={() => openAgreementPage(privacyPolicyUrl)}>
              《隐私协议》
            </Text>
          </Text>
        </View>
      </View>
    </View>
  )
}

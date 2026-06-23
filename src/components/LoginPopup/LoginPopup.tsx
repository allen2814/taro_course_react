import { Image, Text, View } from '@tarojs/components'
import { useState } from 'react'

import { AgreementCheckboxRow } from '@/components/AgreementCheckboxRow/AgreementCheckboxRow'
import { AgreementConfirmPopup } from '@/components/AgreementConfirmPopup/AgreementConfirmPopup'
import { LOGIN_POPUP } from '@/constants/loginPopup'

type LoginPopupProps = {
  visible: boolean
  onClose: () => void
  onLoginSuccess?: () => void
}

const LOGIN_AGREEMENTS = [
  { label: '《兔U用户协议》', url: LOGIN_POPUP.userAgreementUrl },
  { label: '《隐私协议》', url: LOGIN_POPUP.privacyPolicyUrl },
] as const

export function LoginPopup({ visible, onClose, onLoginSuccess }: LoginPopupProps) {
  const [agreed, setAgreed] = useState(false)
  const [popupVisible, setPopupVisible] = useState(false)
  const [activeAgreementIndex, setActiveAgreementIndex] = useState(0)
  const [loginAfterAgree, setLoginAfterAgree] = useState(false)

  if (!visible) return null

  const activeAgreement = LOGIN_AGREEMENTS[activeAgreementIndex] ?? LOGIN_AGREEMENTS[0]

  const handleClose = () => {
    setAgreed(false)
    setPopupVisible(false)
    setLoginAfterAgree(false)
    onClose()
  }

  const openAgreementPopup = (index: number, triggerLoginAfter = false) => {
    setActiveAgreementIndex(index)
    setLoginAfterAgree(triggerLoginAfter)
    setPopupVisible(true)
  }

  const handleLogin = () => {
    if (!agreed) {
      openAgreementPopup(0, true)
      return
    }
    onLoginSuccess?.()
    setAgreed(false)
    onClose()
  }

  const handleConfirm = () => {
    setAgreed(true)
    setPopupVisible(false)
    if (loginAfterAgree) {
      setLoginAfterAgree(false)
      onLoginSuccess?.()
      setAgreed(false)
      onClose()
    }
  }

  const handleCloseAgreementPopup = () => {
    setLoginAfterAgree(false)
    setPopupVisible(false)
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

        <View className='mt-[27px] box-border w-full'>
          <AgreementCheckboxRow
            agreed={agreed}
            checkboxUnchecked={checkboxUnchecked}
            checkboxChecked={checkboxChecked}
            checkboxSize={checkboxSize}
            agreementLineHeight={agreementLineHeight}
            agreements={[...LOGIN_AGREEMENTS]}
            centered={false}
            onToggle={() => setAgreed((prev) => !prev)}
            onAgreementClick={(index) => openAgreementPopup(index, false)}
          />
        </View>
      </View>

      <AgreementConfirmPopup
        visible={popupVisible}
        title={activeAgreement.label}
        agreementUrl={activeAgreement.url}
        onClose={handleCloseAgreementPopup}
        onConfirm={handleConfirm}
      />
    </View>
  )
}

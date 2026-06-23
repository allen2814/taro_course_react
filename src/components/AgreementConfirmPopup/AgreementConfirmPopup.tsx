import { Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { AGREEMENT_CONFIRM_POPUP } from '@/constants/agreementConfirmPopup'
import { WEBVIEW_PAGE } from '@/constants/pageHeader'

type AgreementConfirmPopupProps = {
  visible: boolean
  title: string
  agreementUrl: string
  onClose: () => void
  onConfirm: () => void
}

function openAgreementPage(url: string) {
  void Taro.navigateTo({
    url: `${WEBVIEW_PAGE.path}?url=${encodeURIComponent(url)}`,
  })
}

export function AgreementConfirmPopup({
  visible,
  title,
  agreementUrl,
  onClose,
  onConfirm,
}: AgreementConfirmPopupProps) {
  const {
    width,
    background,
    borderRadius,
    paddingTop,
    paddingBottom,
    paddingX,
    titleToDescGap,
    descToLinkGap,
    linkToButtonGap,
    buttonHeight,
    buttonRadius,
    buttonBackground,
    cancelGap,
  } = AGREEMENT_CONFIRM_POPUP

  if (!visible) {
    return null
  }

  const handleConfirm = () => {
    onConfirm()
    onClose()
  }

  return (
    <View className='fixed inset-0 z-[10000] box-border flex items-center justify-center px-[32px]'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='relative z-[1] box-border w-full overflow-hidden'
        style={{
          width: `${width}px`,
          maxWidth: '100%',
          backgroundColor: background,
          paddingTop: `${paddingTop}px`,
          paddingBottom: `${paddingBottom}px`,
          paddingLeft: `${paddingX}px`,
          paddingRight: `${paddingX}px`,
          borderRadius: `${borderRadius}px`,
        }}
      >
        <Text className='block text-center text-[17px] font-bold leading-normal text-[#f7f7f7]'>
          {title}
        </Text>
        <Text
          className='block text-center text-[13px] font-normal leading-normal text-[#d0d0d0]'
          style={{ marginTop: `${titleToDescGap}px` }}
        >
          请仔细阅读并理解相关协议内容，确认后将视为同意该协议。
        </Text>
        <Text
          className='block text-center text-[13px] font-normal leading-normal text-[#6366f1]'
          style={{ marginTop: `${descToLinkGap}px` }}
          onClick={() => openAgreementPage(agreementUrl)}
        >
          查看全文
        </Text>
        <View
          className='box-border flex w-full items-center justify-center'
          style={{
            marginTop: `${linkToButtonGap}px`,
            height: `${buttonHeight}px`,
            borderRadius: `${buttonRadius}px`,
            backgroundColor: buttonBackground,
          }}
          onClick={handleConfirm}
        >
          <Text className='text-[14px] font-medium leading-normal text-[#ffffff]'>同意并继续</Text>
        </View>
        <Text
          className='block text-center text-[13px] font-normal leading-normal text-[#8d8c91]'
          style={{ marginTop: `${cancelGap}px` }}
          onClick={onClose}
        >
          取消
        </Text>
      </View>
    </View>
  )
}

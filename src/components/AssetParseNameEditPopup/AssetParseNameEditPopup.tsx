import { Input, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useState } from 'react'

import { ASSET_PARSE_NAME_MAX_LENGTH } from '@/constants/assetParseCopy'
import { ASSET_PARSE_EDIT_PAGE } from '@/constants/assetParseEdit'

type AssetParseNameEditPopupProps = {
  visible: boolean
  value: string
  title: string
  placeholder: string
  onClose: () => void
  onConfirm: (value: string) => void
}

export function AssetParseNameEditPopup({
  visible,
  value,
  title,
  placeholder,
  onClose,
  onConfirm,
}: AssetParseNameEditPopupProps) {
  const [draft, setDraft] = useState(value)
  const popup = ASSET_PARSE_EDIT_PAGE.nameEditPopup

  useEffect(() => {
    if (visible) {
      setDraft(value)
    }
  }, [visible, value])

  if (!visible) {
    return null
  }

  const handleConfirm = () => {
    const trimmed = draft.trim()
    if (!trimmed) {
      void Taro.showToast({ title: placeholder, icon: 'none' })
      return
    }
    onConfirm(trimmed)
    onClose()
  }

  return (
    <View className='fixed inset-0 z-[10000] box-border flex items-center justify-center px-[16px]'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='relative z-[1] box-border flex w-full flex-col items-center'
        catchMove
        style={{
          width: `${popup.width}px`,
          maxWidth: '100%',
          paddingTop: `${popup.paddingTop}px`,
          paddingLeft: `${popup.paddingX}px`,
          paddingRight: `${popup.paddingX}px`,
          paddingBottom: `${popup.paddingTop}px`,
          borderRadius: `${popup.borderRadius}px`,
          backgroundColor: popup.background,
        }}
      >
        <Text className='w-full text-center text-[15px] font-medium leading-normal text-[#ffffff]'>
          {title}
        </Text>

        <View
          className='box-border flex w-full flex-row items-center justify-between'
          style={{
            marginTop: `${popup.titleToInputGap}px`,
            height: `${popup.inputHeight}px`,
            paddingLeft: `${popup.inputPaddingX}px`,
            paddingRight: `${popup.inputPaddingX}px`,
            borderRadius: `${popup.inputRadius}px`,
            backgroundColor: popup.inputBackground,
          }}
        >
          <Input
            className='min-w-0 flex-1 text-[13px] font-normal leading-normal text-[#f7f7f7]'
            placeholder={placeholder}
            placeholderClass='text-[13px] font-normal leading-normal text-[#a5a5a5]'
            value={draft}
            maxlength={ASSET_PARSE_NAME_MAX_LENGTH}
            focus
            onInput={(event) => setDraft(event.detail.value.slice(0, ASSET_PARSE_NAME_MAX_LENGTH))}
          />
          <Text className='ml-[8px] shrink-0 text-[13px] font-normal leading-normal text-[#a5a5a5]'>
            {draft.length}/{ASSET_PARSE_NAME_MAX_LENGTH}
          </Text>
        </View>

        <View
          className='box-border flex w-full flex-row'
          style={{ marginTop: `${popup.inputToActionsGap}px`, gap: `${popup.buttonGap}px` }}
        >
          <View
            className='box-border flex min-w-0 flex-1 items-center justify-center'
            style={{
              height: `${popup.buttonHeight}px`,
              borderRadius: `${popup.buttonRadius}px`,
              backgroundColor: popup.cancelBackground,
            }}
            onClick={onClose}
          >
            <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>取消</Text>
          </View>
          <View
            className='box-border flex min-w-0 flex-1 items-center justify-center'
            style={{
              height: `${popup.buttonHeight}px`,
              borderRadius: `${popup.buttonRadius}px`,
              backgroundColor: popup.confirmBackground,
            }}
            onClick={handleConfirm}
          >
            <Text className='text-[15px] font-medium leading-normal text-[#ffffff]'>确定</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

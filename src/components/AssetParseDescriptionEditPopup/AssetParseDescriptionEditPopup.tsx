import { Text, Textarea, View } from '@tarojs/components'
import { useEffect, useState } from 'react'

import { ASSET_PARSE_DESCRIPTION_MAX_LENGTH } from '@/constants/assetParseCopy'
import { ASSET_PARSE_EDIT_PAGE } from '@/constants/assetParseEdit'

type AssetParseDescriptionEditPopupProps = {
  visible: boolean
  value: string
  title: string
  placeholder: string
  onClose: () => void
  onConfirm: (value: string) => void
}

export function AssetParseDescriptionEditPopup({
  visible,
  value,
  title,
  placeholder,
  onClose,
  onConfirm,
}: AssetParseDescriptionEditPopupProps) {
  const [draft, setDraft] = useState(value)
  const popup = ASSET_PARSE_EDIT_PAGE.descriptionEditPopup

  useEffect(() => {
    if (visible) {
      setDraft(value)
    }
  }, [visible, value])

  if (!visible) {
    return null
  }

  const handleConfirm = () => {
    onConfirm(draft.trim())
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
          paddingBottom: `${popup.paddingBottom}px`,
          borderRadius: `${popup.borderRadius}px`,
          backgroundColor: popup.background,
        }}
      >
        <View className='relative box-border w-full'>
          <Text className='block w-full text-center text-[15px] font-medium leading-normal text-[#ffffff]'>
            {title}
          </Text>
          <Text className='absolute right-0 top-0 text-[13px] font-normal leading-normal text-[#a5a5a5]'>
            {draft.length}/{ASSET_PARSE_DESCRIPTION_MAX_LENGTH}
          </Text>
        </View>

        <Textarea
          className='box-border w-full text-[13px] font-normal leading-normal text-[#f7f7f7]'
          style={{
            marginTop: `${popup.titleToContentGap}px`,
            width: '100%',
            height: `${popup.contentHeight}px`,
            borderRadius: `${popup.contentRadius}px`,
            backgroundColor: popup.contentBackground,
            padding: `${popup.contentPaddingY}px ${popup.contentPaddingX}px`,
            boxSizing: 'border-box',
          }}
          placeholder={placeholder}
          placeholderClass='text-[13px] font-normal leading-normal text-[#a5a5a5]'
          value={draft}
          maxlength={ASSET_PARSE_DESCRIPTION_MAX_LENGTH}
          focus
          onInput={(event) =>
            setDraft(event.detail.value.slice(0, ASSET_PARSE_DESCRIPTION_MAX_LENGTH))
          }
        />

        <View
          className='box-border flex w-full items-center justify-center'
          style={{
            marginTop: `${popup.contentToActionsGap}px`,
            height: `${popup.buttonHeight}px`,
            borderRadius: `${popup.buttonRadius}px`,
            backgroundColor: popup.confirmBackground,
          }}
          onClick={handleConfirm}
        >
          <Text className='text-[15px] font-bold leading-normal text-[#ffffff]'>确定</Text>
        </View>
      </View>
    </View>
  )
}

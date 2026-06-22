import { Input, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useEffect, useState } from 'react'

import { CREATE_STORY_PAGE, isFilmNameInvalid } from '@/constants/createStory'

type EditFilmNamePopupProps = {
  visible: boolean
  value: string
  onClose: () => void
  onConfirm: (value: string) => void
}

export function EditFilmNamePopup({ visible, value, onClose, onConfirm }: EditFilmNamePopupProps) {
  const [draft, setDraft] = useState(value)
  const { filmName, editFilmNamePopup: popup } = CREATE_STORY_PAGE

  useEffect(() => {
    if (visible) {
      setDraft(value)
    }
  }, [visible, value])

  if (!visible) return null

  const handleInput = (nextValue: string) => {
    if (isFilmNameInvalid(nextValue)) {
      return
    }
    setDraft(nextValue.slice(0, filmName.maxLength))
  }

  const handleConfirm = () => {
    const trimmed = draft.trim()
    if (!trimmed) {
      void Taro.showToast({ title: '请输入短片名称', icon: 'none' })
      return
    }
    if (isFilmNameInvalid(trimmed)) {
      void Taro.showToast({ title: filmName.invalidCharsHint, icon: 'none' })
      return
    }
    onConfirm(trimmed)
    onClose()
  }

  return (
    <View className='fixed inset-0 z-[9999] box-border flex items-center justify-center'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='relative box-border flex flex-col items-center'
        catchMove
        style={{
          width: `${popup.width}px`,
          paddingTop: `${popup.paddingTop}px`,
          paddingLeft: `${popup.paddingX}px`,
          paddingRight: `${popup.paddingX}px`,
          paddingBottom: `${popup.paddingTop}px`,
          borderRadius: `${popup.borderRadius}px`,
          backgroundColor: popup.background,
        }}
      >
        <Text className='w-full text-center text-[15px] font-medium leading-normal text-[#ffffff]'>
          编辑短片名称
        </Text>

        <View
          className='box-border flex w-full flex-row items-center justify-between'
          style={{
            marginTop: `${popup.titleToInputGap}px`,
            padding: '14px 16px',
            borderRadius: `${popup.inputRadius}px`,
            backgroundColor: popup.inputBackground,
          }}
        >
          <Input
            className='min-w-0 flex-1 text-[13px] font-normal leading-normal text-[#f7f7f7]'
            placeholder={filmName.editPlaceholder}
            placeholderClass='text-[13px] font-normal leading-normal text-[#8e8e93]'
            value={draft}
            maxlength={filmName.maxLength}
            focus
            onInput={(event) => handleInput(event.detail.value)}
          />
          <Text className='ml-[8px] shrink-0 text-[13px] font-normal leading-normal text-[#8e8e93]'>
            {draft.length}/{filmName.maxLength}
          </Text>
        </View>

        <Text
          className='text-center text-[11px] font-normal leading-normal text-[#8e8e93]'
          style={{
            marginTop: `${popup.inputToHintGap}px`,
            width: `${popup.hintWidth}px`,
          }}
        >
          {filmName.invalidCharsHint}
        </Text>

        <View
          className='box-border flex w-full flex-row gap-[12px]'
          style={{ marginTop: `${popup.hintToActionsGap}px` }}
        >
          <View
            className='box-border flex flex-1 items-center justify-center'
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
            className='box-border flex flex-1 items-center justify-center'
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

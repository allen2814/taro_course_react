import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { CREATE_MODE_POPUP, type CreateModeOption } from '@/constants/createModePopup'

type CreateModePopupProps = {
  visible: boolean
  onClose: () => void
  onNavigateCreate: () => void
}

function CreateModeOptionItem({
  option,
  onClick,
}: {
  option: CreateModeOption
  onClick: () => void
}) {
  const popup = CREATE_MODE_POPUP

  return (
    <View
      className='box-border flex w-full flex-row items-center'
      style={{
        padding: `${popup.optionPadding}px`,
        borderRadius: `${popup.optionRadius}px`,
        backgroundColor: popup.optionBackground,
        gap: `${popup.optionIconGap}px`,
      }}
      onClick={onClick}
    >
      <Image
        className='block shrink-0'
        style={{ width: `${popup.optionIconSize}px`, height: `${popup.optionIconSize}px` }}
        src={option.icon}
        mode='aspectFit'
      />
      <View className='min-w-0 flex-1'>
        <Text className='block text-[15px] font-medium leading-normal text-[#f7f7f7]'>{option.title}</Text>
        <Text
          className='block text-[13px] font-normal leading-normal text-[#8d8c91]'
          style={{ marginTop: `${popup.titleToDescriptionGap}px` }}
        >
          {option.description}
        </Text>
      </View>
    </View>
  )
}

export function CreateModePopup({ visible, onClose, onNavigateCreate }: CreateModePopupProps) {
  const popup = CREATE_MODE_POPUP

  if (!visible) return null

  const handleOptionClick = (option: CreateModeOption) => {
    if (option.key === 'one_click') {
      void Taro.showToast({ title: '暂未开发', icon: 'none' })
      return
    }
    onClose()
    onNavigateCreate()
  }

  return (
    <View className='fixed inset-0 z-[9999] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='absolute bottom-0 left-0 box-border flex w-full flex-col items-start'
        style={{
          paddingTop: `${popup.paddingTop}px`,
          paddingLeft: `${popup.paddingX}px`,
          paddingRight: `${popup.paddingX}px`,
          paddingBottom: `${popup.paddingBottom}px`,
          borderTopLeftRadius: `${popup.borderRadiusTop}px`,
          borderTopRightRadius: `${popup.borderRadiusTop}px`,
          backgroundColor: popup.background,
          gap: `${popup.sectionGap}px`,
        }}
        catchMove
      >
        <Text className='text-[17px] font-medium leading-normal text-[#f7f7f7]'>制作模式选择</Text>

        <View className='box-border flex w-full flex-col' style={{ gap: `${popup.optionGap}px` }}>
          {popup.options.map((option) => (
            <CreateModeOptionItem
              key={option.key}
              option={option}
              onClick={() => handleOptionClick(option)}
            />
          ))}
        </View>
      </View>
    </View>
  )
}

import { Image, Text, View } from '@tarojs/components'
import { useEffect, useState } from 'react'

import {
  ASSET_MODE_FILTER_OPTIONS,
  ASSETS_FILTER_POPUP,
  ASSET_STATUS_FILTER_OPTIONS,
  DEFAULT_ASSET_MODE_FILTER,
  DEFAULT_ASSET_STATUS_FILTER,
  type AssetFilterOption,
  type AssetModeFilter,
  type AssetStatusFilter,
} from '@/constants/assetsFilter'

type AssetsFilterPopupProps = {
  visible: boolean
  status: AssetStatusFilter
  mode: AssetModeFilter
  onClose: () => void
  onConfirm: (status: AssetStatusFilter, mode: AssetModeFilter) => void
}

function FilterOptionGrid<T extends string>({
  options,
  selectedKey,
  onSelect,
}: {
  options: AssetFilterOption<T>[]
  selectedKey: T
  onSelect: (key: T) => void
}) {
  const popup = ASSETS_FILTER_POPUP

  return (
    <View className='box-border flex w-full flex-row flex-wrap' style={{ gap: `${popup.optionGap}px` }}>
      {options.map((option) => {
        const selected = selectedKey === option.key

        return (
          <View
            key={option.key}
            className='box-border flex flex-row items-center justify-center'
            style={{
              width: `calc(50% - ${popup.optionGap / 2}px)`,
              height: `${popup.optionHeight}px`,
              borderRadius: `${popup.optionRadius}px`,
              backgroundColor: selected ? popup.selectedBackground : popup.unselectedBackground,
              gap: `${popup.optionIconGap}px`,
            }}
            onClick={() => onSelect(option.key)}
          >
            <Image
              className='block shrink-0'
              style={{
                width: `${popup.optionIconSize}px`,
                height: `${popup.optionIconSize}px`,
              }}
              src={option.icon}
              mode='aspectFit'
            />
            <Text className='text-[13px] font-medium leading-normal text-[#f7f7f7]'>{option.label}</Text>
          </View>
        )
      })}
    </View>
  )
}

export function AssetsFilterPopup({
  visible,
  status,
  mode,
  onClose,
  onConfirm,
}: AssetsFilterPopupProps) {
  const [draftStatus, setDraftStatus] = useState(status)
  const [draftMode, setDraftMode] = useState(mode)
  const popup = ASSETS_FILTER_POPUP

  useEffect(() => {
    if (visible) {
      setDraftStatus(status)
      setDraftMode(mode)
    }
  }, [visible, status, mode])

  if (!visible) return null

  const handleReset = () => {
    setDraftStatus(DEFAULT_ASSET_STATUS_FILTER)
    setDraftMode(DEFAULT_ASSET_MODE_FILTER)
  }

  const handleConfirm = () => {
    onConfirm(draftStatus, draftMode)
    onClose()
  }

  return (
    <View className='fixed inset-0 z-[9999] box-border'>
      <View className='absolute inset-0 bg-black/50' catchMove onClick={onClose} />
      <View
        className='absolute bottom-0 left-0 box-border w-full'
        style={{
          height: `${popup.height}px`,
          backgroundColor: popup.background,
          borderTopLeftRadius: `${popup.borderRadiusTop}px`,
          borderTopRightRadius: `${popup.borderRadiusTop}px`,
        }}
        catchMove
      >
        <View
          className='relative box-border w-full'
          style={{
            paddingTop: `${popup.paddingTop}px`,
            paddingLeft: `${popup.paddingX}px`,
            paddingRight: `${popup.paddingX}px`,
          }}
        >
          <Text className='block w-full text-center text-[17px] font-bold leading-normal text-[#f7f7f7]'>
            筛选
          </Text>
          <View
            className='absolute box-border flex items-center justify-center'
            style={{
              top: `${popup.paddingTop}px`,
              right: `${popup.paddingX}px`,
              width: `${popup.closeIconSize}px`,
              height: `${popup.closeIconSize}px`,
            }}
            onClick={onClose}
          >
            <Image
              className='block'
              style={{ width: `${popup.closeIconSize}px`, height: `${popup.closeIconSize}px` }}
              src={popup.closeIcon}
              mode='aspectFit'
            />
          </View>
        </View>

        <View
          className='box-border w-full'
          style={{
            marginTop: `${popup.titleToSectionGap}px`,
            paddingLeft: `${popup.paddingX}px`,
            paddingRight: `${popup.paddingX}px`,
          }}
        >
          <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>状态</Text>
          <View style={{ marginTop: `${popup.sectionToOptionsGap}px` }}>
            <FilterOptionGrid
              options={ASSET_STATUS_FILTER_OPTIONS}
              selectedKey={draftStatus}
              onSelect={setDraftStatus}
            />
          </View>

          <View style={{ marginTop: `${popup.sectionGap}px` }}>
            <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>模式</Text>
            <View style={{ marginTop: `${popup.sectionToOptionsGap}px` }}>
              <FilterOptionGrid
                options={ASSET_MODE_FILTER_OPTIONS}
                selectedKey={draftMode}
                onSelect={setDraftMode}
              />
            </View>
          </View>
        </View>

        <View
          className='absolute left-0 box-border flex w-full flex-row'
          style={{
            bottom: `${popup.footerBottom}px`,
            paddingLeft: `${popup.paddingX}px`,
            paddingRight: `${popup.paddingX}px`,
            gap: `${popup.footerButtonGap}px`,
          }}
        >
          <View
            className='box-border flex flex-1 items-center justify-center'
            style={{
              height: `${popup.footerButtonHeight}px`,
              borderRadius: `${popup.footerButtonRadius}px`,
              backgroundColor: popup.resetBackground,
            }}
            onClick={handleReset}
          >
            <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>重置</Text>
          </View>
          <View
            className='box-border flex flex-1 items-center justify-center'
            style={{
              height: `${popup.footerButtonHeight}px`,
              borderRadius: `${popup.footerButtonRadius}px`,
              backgroundColor: popup.confirmBackground,
            }}
            onClick={handleConfirm}
          >
            <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>确认</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

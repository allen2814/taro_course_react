import { Image, Input, Text, View } from '@tarojs/components'

import { ASSET_SEARCH_PAGE } from '@/constants/assetSearch'

type AssetSearchBarProps = {
  value: string
  onChange: (value: string) => void
  onSearch: () => void
  onClear: () => void
}

export function AssetSearchBar({ value, onChange, onSearch, onClear }: AssetSearchBarProps) {
  const {
    inputWidth,
    inputHeight,
    inputBackground,
    inputPaddingLeft,
    inputPaddingY,
    inputToButtonGap,
    searchIconSize,
    searchIconGap,
    searchButtonWidth,
    searchButtonPaddingY,
    searchButtonPaddingX,
    searchButtonRadius,
    searchButtonBackground,
    clearIconSize,
    clearIconRight,
    placeholder,
    icons,
  } = ASSET_SEARCH_PAGE

  const hasKeyword = value.length > 0
  const clearButtonSpace = hasKeyword ? clearIconSize + clearIconRight : 0

  return (
    <View className='box-border flex w-full flex-row items-center'>
      <View
        className='relative box-border flex flex-row items-center'
        style={{
          width: `${inputWidth}px`,
          height: `${inputHeight}px`,
          backgroundColor: inputBackground,
          paddingTop: `${inputPaddingY}px`,
          paddingBottom: `${inputPaddingY}px`,
          paddingLeft: `${inputPaddingLeft}px`,
          paddingRight: `${clearButtonSpace + inputPaddingLeft}px`,
          borderRadius: `${inputHeight / 2}px`,
        }}
      >
        <Image
          className='block shrink-0'
          style={{ width: `${searchIconSize}px`, height: `${searchIconSize}px` }}
          src={icons.search}
          mode='aspectFit'
        />
        <Input
          className='min-w-0 flex-1 text-[13px] font-normal leading-normal text-[#f7f7f7]'
          style={{ marginLeft: `${searchIconGap}px` }}
          placeholder={placeholder}
          placeholderClass='text-[13px] font-normal leading-normal text-[#8d8c91]'
          value={value}
          confirmType='search'
          onInput={(event) => onChange(event.detail.value)}
          onConfirm={onSearch}
        />
        {hasKeyword ? (
          <View
            className='absolute box-border flex items-center justify-center'
            style={{
              top: 0,
              right: `${clearIconRight}px`,
              height: `${inputHeight}px`,
              width: `${clearIconSize}px`,
            }}
            onClick={onClear}
          >
            <Image
              className='block'
              style={{ width: `${clearIconSize}px`, height: `${clearIconSize}px` }}
              src={icons.clearInput}
              mode='aspectFit'
            />
          </View>
        ) : null}
      </View>

      <View
        className='box-border flex shrink-0 items-center justify-center'
        style={{
          marginLeft: `${inputToButtonGap}px`,
          width: `${searchButtonWidth}px`,
          paddingTop: `${searchButtonPaddingY}px`,
          paddingBottom: `${searchButtonPaddingY}px`,
          paddingLeft: `${searchButtonPaddingX}px`,
          paddingRight: `${searchButtonPaddingX}px`,
          borderRadius: `${searchButtonRadius}px`,
          backgroundColor: searchButtonBackground,
        }}
        onClick={onSearch}
      >
        <Text className='text-[13px] font-bold leading-normal text-[#f7f7f7]'>搜索</Text>
      </View>
    </View>
  )
}

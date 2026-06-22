import { Image, Text, View } from '@tarojs/components'

import { ASSET_SEARCH_PAGE } from '@/constants/assetSearch'

type AssetSearchHistoryProps = {
  items: string[]
  onSelect: (keyword: string) => void
  onClear: () => void
}

export function AssetSearchHistory({ items, onSelect, onClear }: AssetSearchHistoryProps) {
  const { historyToTagsGap, historyTagGap, icons } = ASSET_SEARCH_PAGE

  return (
    <View className='box-border w-full'>
      <View className='box-border flex w-full flex-row items-center justify-between'>
        <Text className='text-[15px] font-bold leading-normal text-[#f7f7f7]'>历史记录</Text>
        <View className='box-border flex items-center justify-center' onClick={onClear}>
          <Image
            className='block'
            style={{ width: '13px', height: '13px' }}
            src={icons.deleteHistory}
            mode='aspectFit'
          />
        </View>
      </View>

      <View
        className='box-border flex w-full flex-row flex-wrap'
        style={{ marginTop: `${historyToTagsGap}px`, gap: `${historyTagGap}px` }}
      >
        {items.map((item) => (
          <View
            key={item}
            className='box-border rounded-[46px] bg-[#393939] px-[10px] py-[3px]'
            onClick={() => onSelect(item)}
          >
            <Text className='text-[13px] font-normal leading-normal text-[#d0d0d0]'>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}

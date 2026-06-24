import { Image, Text, View } from '@tarojs/components'

import { ASSETS_PAGE, type AssetListItem } from '@/constants/assetsPage'

type AssetsListItemProps = {
  item: AssetListItem
  onClick?: (item: AssetListItem) => void
}

export function AssetsListItem({ item, onClick }: AssetsListItemProps) {
  const {
    listWidth,
    listHeight,
    listRadius,
    listBackground,
    listPadding,
    coverSize,
    coverToContentGap,
  } = ASSETS_PAGE

  return (
    <View
      className='box-border flex shrink-0 flex-row'
      style={{
        width: `${listWidth}px`,
        height: `${listHeight}px`,
        borderRadius: `${listRadius}px`,
        backgroundColor: listBackground,
        padding: `${listPadding}px`,
      }}
      onClick={() => onClick?.(item)}
    >
      <Image
        className='block shrink-0 rounded-[8px]'
        style={{ width: `${coverSize}px`, height: `${coverSize}px` }}
        src={item.cover}
        mode='aspectFill'
      />
      <View
        className='box-border flex min-w-0 flex-1 flex-col'
        style={{ marginLeft: `${coverToContentGap}px` }}
      >
        <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>{item.title}</Text>
        <Text className='mt-[4px] text-[13px] font-normal leading-normal text-[#8d8c91]'>
          {item.meta}
        </Text>
        <View className='mt-[16px] box-border flex flex-row items-center justify-center self-start rounded-[44px] bg-[#00000033] px-[8px] py-[4px]'>
          <Text className='text-center text-[11px] font-normal leading-normal text-[#d0d0d0]'>
            {item.updatedLabel}
          </Text>
        </View>
      </View>
    </View>
  )
}

type AssetsListProps = {
  items: AssetListItem[]
  onItemClick?: (item: AssetListItem) => void
}

export function AssetsList({ items, onItemClick }: AssetsListProps) {
  const { listGap } = ASSETS_PAGE

  return (
    <View className='box-border flex w-full flex-col'>
      {items.map((item, index) => (
        <View
          key={item.id}
          className='box-border w-full'
          style={index > 0 ? { marginTop: `${listGap}px` } : undefined}
        >
          <AssetsListItem item={item} onClick={onItemClick} />
        </View>
      ))}
      <Text className='mt-[16px] block w-full text-center text-[13px] font-normal leading-normal text-[#8d8c91]'>
        没有更多了~
      </Text>
    </View>
  )
}

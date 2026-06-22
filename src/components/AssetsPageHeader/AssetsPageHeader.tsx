import { Image, Text, View } from '@tarojs/components'

import { PageNavHeader } from '@/components/PageNavHeader/PageNavHeader'
import { ASSETS_PAGE, type AssetSortOrder, getSortLabel } from '@/constants/assetsPage'
import { getAssetStatusFilterLabel, type AssetStatusFilter } from '@/constants/assetsFilter'

type AssetsPageHeaderProps = {
  sortOrder: AssetSortOrder
  statusFilter: AssetStatusFilter
  onSortToggle: () => void
  onStatusFilterOpen: () => void
  onSearchOpen: () => void
}

export function AssetsPageHeader({
  sortOrder,
  statusFilter,
  onSortToggle,
  onStatusFilterOpen,
  onSearchOpen,
}: AssetsPageHeaderProps) {
  const { filterIconSize, searchIconSize, icons } = ASSETS_PAGE

  return (
    <View className='box-border w-full'>
      <PageNavHeader title='资产' showBack={false} />

      <View className='mt-[20px] box-border flex w-full flex-row items-center justify-between px-[16px]'>
        <View className='box-border flex flex-row items-center gap-[8px]'>
          <View
            className='box-border flex flex-row items-center gap-[6px] rounded-[29px] bg-[#ffffff26] px-[12px] py-[6px]'
            onClick={onStatusFilterOpen}
          >
            <Text className='text-[11px] font-normal leading-normal text-[#f7f7f7]'>
              {getAssetStatusFilterLabel(statusFilter)}
            </Text>
            <Image
              className='block shrink-0'
              style={{ width: `${filterIconSize}px`, height: `${filterIconSize}px` }}
              src={icons.statusArrow}
              mode='aspectFit'
            />
          </View>

          <View
            className='box-border flex flex-row items-center gap-[6px] rounded-[29px] bg-[#ffffff26] px-[12px] py-[6px]'
            onClick={onSortToggle}
          >
            <Text className='text-[11px] font-normal leading-normal text-[#f7f7f7]'>
              {getSortLabel(sortOrder)}
            </Text>
            <Image
              className='block shrink-0'
              style={{ width: `${filterIconSize}px`, height: `${filterIconSize}px` }}
              src={icons.sort}
              mode='aspectFit'
            />
          </View>
        </View>

        <View className='box-border shrink-0' onClick={onSearchOpen}>
          <Image
            className='block'
            style={{ width: `${searchIconSize}px`, height: `${searchIconSize}px` }}
            src={icons.search}
            mode='aspectFit'
          />
        </View>
      </View>
    </View>
  )
}

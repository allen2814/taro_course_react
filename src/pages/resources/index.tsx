import { Image, ScrollView, View } from '@tarojs/components'
import { useMemo, useState } from 'react'

import { AssetsList } from '@/components/AssetsList/AssetsList'
import { AssetsPageHeader } from '@/components/AssetsPageHeader/AssetsPageHeader'
import { MainLayout } from '@/components/MainLayout/MainLayout'
import {
  ASSETS_PAGE,
  MOCK_ASSET_ITEMS,
  sortAssetItems,
  type AssetSortOrder,
} from '@/constants/assetsPage'

export default function ResourcesPage() {
  const [sortOrder, setSortOrder] = useState<AssetSortOrder>('desc')

  const sortedItems = useMemo(
    () => sortAssetItems(MOCK_ASSET_ITEMS, sortOrder),
    [sortOrder],
  )

  const handleSortToggle = () => {
    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))
  }

  const { fabSize, fabBottom, fabRight, icons } = ASSETS_PAGE

  return (
    <View className='relative box-border h-screen w-full'>
      <MainLayout activeTab='resources'>
        <View
          className='absolute left-0 box-border flex h-full w-full flex-col'
          style={{ top: `${ASSETS_PAGE.regionTop}px` }}
        >
          <AssetsPageHeader sortOrder={sortOrder} onSortToggle={handleSortToggle} />
          <ScrollView scrollY className='mt-[20px] box-border w-full flex-1 px-[16px]' style={{ minHeight: 0 }}>
            <AssetsList items={sortedItems} />
            <View className='h-[180px]' />
          </ScrollView>
        </View>
      </MainLayout>

      <View
        className='fixed z-[50] box-border'
        style={{
          bottom: `${fabBottom}px`,
          right: `${fabRight}px`,
          width: `${fabSize}px`,
          height: `${fabSize}px`,
        }}
      >
        <Image
          className='block h-full w-full'
          src={icons.addFab}
          mode='aspectFit'
        />
      </View>
    </View>
  )
}

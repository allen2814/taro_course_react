import { Image, View } from '@tarojs/components'
import Taro, { useDidShow } from '@tarojs/taro'
import { useMemo, useState } from 'react'

import { AssetsEmpty } from '@/components/AssetsEmpty/AssetsEmpty'
import { AssetsFilterPopup } from '@/components/AssetsFilterPopup/AssetsFilterPopup'
import { AssetsList } from '@/components/AssetsList/AssetsList'
import { AssetsPageHeader } from '@/components/AssetsPageHeader/AssetsPageHeader'
import { CreateModePopup } from '@/components/CreateModePopup/CreateModePopup'
import { MainLayout } from '@/components/MainLayout/MainLayout'
import { ScrollFadeList } from '@/components/ScrollFadeList/ScrollFadeList'
import {
  DEFAULT_ASSET_MODE_FILTER,
  DEFAULT_ASSET_STATUS_FILTER,
  type AssetModeFilter,
  type AssetStatusFilter,
} from '@/constants/assetsFilter'
import { getAssetDetailPath } from '@/constants/assetDetail'
import {
  ASSETS_PAGE,
  sortAssetItems,
  type AssetListItem,
  type AssetSortOrder,
} from '@/constants/assetsPage'
import { ASSET_SEARCH_PAGE } from '@/constants/assetSearch'
import {
  createStoryAssetId,
  getCreateStoryPath,
  listStoryAssetItems,
} from '@/utils/storyAssetStore'

export default function ResourcesPage() {
  const [assetItems, setAssetItems] = useState(() => listStoryAssetItems())
  const [sortOrder, setSortOrder] = useState<AssetSortOrder>('desc')
  const [statusFilter, setStatusFilter] = useState<AssetStatusFilter>(DEFAULT_ASSET_STATUS_FILTER)
  const [modeFilter, setModeFilter] = useState<AssetModeFilter>(DEFAULT_ASSET_MODE_FILTER)
  const [filterPopupVisible, setFilterPopupVisible] = useState(false)
  const [createModePopupVisible, setCreateModePopupVisible] = useState(false)

  useDidShow(() => {
    setAssetItems(listStoryAssetItems())
  })

  const sortedItems = useMemo(
    () => sortAssetItems(assetItems, sortOrder),
    [assetItems, sortOrder],
  )

  const hasAssets = sortedItems.length > 0

  const navigateToCreate = () => {
    void Taro.navigateTo({ url: getCreateStoryPath(createStoryAssetId()) })
  }

  const handleSortToggle = () => {
    setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))
  }

  const handleFabClick = () => {
    if (hasAssets) {
      setCreateModePopupVisible(true)
      return
    }
    navigateToCreate()
  }

  const handleSearchOpen = () => {
    void Taro.navigateTo({ url: ASSET_SEARCH_PAGE.path })
  }

  const handleFilterConfirm = (status: AssetStatusFilter, mode: AssetModeFilter) => {
    setStatusFilter(status)
    setModeFilter(mode)
  }

  const handleAssetClick = (item: AssetListItem) => {
    void Taro.navigateTo({ url: getAssetDetailPath(item.id) })
  }

  const { fabSize, fabBottom, fabRight, listBottomInset, fadeHeight, fadeColor, icons } = ASSETS_PAGE

  return (
    <View className='relative box-border h-screen w-full'>
      <MainLayout activeTab='resources'>
        <View
          className='absolute left-0 box-border flex h-full w-full flex-col'
          style={{ top: `${ASSETS_PAGE.regionTop}px` }}
        >
          <AssetsPageHeader
            sortOrder={sortOrder}
            statusFilter={statusFilter}
            onSortToggle={handleSortToggle}
            onStatusFilterOpen={() => setFilterPopupVisible(true)}
            onSearchOpen={handleSearchOpen}
          />
          <ScrollFadeList
            className='mt-[20px] px-[16px]'
            bottomInset={listBottomInset}
            fadeHeight={fadeHeight}
            fadeColor={fadeColor}
          >
            {hasAssets ? (
              <AssetsList items={sortedItems} onItemClick={handleAssetClick} />
            ) : (
              <View className='box-border flex min-h-[480px] flex-col items-center justify-center'>
                <AssetsEmpty onStartStory={navigateToCreate} />
              </View>
            )}
          </ScrollFadeList>
        </View>
      </MainLayout>

      {hasAssets ? (
        <View
          className='fixed z-[50] box-border'
          style={{
            bottom: `${fabBottom}px`,
            right: `${fabRight}px`,
            width: `${fabSize}px`,
            height: `${fabSize}px`,
          }}
          onClick={handleFabClick}
        >
          <Image className='block h-full w-full' src={icons.addFab} mode='aspectFit' />
        </View>
      ) : null}

      <AssetsFilterPopup
        visible={filterPopupVisible}
        status={statusFilter}
        mode={modeFilter}
        onClose={() => setFilterPopupVisible(false)}
        onConfirm={handleFilterConfirm}
      />

      <CreateModePopup
        visible={createModePopupVisible}
        onClose={() => setCreateModePopupVisible(false)}
        onNavigateCreate={navigateToCreate}
      />
    </View>
  )
}

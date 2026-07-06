import { ScrollView, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useCallback, useState } from 'react'

import { AssetSearchBar } from '@/components/AssetSearchBar/AssetSearchBar'
import { AssetSearchEmpty } from '@/components/AssetSearchEmpty/AssetSearchEmpty'
import { AssetSearchHistory } from '@/components/AssetSearchHistory/AssetSearchHistory'
import { AssetsList } from '@/components/AssetsList/AssetsList'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { getAssetDetailPath } from '@/constants/assetDetail'
import { ASSET_SEARCH_PAGE } from '@/constants/assetSearch'
import { type AssetListItem } from '@/constants/assetsPage'
import { listStoryAssetItems } from '@/utils/storyAssetStore'
import {
  addAssetSearchHistory,
  clearAssetSearchHistory,
  getAssetSearchHistory,
} from '@/utils/assetSearchHistory'

function searchAssetItems(keyword: string): AssetListItem[] {
  const trimmed = keyword.trim().toLowerCase()
  if (!trimmed) {
    return []
  }

  return listStoryAssetItems().filter(
    (item) =>
      item.title.toLowerCase().includes(trimmed) || item.meta.toLowerCase().includes(trimmed),
  )
}

export default function AssetSearchPage() {
  const [keyword, setKeyword] = useState('')
  const [hasSearched, setHasSearched] = useState(false)
  const [results, setResults] = useState<AssetListItem[]>([])
  const [history, setHistory] = useState<string[]>(() => getAssetSearchHistory())

  const { title, background, paddingX, headerToContentGap, historyToInputGap } = ASSET_SEARCH_PAGE

  const refreshHistory = useCallback(() => {
    setHistory(getAssetSearchHistory())
  }, [])

  const performSearch = useCallback(
    (value: string) => {
      const trimmed = value.trim()
      if (!trimmed) {
        void Taro.showToast({ title: '请输入搜索关键字', icon: 'none' })
        return
      }

      setKeyword(trimmed)
      setHasSearched(true)
      setResults(searchAssetItems(trimmed))
      addAssetSearchHistory(trimmed)
      refreshHistory()
    },
    [refreshHistory],
  )

  const handleClearHistory = () => {
    clearAssetSearchHistory()
    refreshHistory()
  }

  const handleKeywordChange = (value: string) => {
    setKeyword(value)
    if (!value.trim()) {
      setHasSearched(false)
      setResults([])
    }
  }

  const handleAssetClick = (item: AssetListItem) => {
    void Taro.navigateTo({ url: getAssetDetailPath(item.id) })
  }

  const showEmpty = !hasSearched && history.length === 0
  const showHistory = !hasSearched && history.length > 0

  return (
    <SecondaryPageLayout
      title={title}
      backgroundColor={background}
      headerToContentGap={headerToContentGap}
    >
      <View className='box-border flex h-[calc(100vh-120px)] w-full flex-col'>
        <View
          className='box-border w-full shrink-0'
          style={{ paddingLeft: `${paddingX}px`, paddingRight: `${paddingX}px` }}
        >
          <AssetSearchBar
            value={keyword}
            onChange={handleKeywordChange}
            onSearch={() => performSearch(keyword)}
            onClear={() => handleKeywordChange('')}
          />
        </View>

        <ScrollView
          scrollY
          className='box-border w-full flex-1'
          style={{ minHeight: 0, marginTop: `${historyToInputGap}px` }}
        >
          <View
            className={`box-border w-full px-[16px] pb-[32px] ${showEmpty ? 'flex min-h-[420px] flex-col items-center justify-center' : ''}`}
          >
            {hasSearched ? (
              <AssetsList items={results} onItemClick={handleAssetClick} />
            ) : null}
            {showHistory ? (
              <AssetSearchHistory
                items={history}
                onSelect={(item) => performSearch(item)}
                onClear={handleClearHistory}
              />
            ) : null}
            {showEmpty ? <AssetSearchEmpty /> : null}
          </View>
        </ScrollView>
      </View>
    </SecondaryPageLayout>
  )
}

import Taro from '@tarojs/taro'

import { ASSET_SEARCH_HISTORY_KEY, MAX_ASSET_SEARCH_HISTORY } from '@/constants/assetSearch'

export function getAssetSearchHistory(): string[] {
  const history = Taro.getStorageSync(ASSET_SEARCH_HISTORY_KEY)
  if (!Array.isArray(history)) {
    return []
  }
  return history.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
}

export function addAssetSearchHistory(keyword: string) {
  const trimmed = keyword.trim()
  if (!trimmed) {
    return
  }

  const next = [trimmed, ...getAssetSearchHistory().filter((item) => item !== trimmed)].slice(
    0,
    MAX_ASSET_SEARCH_HISTORY,
  )
  Taro.setStorageSync(ASSET_SEARCH_HISTORY_KEY, next)
}

export function clearAssetSearchHistory() {
  Taro.removeStorageSync(ASSET_SEARCH_HISTORY_KEY)
}

import Taro from '@tarojs/taro'

import type { StoryboardHistoryRecordItem } from '@/constants/storyboardEditor'

function isPhotosAlbumAuthError(error: unknown) {
  const message =
    typeof error === 'object' && error !== null && 'errMsg' in error
      ? String((error as { errMsg?: string }).errMsg ?? '')
      : error instanceof Error
        ? error.message
        : String(error)

  return /auth deny|authorize|permission|无权限|未授权/i.test(message)
}

export async function requestPhotosAlbumPermission() {
  try {
    const setting = await Taro.getSetting()
    if (setting.authSetting['scope.writePhotosAlbum']) {
      return true
    }

    try {
      await Taro.authorize({ scope: 'scope.writePhotosAlbum' })
      return true
    } catch {
      await Taro.openSetting()
      const nextSetting = await Taro.getSetting()
      return Boolean(nextSetting.authSetting['scope.writePhotosAlbum'])
    }
  } catch {
    return false
  }
}

export async function isWifiNetwork() {
  try {
    const result = await Taro.getNetworkType()
    return result.networkType === 'wifi'
  } catch {
    return false
  }
}

async function resolveLocalMediaPath(url: string) {
  if (!/^https?:\/\//.test(url)) {
    return url
  }

  const result = await Taro.downloadFile({ url })
  return result.tempFilePath
}

async function saveMediaToAlbum(filePath: string, type: StoryboardHistoryRecordItem['type']) {
  if (type === 'video') {
    await Taro.saveVideoToPhotosAlbum({ filePath })
    return
  }

  await Taro.saveImageToPhotosAlbum({ filePath })
}

export async function saveHistoryRecordToAlbum(item: StoryboardHistoryRecordItem) {
  const sourceUrl = item.mediaUrl ?? item.cover
  const filePath = await resolveLocalMediaPath(sourceUrl)

  try {
    await saveMediaToAlbum(filePath, item.type)
  } catch (error) {
    if (!isPhotosAlbumAuthError(error)) {
      throw error
    }

    const granted = await requestPhotosAlbumPermission()
    if (!granted) {
      return false
    }

    await saveMediaToAlbum(filePath, item.type)
  }

  return true
}

export async function saveHistoryRecordsToAlbum(items: StoryboardHistoryRecordItem[]) {
  for (const item of items) {
    const saved = await saveHistoryRecordToAlbum(item)
    if (!saved) {
      return false
    }
  }

  return true
}

export function getHistoryRecordDeleteTitle(count: number) {
  return `确认删除选中的 ${count} 项内容？`
}

import { Image, Text, View } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useMemo, useState } from 'react'

import { AssetDetailCompletedVideo } from '@/components/AssetDetailCompletedVideo/AssetDetailCompletedVideo'
import { AssetDetailDeleteConfirmPopup } from '@/components/AssetDetailDeleteConfirmPopup/AssetDetailDeleteConfirmPopup'
import { AssetDetailMoreActionSheet } from '@/components/AssetDetailMoreActionSheet/AssetDetailMoreActionSheet'
import { HistoryRecordDownloadConfirmPopup } from '@/components/HistoryRecordDownloadConfirmPopup/HistoryRecordDownloadConfirmPopup'
import { PageNavHeader } from '@/components/PageNavHeader/PageNavHeader'
import { ASSET_DETAIL_PAGE, type AssetDetailMoreActionKey } from '@/constants/assetDetail'
import { MOCK_ASSET_ITEMS } from '@/constants/assetsPage'
import { PAGE_HEADER } from '@/constants/pageHeader'
import { STORYBOARD_EDITOR_PAGE } from '@/constants/storyboardEditor'
import { isWifiNetwork, saveHistoryRecordToAlbum } from '@/utils/historyRecordMedia'
import {
  getCreateStoryPath,
  getStoryAssetListItem,
  isStoryAssetCompleted,
  loadStoryDraft,
  removeStoryDraft,
} from '@/utils/storyAssetStore'

export default function AssetDetailPage() {
  const router = useRouter()
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false)
  const [moreActionVisible, setMoreActionVisible] = useState(false)
  const [cleanScreen, setCleanScreen] = useState(false)
  const [downloadConfirmVisible, setDownloadConfirmVisible] = useState(false)

  const item = useMemo(() => {
    const id = router.params.id ?? ''
    return getStoryAssetListItem(id) ?? MOCK_ASSET_ITEMS[0]
  }, [router.params.id])

  const isCompleted = useMemo(() => isStoryAssetCompleted(item.id), [item.id])

  const draft = useMemo(() => loadStoryDraft(item.id), [item.id])

  const {
    backgroundImage,
    titleGap,
    actionBottom,
    actionRight,
    actionButtonSize,
    actionButtonGap,
    icons,
  } = ASSET_DETAIL_PAGE

  const handleEdit = () => {
    void Taro.navigateTo({ url: getCreateStoryPath(item.id) })
  }

  const handleConfirmDelete = () => {
    setDeleteConfirmVisible(false)
    removeStoryDraft(item.id)
    void Taro.showToast({ title: '已删除', icon: 'none' })
    setTimeout(() => {
      void Taro.navigateBack()
    }, 300)
  }

  const completedVideoItem = {
    id: `asset-detail-video-${item.id}`,
    type: 'video' as const,
    cover: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoCover,
    mediaUrl: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoUrl,
    duration: '00:07',
  }

  const proceedDownload = async () => {
    try {
      const saved = await saveHistoryRecordToAlbum(completedVideoItem)
      if (saved) {
        void Taro.showToast({ title: '已保存到相册', icon: 'success' })
      }
    } catch {
      void Taro.showToast({ title: '保存失败', icon: 'none' })
    }
  }

  const handleDownloadVideo = async () => {
    const onWifi = await isWifiNetwork()
    if (!onWifi) {
      setDownloadConfirmVisible(true)
      return
    }

    await proceedDownload()
  }

  const handleMoreAction = (action: AssetDetailMoreActionKey) => {
    if (action === 'cleanScreen') {
      setCleanScreen(true)
      return
    }

    if (action === 'download') {
      void handleDownloadVideo()
      return
    }

    setDeleteConfirmVisible(true)
  }

  if (isCompleted) {
    return (
      <>
        <AssetDetailCompletedVideo
          draft={draft}
          cleanScreen={cleanScreen}
          onEdit={handleEdit}
          onMore={() => setMoreActionVisible(true)}
          onExitCleanScreen={() => setCleanScreen(false)}
        />
        <AssetDetailMoreActionSheet
          visible={moreActionVisible}
          onClose={() => setMoreActionVisible(false)}
          onSelect={handleMoreAction}
        />
        <AssetDetailDeleteConfirmPopup
          visible={deleteConfirmVisible}
          title={item.title}
          onClose={() => setDeleteConfirmVisible(false)}
          onConfirm={handleConfirmDelete}
        />
        <HistoryRecordDownloadConfirmPopup
          visible={downloadConfirmVisible}
          zIndex={10006}
          onClose={() => setDownloadConfirmVisible(false)}
          onConfirm={() => {
            setDownloadConfirmVisible(false)
            void proceedDownload()
          }}
        />
      </>
    )
  }

  return (
    <View className='relative box-border h-screen w-full overflow-hidden'>
      <View className='pointer-events-none absolute inset-0'>
        <Image className='block h-full w-full' src={backgroundImage} mode='aspectFill' />
      </View>

      <View className='relative z-[1] box-border h-full w-full'>
        <View style={{ paddingTop: `${PAGE_HEADER.regionTop}px` }}>
          <PageNavHeader title='' showBack />
        </View>

        <View className='pointer-events-none absolute inset-0 box-border flex items-center justify-center px-[24px]'>
          <View className='box-border flex flex-col items-center'>
            <Text className='text-center text-[21px] font-bold leading-normal text-[#f7f7f7]'>
              {item.title}
            </Text>
            <Text
              className='text-center text-[13px] font-medium leading-normal text-[#f7f7f7]'
              style={{ marginTop: `${titleGap}px` }}
            >
              {item.meta}
            </Text>
          </View>
        </View>

        <View
          className='fixed z-[2] box-border flex flex-row items-center'
          style={{
            bottom: `${actionBottom}px`,
            right: `${actionRight}px`,
            gap: `${actionButtonGap}px`,
          }}
        >
          <Image
            className='block'
            style={{ width: `${actionButtonSize}px`, height: `${actionButtonSize}px` }}
            src={icons.edit}
            mode='aspectFit'
            onClick={handleEdit}
          />
          <Image
            className='block'
            style={{ width: `${actionButtonSize}px`, height: `${actionButtonSize}px` }}
            src={icons.delete}
            mode='aspectFit'
            onClick={() => setDeleteConfirmVisible(true)}
          />
        </View>
      </View>

      <AssetDetailDeleteConfirmPopup
        visible={deleteConfirmVisible}
        title={item.title}
        onClose={() => setDeleteConfirmVisible(false)}
        onConfirm={handleConfirmDelete}
      />
    </View>
  )
}

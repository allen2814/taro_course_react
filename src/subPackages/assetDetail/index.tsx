import { Image, Text, View } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useMemo, useState } from 'react'

import { AssetDetailDeleteConfirmPopup } from '@/components/AssetDetailDeleteConfirmPopup/AssetDetailDeleteConfirmPopup'
import { PageNavHeader } from '@/components/PageNavHeader/PageNavHeader'
import { ASSET_DETAIL_PAGE } from '@/constants/assetDetail'
import { MOCK_ASSET_ITEMS } from '@/constants/assetsPage'
import { PAGE_HEADER } from '@/constants/pageHeader'

export default function AssetDetailPage() {
  const router = useRouter()
  const [deleteConfirmVisible, setDeleteConfirmVisible] = useState(false)

  const item = useMemo(() => {
    const id = router.params.id ?? ''
    return MOCK_ASSET_ITEMS.find((asset) => asset.id === id) ?? MOCK_ASSET_ITEMS[0]
  }, [router.params.id])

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
    void Taro.showToast({ title: '编辑功能开发中', icon: 'none' })
  }

  const handleConfirmDelete = () => {
    setDeleteConfirmVisible(false)
    void Taro.showToast({ title: '已删除', icon: 'none' })
    setTimeout(() => {
      void Taro.navigateBack()
    }, 300)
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

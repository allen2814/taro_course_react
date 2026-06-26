import { Image, Input, ScrollView, Text, Textarea, View } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import { useMemo, useState } from 'react'

import { AssetImageAddMethodSheet } from '@/components/AssetImageAddMethodSheet/AssetImageAddMethodSheet'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import {
  ASSET_PARSE_EDIT_PAGE,
  decodeRouteParam,
  getAssetParseEditLabels,
  type AssetImageAddMethod,
} from '@/constants/assetParseEdit'
import type { AssetParseItemType } from '@/constants/assetParseManage'

export default function AssetParseEditPage() {
  const router = useRouter()
  const type = (router.params.type === 'scene' ? 'scene' : 'character') as AssetParseItemType
  const mode = router.params.mode === 'create' ? 'create' : 'edit'
  const labels = useMemo(() => getAssetParseEditLabels(type, mode), [type, mode])

  const [name, setName] = useState(() =>
    mode === 'create' ? '' : decodeRouteParam(router.params.name),
  )
  const [description, setDescription] = useState(() =>
    mode === 'create' ? '' : decodeRouteParam(router.params.description),
  )
  const [addMethodVisible, setAddMethodVisible] = useState(false)

  const {
    background,
    headerToContentGap,
    paddingX,
    contentWidth,
    uploadHeight,
    uploadRadius,
    uploadBackground,
    uploadIconWidth,
    uploadIconHeight,
    uploadIconToLabelGap,
    uploadToNameGap,
    labelToFieldGap,
    nameToDescriptionGap,
    uploadIcon,
    fieldBackground,
    fieldRadius,
    nameFieldHeight,
    nameFieldPaddingX,
    descriptionFieldHeight,
    descriptionFieldPaddingY,
    descriptionFieldPaddingX,
    scrollAreaTopOffset,
    footerAreaHeight,
    footerAreaBackground,
    footerBottom,
    saveButtonHeight,
    saveButtonRadius,
    saveBackground,
  } = ASSET_PARSE_EDIT_PAGE

  const scrollMaxHeight = `calc(100vh - ${scrollAreaTopOffset}px - ${footerAreaHeight}px)`
  const placeholderClass = 'text-[13px] font-normal leading-normal text-[#a5a5a5]'

  const handleSave = () => {
    if (!name.trim()) {
      void Taro.showToast({ title: labels.namePlaceholder, icon: 'none' })
      return
    }
    void Taro.showToast({ title: '保存成功', icon: 'none' })
    setTimeout(() => {
      void Taro.navigateBack()
    }, 300)
  }

  const handleSelectAddMethod = (method: AssetImageAddMethod) => {
    setAddMethodVisible(false)

    if (method === 'ai') {
      void Taro.showToast({ title: 'AI生成开发中', icon: 'none' })
      return
    }

    void Taro.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: method === 'camera' ? ['camera'] : ['album'],
      success: () => {
        void Taro.showToast({ title: '已选择图片', icon: 'none' })
      },
    })
  }

  return (
    <SecondaryPageLayout
      title={labels.title}
      backgroundColor={background}
      headerToContentGap={headerToContentGap}
    >
      <ScrollView
        scrollY
        enhanced
        showScrollbar={false}
        className='box-border w-full'
        style={{ maxHeight: scrollMaxHeight, paddingBottom: '16px' }}
      >
        <View
          className='box-border w-full'
          style={{
            paddingLeft: `${paddingX}px`,
            paddingRight: `${paddingX}px`,
          }}
        >
          <View
            className='box-border flex flex-col items-center justify-center'
            style={{
              width: `${contentWidth}px`,
              height: `${uploadHeight}px`,
              borderRadius: `${uploadRadius}px`,
              backgroundColor: uploadBackground,
            }}
            onClick={() => setAddMethodVisible(true)}
          >
            <Image
              className='block'
              style={{ width: `${uploadIconWidth}px`, height: `${uploadIconHeight}px` }}
              src={uploadIcon}
              mode='aspectFit'
            />
            <Text
              className='self-stretch text-center text-[13px] font-normal leading-[20.8px] text-[#ffffff]'
              style={{ marginTop: `${uploadIconToLabelGap}px` }}
            >
              {labels.uploadLabel}
            </Text>
          </View>

          <View style={{ marginTop: `${uploadToNameGap}px` }}>
            <Text className='block text-[15px] font-medium leading-normal text-[#f7f7f7]'>
              {labels.nameLabel}
            </Text>
            <View
              className='box-border flex w-full flex-row items-center'
              style={{
                marginTop: `${labelToFieldGap}px`,
                width: `${contentWidth}px`,
                height: `${nameFieldHeight}px`,
                borderRadius: `${fieldRadius}px`,
                backgroundColor: fieldBackground,
                paddingLeft: `${nameFieldPaddingX}px`,
                paddingRight: `${nameFieldPaddingX}px`,
              }}
            >
              <Input
                className='min-w-0 flex-1 text-[13px] font-normal leading-normal text-[#f7f7f7]'
                style={{ height: `${nameFieldHeight}px`, lineHeight: '20px' }}
                placeholder={labels.namePlaceholder}
                placeholderClass={placeholderClass}
                value={name}
                onInput={(event) => setName(event.detail.value)}
              />
            </View>
          </View>

          <View style={{ marginTop: `${nameToDescriptionGap}px` }}>
            <Text className='block text-[15px] font-medium leading-normal text-[#f7f7f7]'>
              {labels.descriptionLabel}
            </Text>
            <Textarea
              className='box-border w-full text-[13px] font-normal leading-normal text-[#f7f7f7]'
              style={{
                marginTop: `${labelToFieldGap}px`,
                width: `${contentWidth}px`,
                height: `${descriptionFieldHeight}px`,
                borderRadius: `${fieldRadius}px`,
                backgroundColor: fieldBackground,
                padding: `${descriptionFieldPaddingY}px ${descriptionFieldPaddingX}px`,
                boxSizing: 'border-box',
              }}
              placeholder={labels.descriptionPlaceholder}
              placeholderClass={placeholderClass}
              value={description}
              maxlength={500}
              onInput={(event) => setDescription(event.detail.value)}
            />
          </View>
        </View>
      </ScrollView>

      <View
        className='fixed bottom-0 left-0 z-10 box-border w-full'
        style={{ height: `${footerAreaHeight}px`, backgroundColor: footerAreaBackground }}
      >
        <View
          className='absolute left-0 box-border flex w-full justify-center px-[16px]'
          style={{ bottom: `${footerBottom}px` }}
        >
          <View
            className='box-border flex items-center justify-center'
            style={{
              width: `${contentWidth}px`,
              height: `${saveButtonHeight}px`,
              borderRadius: `${saveButtonRadius}px`,
              backgroundColor: saveBackground,
            }}
            onClick={handleSave}
          >
            <Text className='text-[15px] font-bold leading-normal text-[#ffffff]'>
              {labels.saveLabel}
            </Text>
          </View>
        </View>
      </View>

      <AssetImageAddMethodSheet
        visible={addMethodVisible}
        onClose={() => setAddMethodVisible(false)}
        onSelect={handleSelectAddMethod}
      />
    </SecondaryPageLayout>
  )
}

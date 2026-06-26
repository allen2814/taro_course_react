import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro, { useDidShow, useRouter } from '@tarojs/taro'
import { useEffect, useMemo, useState } from 'react'

import { AssetImageAddMethodSheet } from '@/components/AssetImageAddMethodSheet/AssetImageAddMethodSheet'
import { AssetParseDescriptionEditPopup } from '@/components/AssetParseDescriptionEditPopup/AssetParseDescriptionEditPopup'
import { AssetParseImagePreviewOverlay } from '@/components/AssetParseImagePreviewOverlay/AssetParseImagePreviewOverlay'
import { AssetParseNameEditPopup } from '@/components/AssetParseNameEditPopup/AssetParseNameEditPopup'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'
import {
  ASSET_PARSE_EDIT_PAGE,
  decodeRouteParam,
  getAssetParseEditLabels,
  type AssetImageAddMethod,
} from '@/constants/assetParseEdit'
import { getAssetAiGeneratePath } from '@/constants/assetAiGenerate'
import type { AssetParseItemType } from '@/constants/assetParseCopy'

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
  const [namePopupVisible, setNamePopupVisible] = useState(false)
  const [descriptionPopupVisible, setDescriptionPopupVisible] = useState(false)
  const [imageUrl, setImageUrl] = useState(() =>
    mode === 'create' ? '' : CREATE_STORY_ASSETS_STEP.icons.itemCover,
  )
  const [imagePreviewVisible, setImagePreviewVisible] = useState(false)
  const [pendingSelectedImageUrl, setPendingSelectedImageUrl] = useState('')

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
    uploadActionButtonSize,
    uploadActionButtonGap,
    uploadActionBottom,
    uploadActionRight,
    uploadPreviewIcon,
    uploadReplaceIcon,
    imageSelectedEvent,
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
  const hasImage = Boolean(imageUrl)

  useEffect(() => {
    const handleImageSelected = (payload: { imageUrl?: string }) => {
      if (payload?.imageUrl) {
        setPendingSelectedImageUrl(payload.imageUrl)
      }
    }

    Taro.eventCenter.on(imageSelectedEvent, handleImageSelected)

    return () => {
      Taro.eventCenter.off(imageSelectedEvent, handleImageSelected)
    }
  }, [imageSelectedEvent])

  useDidShow(() => {
    if (pendingSelectedImageUrl) {
      setImageUrl(pendingSelectedImageUrl)
      setPendingSelectedImageUrl('')
    }
  })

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
      void Taro.navigateTo({
        url: getAssetAiGeneratePath(type),
      })
      return
    }

    void Taro.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: method === 'camera' ? ['camera'] : ['album'],
      success: (result) => {
        const nextImageUrl = result.tempFilePaths[0]
        if (nextImageUrl) {
          setImageUrl(nextImageUrl)
        }
      },
    })
  }

  const handleUploadAreaClick = () => {
    if (!hasImage) {
      setAddMethodVisible(true)
    }
  }

  const handlePreviewImage = (event: { stopPropagation: () => void }) => {
    event.stopPropagation()
    setImagePreviewVisible(true)
  }

  const handleReplaceImage = (event: { stopPropagation: () => void }) => {
    event.stopPropagation()
    setAddMethodVisible(true)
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
            className='relative box-border overflow-hidden'
            style={{
              width: `${contentWidth}px`,
              height: `${uploadHeight}px`,
              borderRadius: `${uploadRadius}px`,
              backgroundColor: uploadBackground,
            }}
            onClick={handleUploadAreaClick}
          >
            {hasImage ? (
              <Image
                className='block h-full w-full'
                src={imageUrl}
                mode='aspectFill'
              />
            ) : (
              <View className='box-border flex h-full w-full flex-col items-center justify-center'>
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
            )}

            {hasImage ? (
              <View
                className='absolute box-border flex flex-row items-center'
                style={{
                  right: `${uploadActionRight}px`,
                  bottom: `${uploadActionBottom}px`,
                  gap: `${uploadActionButtonGap}px`,
                }}
              >
                <View
                  className='box-border flex shrink-0 items-center justify-center'
                  style={{
                    width: `${uploadActionButtonSize}px`,
                    height: `${uploadActionButtonSize}px`,
                  }}
                  onClick={handlePreviewImage}
                >
                  <Image
                    className='block'
                    style={{
                      width: `${uploadActionButtonSize}px`,
                      height: `${uploadActionButtonSize}px`,
                    }}
                    src={uploadPreviewIcon}
                    mode='aspectFit'
                  />
                </View>
                <View
                  className='box-border flex shrink-0 items-center justify-center'
                  style={{
                    width: `${uploadActionButtonSize}px`,
                    height: `${uploadActionButtonSize}px`,
                  }}
                  onClick={handleReplaceImage}
                >
                  <Image
                    className='block'
                    style={{
                      width: `${uploadActionButtonSize}px`,
                      height: `${uploadActionButtonSize}px`,
                    }}
                    src={uploadReplaceIcon}
                    mode='aspectFit'
                  />
                </View>
              </View>
            ) : null}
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
              onClick={() => setNamePopupVisible(true)}
            >
              <Text
                className={`min-w-0 flex-1 text-[13px] font-normal leading-normal ${
                  name.trim() ? 'text-[#f7f7f7]' : 'text-[#a5a5a5]'
                }`}
              >
                {name.trim() || labels.namePlaceholder}
              </Text>
            </View>
          </View>

          <View style={{ marginTop: `${nameToDescriptionGap}px` }}>
            <Text className='block text-[15px] font-medium leading-normal text-[#f7f7f7]'>
              {labels.descriptionLabel}
            </Text>
            <View
              className='box-border w-full'
              style={{
                marginTop: `${labelToFieldGap}px`,
                width: `${contentWidth}px`,
                height: `${descriptionFieldHeight}px`,
                borderRadius: `${fieldRadius}px`,
                backgroundColor: fieldBackground,
                padding: `${descriptionFieldPaddingY}px ${descriptionFieldPaddingX}px`,
              }}
              onClick={() => setDescriptionPopupVisible(true)}
            >
              <Text
                className={`block text-[13px] font-normal leading-normal ${
                  description.trim() ? 'text-[#f7f7f7]' : 'text-[#a5a5a5]'
                }`}
              >
                {description.trim() || labels.descriptionPlaceholder}
              </Text>
            </View>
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

      <AssetParseNameEditPopup
        visible={namePopupVisible}
        value={name}
        title={labels.editNameTitle}
        placeholder={labels.namePlaceholder}
        onClose={() => setNamePopupVisible(false)}
        onConfirm={setName}
      />

      <AssetParseDescriptionEditPopup
        visible={descriptionPopupVisible}
        value={description}
        title={labels.editDescriptionTitle}
        placeholder={labels.descriptionPlaceholder}
        onClose={() => setDescriptionPopupVisible(false)}
        onConfirm={setDescription}
      />

      <AssetParseImagePreviewOverlay
        visible={imagePreviewVisible}
        imageUrl={imageUrl}
        onClose={() => setImagePreviewVisible(false)}
      />
    </SecondaryPageLayout>
  )
}

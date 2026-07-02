import { Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'

import { Banner } from '@/components/Banner/Banner'
import { CustomArtStyleDescriptionEditPopup } from '@/components/CustomArtStyleDescriptionEditPopup/CustomArtStyleDescriptionEditPopup'
import { CustomArtStyleExitConfirmPopup } from '@/components/CustomArtStyleExitConfirmPopup/CustomArtStyleExitConfirmPopup'
import { CustomArtStyleNameEditPopup } from '@/components/CustomArtStyleNameEditPopup/CustomArtStyleNameEditPopup'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { CUSTOM_ART_STYLE_PAGE } from '@/constants/customArtStyle'

export default function CustomArtStylePage() {
  const [styleName, setStyleName] = useState('')
  const [styleDescription, setStyleDescription] = useState('')
  const [namePopupVisible, setNamePopupVisible] = useState(false)
  const [descriptionPopupVisible, setDescriptionPopupVisible] = useState(false)
  const [exitConfirmVisible, setExitConfirmVisible] = useState(false)

  const {
    title,
    background,
    headerToContentGap,
    paddingX,
    sectionGap,
    contentWidth,
    fieldBackground,
    fieldRadius,
    nameFieldHeight,
    nameFieldPadding,
    namePlaceholder,
    descriptionFieldHeight,
    descriptionFieldPaddingY,
    descriptionFieldPaddingX,
    descriptionPlaceholder,
    footerBottom,
    confirmButtonHeight,
    confirmButtonRadius,
    confirmBackground,
    cancelToConfirmGap,
  } = CUSTOM_ART_STYLE_PAGE

  const hasDraftContent = Boolean(styleName.trim() || styleDescription.trim())

  const navigateBack = () => {
    void Taro.navigateBack()
  }

  const handleSaveAndExit = () => {
    if (!styleName.trim()) {
      void Taro.showToast({ title: '请输入风格名称', icon: 'none' })
      return
    }
    navigateBack()
  }

  const handleCancel = () => {
    if (hasDraftContent) {
      setExitConfirmVisible(true)
      return
    }
    navigateBack()
  }

  const handleConfirm = () => {
    handleSaveAndExit()
  }

  const handleDiscardExit = () => {
    setExitConfirmVisible(false)
    navigateBack()
  }

  const handleSaveExit = () => {
    setExitConfirmVisible(false)
    handleSaveAndExit()
  }

  const footerHeight = footerBottom + confirmButtonHeight + cancelToConfirmGap + 24

  return (
    <SecondaryPageLayout
      title={title}
      backgroundColor={background}
      headerToContentGap={headerToContentGap}
    >
      <View
        className='box-border w-full'
        style={{ paddingLeft: `${paddingX}px`, paddingRight: `${paddingX}px`, paddingBottom: `${footerHeight}px` }}
      >
        <Banner title='风格名称' />
        <View
          className='box-border flex items-center'
          style={{
            width: `${contentWidth}px`,
            height: `${nameFieldHeight}px`,
            borderRadius: `${fieldRadius}px`,
            backgroundColor: fieldBackground,
            padding: `${nameFieldPadding}px`,
            boxSizing: 'border-box',
          }}
          onClick={() => setNamePopupVisible(true)}
        >
          <Text
            className={`text-[13px] font-normal leading-normal ${
              styleName ? 'text-[#f7f7f7]' : 'text-[#a5a5a5]'
            }`}
          >
            {styleName || namePlaceholder}
          </Text>
        </View>

        <View style={{ marginTop: `${sectionGap}px` }}>
          <Banner title='风格描述' />
          <View
            className='box-border'
            style={{
              width: `${contentWidth}px`,
              height: `${descriptionFieldHeight}px`,
              borderRadius: `${fieldRadius}px`,
              backgroundColor: fieldBackground,
              paddingTop: `${descriptionFieldPaddingY}px`,
              paddingBottom: `${descriptionFieldPaddingY}px`,
              paddingLeft: `${descriptionFieldPaddingX}px`,
              paddingRight: `${descriptionFieldPaddingX}px`,
              boxSizing: 'border-box',
            }}
            onClick={() => setDescriptionPopupVisible(true)}
          >
            <Text
              className={`text-[13px] font-normal leading-normal ${
                styleDescription ? 'text-[#f7f7f7]' : 'text-[#a5a5a5]'
              }`}
            >
              {styleDescription || descriptionPlaceholder}
            </Text>
          </View>
        </View>
      </View>

      <View
        className='fixed left-0 z-10 box-border flex w-full flex-col items-center'
        style={{
          bottom: 0,
          paddingBottom: `${footerBottom}px`,
          paddingLeft: `${paddingX}px`,
          paddingRight: `${paddingX}px`,
        }}
      >
        <View
          className='box-border flex items-center justify-center'
          style={{
            width: `${contentWidth}px`,
            height: `${confirmButtonHeight}px`,
            borderRadius: `${confirmButtonRadius}px`,
            backgroundColor: confirmBackground,
          }}
          onClick={handleConfirm}
        >
          <Text className='text-[15px] font-bold leading-normal text-[#ffffff]'>确定新建</Text>
        </View>
        <Text
          className='text-[15px] font-normal leading-normal text-[#a5a5a5]'
          style={{ marginTop: `${cancelToConfirmGap}px` }}
          onClick={handleCancel}
        >
          取消
        </Text>
      </View>

      <CustomArtStyleNameEditPopup
        visible={namePopupVisible}
        value={styleName}
        onClose={() => setNamePopupVisible(false)}
        onConfirm={setStyleName}
      />

      <CustomArtStyleDescriptionEditPopup
        visible={descriptionPopupVisible}
        value={styleDescription}
        onClose={() => setDescriptionPopupVisible(false)}
        onConfirm={setStyleDescription}
      />

      <CustomArtStyleExitConfirmPopup
        visible={exitConfirmVisible}
        onDiscard={handleDiscardExit}
        onSave={handleSaveExit}
      />
    </SecondaryPageLayout>
  )
}

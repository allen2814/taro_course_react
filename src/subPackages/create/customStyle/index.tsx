import { Input, Text, Textarea, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'

import { Banner } from '@/components/Banner/Banner'
import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { CUSTOM_ART_STYLE_PAGE } from '@/constants/customArtStyle'

export default function CustomArtStylePage() {
  const [styleName, setStyleName] = useState('')
  const [styleDescription, setStyleDescription] = useState('')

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

  const handleCancel = () => {
    void Taro.navigateBack()
  }

  const handleConfirm = () => {
    if (!styleName.trim()) {
      void Taro.showToast({ title: '请输入风格名称', icon: 'none' })
      return
    }
    void Taro.navigateBack()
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
        <Input
          className='box-border w-full text-[13px] font-normal leading-normal text-[#f7f7f7]'
          style={{
            width: `${contentWidth}px`,
            height: `${nameFieldHeight}px`,
            borderRadius: `${fieldRadius}px`,
            backgroundColor: fieldBackground,
            padding: `${nameFieldPadding}px`,
            boxSizing: 'border-box',
          }}
          placeholder={namePlaceholder}
          placeholderClass='text-[13px] font-normal leading-normal text-[#a5a5a5]'
          value={styleName}
          onInput={(event) => setStyleName(event.detail.value)}
        />

        <View style={{ marginTop: `${sectionGap}px` }}>
          <Banner title='风格描述' />
          <Textarea
            className='box-border w-full text-[13px] font-normal leading-normal text-[#f7f7f7]'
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
            placeholder={descriptionPlaceholder}
            placeholderClass='text-[13px] font-normal leading-normal text-[#a5a5a5]'
            value={styleDescription}
            maxlength={-1}
            onInput={(event) => setStyleDescription(event.detail.value)}
          />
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
    </SecondaryPageLayout>
  )
}

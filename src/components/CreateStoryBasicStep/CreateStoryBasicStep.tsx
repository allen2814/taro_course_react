import { Image, Text, View } from '@tarojs/components'
import { useState } from 'react'

import { Banner } from '@/components/Banner/Banner'
import { CreateStoryBasicTip } from '@/components/CreateStoryBasicTip/CreateStoryBasicTip'
import { CreateStoryVideoRatio } from '@/components/CreateStoryVideoRatio/CreateStoryVideoRatio'
import { EditFilmNamePopup } from '@/components/EditFilmNamePopup/EditFilmNamePopup'
import { SelectArtStylePopup } from '@/components/SelectArtStylePopup/SelectArtStylePopup'
import {
  CREATE_STORY_PAGE,
  getArtStyleById,
  type ArtStyleOption,
  type VideoAspectRatio,
} from '@/constants/createStory'

type CreateStoryBasicStepProps = {
  filmName: string
  aspectRatio: VideoAspectRatio
  artStyleId: string
  artStyleLocked: boolean
  onFilmNameChange: (value: string) => void
  onAspectRatioChange: (value: VideoAspectRatio) => void
  onArtStyleChange: (style: ArtStyleOption) => void
}

export function CreateStoryBasicStep({
  filmName,
  aspectRatio,
  artStyleId,
  artStyleLocked,
  onFilmNameChange,
  onAspectRatioChange,
  onArtStyleChange,
}: CreateStoryBasicStepProps) {
  const [filmNamePopupVisible, setFilmNamePopupVisible] = useState(false)
  const [artStylePopupVisible, setArtStylePopupVisible] = useState(false)

  const selectedArtStyle = getArtStyleById(artStyleId)

  const {
    dividerToContentGap,
    sectionGap,
    contentWidth,
    fieldHeight,
    fieldRadius,
    fieldBackground,
    artStyleCoverSize,
    arrowIconSize,
    filmName: filmNameConfig,
    icons,
  } = CREATE_STORY_PAGE

  return (
    <>
      <View
        className='box-border w-full px-[16px]'
        style={{ marginTop: `${dividerToContentGap}px` }}
      >
        <Banner title='短片名称' />
        <View
          className='box-border flex flex-row items-center'
          style={{
            width: `${contentWidth}px`,
            height: `${fieldHeight}px`,
            borderRadius: `${fieldRadius}px`,
            backgroundColor: fieldBackground,
            paddingLeft: '16px',
            paddingRight: '16px',
          }}
          onClick={() => setFilmNamePopupVisible(true)}
        >
          <Text
            className={`text-[13px] font-normal leading-normal ${
              filmName ? 'text-[#f7f7f7]' : 'text-[#a5a5a5]'
            }`}
          >
            {filmName || filmNameConfig.fieldPlaceholder}
          </Text>
        </View>

        <View style={{ marginTop: `${sectionGap}px` }}>
          <Banner title='美术风格' />
          <View
            className='box-border flex flex-row items-center gap-[12px]'
            style={{
              width: `${contentWidth}px`,
              padding: '12px 16px',
              borderRadius: `${fieldRadius}px`,
              backgroundColor: fieldBackground,
            }}
            onClick={() => setArtStylePopupVisible(true)}
          >
            <Image
              className='block shrink-0'
              style={{
                width: `${artStyleCoverSize}px`,
                height: `${artStyleCoverSize}px`,
              }}
              src={selectedArtStyle.cover}
              mode='aspectFill'
            />
            <Text className='min-w-0 flex-1 text-[13px] font-medium leading-normal text-[#f7f7f7]'>
              {selectedArtStyle.label}
            </Text>
            <Image
              className='block shrink-0'
              style={{ width: `${arrowIconSize}px`, height: `${arrowIconSize}px` }}
              src={icons.chevronRight}
              mode='aspectFit'
            />
          </View>
        </View>

        <View style={{ marginTop: `${sectionGap}px` }}>
          <CreateStoryVideoRatio value={aspectRatio} onChange={onAspectRatioChange} />
        </View>
      </View>

      <CreateStoryBasicTip />

      <EditFilmNamePopup
        visible={filmNamePopupVisible}
        value={filmName}
        onClose={() => setFilmNamePopupVisible(false)}
        onConfirm={onFilmNameChange}
      />

      <SelectArtStylePopup
        visible={artStylePopupVisible}
        selectedId={artStyleId}
        locked={artStyleLocked}
        onClose={() => setArtStylePopupVisible(false)}
        onSelect={onArtStyleChange}
      />
    </>
  )
}

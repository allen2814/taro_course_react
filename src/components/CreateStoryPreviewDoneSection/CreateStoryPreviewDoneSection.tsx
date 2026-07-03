import { Image, Swiper, SwiperItem, Text, View } from '@tarojs/components'

import { StoryboardEditorPreview } from '@/components/StoryboardEditorPreview/StoryboardEditorPreview'
import {
  CREATE_STORY_PREVIEW_STEP,
  type FilmPreviewDownloadOptionKey,
  type FilmPreviewShotItem,
} from '@/constants/createStoryPreview'

type CreateStoryPreviewDoneSectionProps = {
  shots: FilmPreviewShotItem[]
  activeShotIndex: number
  selectedDownloads: FilmPreviewDownloadOptionKey[]
  downloadProcessing: boolean
  saveProcessing: boolean
  onShotChange: (index: number) => void
  onToggleDownload: (key: FilmPreviewDownloadOptionKey) => void
  onSaveExit: () => void
  onFullscreenClick?: () => void
}

function DownloadOptionCard({
  icon,
  title,
  sizeLabel,
  description,
  selected,
  onToggle,
}: {
  icon: string
  title: string
  sizeLabel: string
  description: string
  selected: boolean
  onToggle: () => void
}) {
  const {
    downloadOptionPadding,
    downloadOptionInnerGap,
    downloadOptionRadius,
    downloadOptionBackground,
    downloadOptionSelectedBorderColor,
    downloadOptionSelectedBorderWidth,
    downloadOptionIconSize,
    downloadOptionTitleToSizeGap,
    downloadOptionMetaToDescGap,
    downloadOptionSizePillPaddingY,
    downloadOptionSizePillPaddingX,
    downloadOptionSizePillRadius,
    downloadOptionSizePillBackground,
    selectionCheckboxSize,
    checkboxUnchecked,
    checkboxChecked,
  } = CREATE_STORY_PREVIEW_STEP

  return (
    <View
      className='box-border flex w-full flex-row items-center'
      style={{
        padding: `${downloadOptionPadding}px`,
        gap: `${downloadOptionInnerGap}px`,
        borderRadius: `${downloadOptionRadius}px`,
        backgroundColor: downloadOptionBackground,
        border: selected
          ? `${downloadOptionSelectedBorderWidth}px solid ${downloadOptionSelectedBorderColor}`
          : `${downloadOptionSelectedBorderWidth}px solid transparent`,
      }}
      onClick={onToggle}
    >
      <Image
        className='block shrink-0'
        style={{
          width: `${downloadOptionIconSize}px`,
          height: `${downloadOptionIconSize}px`,
        }}
        src={icon}
        mode='aspectFit'
      />

      <View className='box-border min-w-0 flex-1'>
        <View className='box-border flex flex-row items-center'>
          <Text className='text-[15px] font-medium leading-normal text-[#f7f7f7]'>{title}</Text>
          <View
            className='box-border inline-flex shrink-0 items-center justify-center'
            style={{
              marginLeft: `${downloadOptionTitleToSizeGap}px`,
              padding: `${downloadOptionSizePillPaddingY}px ${downloadOptionSizePillPaddingX}px`,
              borderRadius: `${downloadOptionSizePillRadius}px`,
              backgroundColor: downloadOptionSizePillBackground,
            }}
          >
            <Text className='text-[11px] font-normal leading-normal text-[#f7f7f7]'>{sizeLabel}</Text>
          </View>
        </View>
        <Text
          className='block text-[13px] font-normal leading-normal text-[#8d8c91]'
          style={{ marginTop: `${downloadOptionMetaToDescGap}px` }}
        >
          {description}
        </Text>
      </View>

      <View
        className='box-border flex shrink-0 items-center justify-center'
        style={{
          width: `${selectionCheckboxSize}px`,
          height: `${selectionCheckboxSize}px`,
        }}
      >
        <Image
          className='block'
          style={{
            width: `${selectionCheckboxSize}px`,
            height: `${selectionCheckboxSize}px`,
          }}
          src={selected ? checkboxChecked : checkboxUnchecked}
          mode='aspectFit'
        />
      </View>
    </View>
  )
}

export function CreateStoryPreviewDoneSection({
  shots,
  activeShotIndex,
  selectedDownloads,
  downloadProcessing,
  saveProcessing,
  onShotChange,
  onToggleDownload,
  onSaveExit,
  onFullscreenClick,
}: CreateStoryPreviewDoneSectionProps) {
  const {
    doneDividerToPreviewGap,
    previewToDownloadTitleGap,
    downloadTitleToOptionsGap,
    downloadOptionListGap,
    downloadOptionToSaveGap,
    paddingX,
    contentWidth,
    previewPanelHeight,
    downloadSectionTitle,
    downloadOptions,
    saveExitButtonPaddingY,
    saveExitButtonPaddingX,
    saveExitButtonRadius,
    saveExitButtonBorderColor,
    saveExitButtonBorderWidth,
    saveExitIconSize,
    saveExitIconGap,
    saveExitIcon,
    saveExitLabel,
    saveProcessingLabel,
    downloadButtonDisabledOpacity,
  } = CREATE_STORY_PREVIEW_STEP

  const isActionDisabled = downloadProcessing || saveProcessing

  return (
    <View
      className='box-border w-full'
      style={{
        paddingLeft: `${paddingX}px`,
        paddingRight: `${paddingX}px`,
        paddingBottom: '16px',
      }}
    >
      <View style={{ marginTop: `${doneDividerToPreviewGap}px` }}>
        <Swiper
          className='box-border'
          style={{
            width: `${contentWidth}px`,
            height: `${previewPanelHeight}px`,
          }}
          current={activeShotIndex}
          onChange={(event) => onShotChange(event.detail.current)}
        >
          {shots.map((shot, index) => (
            <SwiperItem key={shot.id}>
              <View className='box-border flex w-full justify-center'>
                <StoryboardEditorPreview
                  mode='storyboardVideo'
                  status='done'
                  generateProgress={100}
                  panelHeight={previewPanelHeight}
                videoInstanceId={`film-preview-video-${shot.id}`}
                videoCoverUrl={shot.cover}
                videoUrl={shot.videoUrl}
                videoDuration={shot.duration}
                shotBadge={{ current: index + 1, total: shots.length }}
                onFullscreenClick={onFullscreenClick}
              />
              </View>
            </SwiperItem>
          ))}
        </Swiper>
      </View>

      <Text
        className='block self-stretch text-[17px] font-medium leading-normal text-[#f7f7f7]'
        style={{ marginTop: `${previewToDownloadTitleGap}px` }}
      >
        {downloadSectionTitle}
      </Text>

      <View
        className='box-border w-full'
        style={{ marginTop: `${downloadTitleToOptionsGap}px` }}
      >
        {downloadOptions.map((option, index) => (
          <View
            key={option.key}
            style={{ marginTop: index > 0 ? `${downloadOptionListGap}px` : undefined }}
          >
            <DownloadOptionCard
              icon={option.icon}
              title={option.title}
              sizeLabel={option.sizeLabel}
              description={option.description}
              selected={selectedDownloads.includes(option.key)}
              onToggle={() => {
                if (isActionDisabled) {
                  return
                }
                onToggleDownload(option.key)
              }}
            />
          </View>
        ))}
      </View>

      <View
        className='box-border flex w-full justify-center'
        style={{ marginTop: `${downloadOptionToSaveGap}px` }}
      >
        <View
          className='box-border inline-flex flex-row items-center justify-center'
          style={{
            padding: `${saveExitButtonPaddingY}px ${saveExitButtonPaddingX}px`,
            borderRadius: `${saveExitButtonRadius}px`,
            border: `${saveExitButtonBorderWidth}px solid ${saveExitButtonBorderColor}`,
            opacity: isActionDisabled ? downloadButtonDisabledOpacity : 1,
          }}
          onClick={() => {
            if (isActionDisabled) {
              return
            }
            onSaveExit()
          }}
        >
          <Image
            className='block shrink-0'
            style={{
              width: `${saveExitIconSize}px`,
              height: `${saveExitIconSize}px`,
            }}
            src={saveExitIcon}
            mode='aspectFit'
          />
          <Text
            className='text-[13px] font-medium leading-normal text-[#f7f7f7]'
            style={{ marginLeft: `${saveExitIconGap}px` }}
          >
            {saveProcessing ? saveProcessingLabel : saveExitLabel}
          </Text>
        </View>
      </View>
    </View>
  )
}

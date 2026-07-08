import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'
import { CREATE_STORY_STORYBOARD_STEP } from '@/constants/createStoryStoryboard'
import { LOGIN_POPUP } from '@/constants/loginPopup'
import { STORYBOARD_EDITOR_PAGE } from '@/constants/storyboardEditor'

export type ComposeFilmConfirmMode = 'initial' | 'recompose'

export type FilmPreviewDownloadOptionKey = 'fullFilm' | 'storyboardVideos'

export type FilmPreviewShotItem = {
  id: string
  cover: string
  videoUrl: string
  duration: number
}

export const CREATE_STORY_PREVIEW_STEP = {
  dividerToContentGap: 41,
  doneDividerToPreviewGap: 20,
  previewToDownloadTitleGap: 20,
  downloadTitleToOptionsGap: 12,
  downloadOptionListGap: 12,
  downloadOptionToSaveGap: 35,
  previewPanelHeight: 210,
  paddingX: 16,
  contentWidth: CREATE_STORY_PAGE.contentWidth,
  animationSize: 142,
  animationGif:
    'https://oss-api-audio.zuidie.net/h5/drama/fa7741d10163479c479d01aa1c4a7bb5/386a5061c60ba1dc100eda8e27fa002d.gif',
  animationToProgressBarGap: 84,
  progressLabelHeight: 13,
  progressTrackHeight: 8,
  progressTrackWidth: 281,
  progressLabelGap: 16,
  progressLabel: '成片合成中...',
  progressTip: '退出界面不会中止合成',
  generatingDuration: 5000,
  progressStepCount: 9,
  footerAreaHeight: CREATE_STORY_ASSETS_STEP.footerAreaHeight,
  footerAreaBackground: CREATE_STORY_PAGE.background,
  footerBottom: CREATE_STORY_ASSETS_STEP.footerBottom,
  footerButtonGap: CREATE_STORY_STORYBOARD_STEP.footerButtonGap,
  prevButtonSize: CREATE_STORY_STORYBOARD_STEP.prevButtonSize,
  prevButtonIcon: CREATE_STORY_STORYBOARD_STEP.prevButtonIcon,
  downloadButtonWidth: 277,
  downloadButtonHeight: 52,
  downloadButtonRadius: 26,
  downloadButtonBackground: '#6366F1',
  downloadButtonDisabledOpacity: 0.5,
  downloadSectionTitle: '选择下载内容 (可多选)',
  downloadOptionPadding: 16,
  downloadOptionInnerGap: 14,
  downloadOptionRadius: 16,
  downloadOptionBackground: '#393939',
  downloadOptionSelectedBorderColor: '#6366F1',
  downloadOptionSelectedBorderWidth: 1.5,
  downloadOptionIconSize: 40,
  downloadOptionTitleToSizeGap: 6,
  downloadOptionMetaToDescGap: 3,
  downloadOptionSizePillPaddingY: 1,
  downloadOptionSizePillPaddingX: 6,
  downloadOptionSizePillRadius: 33,
  downloadOptionSizePillBackground: '#2B2B2B',
  selectionCheckboxSize: 20,
  checkboxUnchecked: LOGIN_POPUP.checkboxUnchecked,
  checkboxChecked: LOGIN_POPUP.checkboxChecked,
  saveExitButtonPaddingY: 10,
  saveExitButtonPaddingX: 19,
  saveExitButtonRadius: 33,
  saveExitButtonBorderColor: '#393939',
  saveExitButtonBorderWidth: 1.5,
  saveExitIconSize: 20,
  saveExitIconGap: 8,
  saveExitLabel: '保存进度并退出',
  saveProcessingLabel: '保存中...',
  downloadProcessingLabel: '处理中...',
  downloadConfirmPopup: {
    width: 270,
    height: 136,
    borderRadius: 12,
    background: '#FFFFFF',
    paddingTop: 20,
    titleToMessageGap: 8,
    messageToButtonsGap: 20,
    buttonWidth: 135,
    buttonHeight: 44,
    title: '下载确认',
    message: '正在使用非Wi-Fi网络，下载预计消耗2.7MB流量。',
    cancelLabel: '取消',
    confirmLabel: '继续下载',
  },
  downloadOptions: [
    {
      key: 'fullFilm' as const,
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/94008814ae6550281af623c4495a12cf/14d7e8c0bc590114f2e92b1b1315ef72.png',
      title: '完整成片',
      sizeLabel: '0.9 MB',
      description: '下载系统自动拼接后的最终视频成品',
    },
    {
      key: 'storyboardVideos' as const,
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/99c302af83c86f71c96bc1da4e369bcd/e76356523b101748ba4b09818c7b7c83.png',
      title: '所有分镜视频',
      sizeLabel: '1.8 MB',
      description: '导出各个镜头对应的独立原始视频',
    },
  ],
  saveExitIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/896827bf69ee73391749d80b7a291314/9a9b5a9e044fd95fab4b7fc1824ea460.png',
  mockShots: [
    {
      id: 'film-shot-1',
      cover: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoCover,
      videoUrl: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoUrl,
      duration: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoDuration,
    },
    {
      id: 'film-shot-2',
      cover: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoCover,
      videoUrl: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoUrl,
      duration: STORYBOARD_EDITOR_PAGE.storyboardVideo.mockVideoDuration,
    },
  ] satisfies FilmPreviewShotItem[],
  composeConfirmPopup: {
    width: 280,
    borderRadius: 16,
    background: '#242424',
    paddingTop: 22,
    paddingX: 16,
    paddingBottom: 21,
    titleToMessageGap: 12,
    messageToButtonsGap: 20,
    buttonGap: 12,
    buttonHeight: 42,
    buttonRadius: 24,
    cancelBackground: '#393939',
    confirmBackground: '#6366F1',
    cancelLabel: '取消',
    initialTitle: '确认合成成片',
    initialConfirmLabel: '确认合成',
    recomposeTitle: '重新合成成片?',
    recomposeMessage: '当前项目已有成片，重新合成将覆盖原视频',
    recomposeConfirmLabel: '确认合成并覆盖',
  },
} as const

export function getFilmComposeProgressSteps(duration: number, stepCount: number) {
  const interval = duration / stepCount

  return Array.from({ length: stepCount }, (_, index) => ({
    at: Math.round(interval * (index + 1)),
    value: Math.min(99, Math.floor(((index + 1) / stepCount) * 100)),
  }))
}

export type VideoAspectRatio = 'portrait' | 'landscape'

export type ArtStyleOption = {
  id: string
  label: string
  cover: string
  isRealistic?: boolean
}

const ART_STYLE_COVER_2D =
  'http://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png'
const ART_STYLE_COVER_3D =
  'http://oss-api-audio.zuidie.net/h5/drama/7683829e648fdee6c1dcc35f486d566b/423453986f613c3ad491822b75b9e595.png'
const ART_STYLE_COVER_REALISTIC =
  'http://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png'

export const ART_STYLE_OPTIONS: ArtStyleOption[] = [
  { id: '2d-anime', label: '2D动漫', cover: ART_STYLE_COVER_2D },
  { id: '3d-anime', label: '3D动漫', cover: ART_STYLE_COVER_3D },
  { id: 'realistic', label: '真人写实', cover: ART_STYLE_COVER_REALISTIC, isRealistic: true },
  { id: 'ink-wash', label: '水墨风', cover: ART_STYLE_COVER_2D },
  { id: 'pixel', label: '像素风', cover: ART_STYLE_COVER_3D },
]

export const DEFAULT_ART_STYLE = ART_STYLE_OPTIONS[0]

export const CREATE_STORY_PAGE = {
  background: '#242424',
  headerToTabsGap: 16,
  tabGap: 14,
  selectedIndicatorGap: 9,
  dividerToContentGap: 20,
  sectionGap: 20,
  tipGap: 20,
  contentWidth: 343,
  fieldHeight: 52,
  fieldRadius: 12,
  fieldBackground: '#393939',
  artStyleCoverSize: 64,
  arrowIconSize: 20,
  footerButtonHeight: 52,
  footerButtonBottom: 46,
  footerButtonRadius: 26,
  filmName: {
    maxLength: 20,
    fieldPlaceholder: '请输入短片名称~',
    editPlaceholder: '未命名短片',
    invalidCharsHint: '输入内容不可包含 \\ / : * ? " < > | 等无效字符',
  },
  editFilmNamePopup: {
    width: 343,
    paddingTop: 25,
    paddingX: 16,
    borderRadius: 16,
    background: '#242424',
    titleToInputGap: 16,
    inputToHintGap: 10,
    hintToActionsGap: 20,
    inputBackground: '#1C1C1E',
    inputRadius: 12,
    hintWidth: 260,
    buttonHeight: 46,
    buttonRadius: 24,
    cancelBackground: '#393939',
    confirmBackground: '#6366F1',
  },
  lockIcon:
    'http://oss-api-audio.zuidie.net/h5/drama/fa6d5c3206317b0401572cb75c524af2/10de75c6961d7b102cdb4cfeb6a66f1e.png',
  lockIconSize: 14,
  dividerColor: '#4E4E4E',
  defaultArtStyle: {
    label: DEFAULT_ART_STYLE.label,
    cover: DEFAULT_ART_STYLE.cover,
  },
  artStylePopup: {
    width: 375,
    height: 460,
    borderRadiusTop: 16,
    background: '#242424',
    paddingTop: 20,
    paddingX: 16,
    titleToNoticeGap: 16,
    noticeHeight: 108,
    noticeRadius: 12,
    noticePaddingY: 16,
    noticePaddingX: 9,
    noticeToListGap: 20,
    itemSize: 108,
    itemRadius: 6,
    itemGap: 10,
    itemBorderDefault: '#3C3E43',
    itemBorderSelected: '#6366F1',
    itemSelectedShadow: '0 0 12px 0 rgba(139, 92, 246, 0.25)',
    customItemBackground: '#2B2B2B',
    customIconTop: 33.75,
    customIconToLabelGap: 5.75,
    addIcon:
      'http://oss-api-audio.zuidie.net/h5/drama/0b358693cb9088397722d78739e58ad4/24e6351108f5a82edb7536c33419023f.png',
    addIconSize: 40.5,
    coverOffsetSelected: -21.64,
    coverOffsetDefault: -27.29,
  },
  basicTip: {
    prefix: '提示：',
    prefixColor: '#d0d0d0',
    content:
      '在此设置的美术风格将作为本短片的默认设置，本短片分镜视频将自动应用，支持针对单个分镜再单独修改。',
    contentColor: '#8d8c91',
  },
  videoRatio: {
    containerHeight: 124,
    cardWidth: 153,
    cardHeight: 100,
    iconSize: 32,
    options: [
      {
        key: 'portrait' as const,
        label: '竖屏(9:16)',
        iconSelected:
          'http://oss-api-audio.zuidie.net/h5/drama/96d886331a4471878485676d5603c317/c6cb10013a38d2dc39b3b783733d2d71.png',
        iconDefault:
          'http://oss-api-audio.zuidie.net/h5/drama/1b699e67acbfdb68a8454e9e9e8ffe22/a5c246ace37b16ab7682d37e875e9240.png',
      },
      {
        key: 'landscape' as const,
        label: '横屏(16:9)',
        iconSelected:
          'http://oss-api-audio.zuidie.net/h5/drama/76ce5281314154a2cac594f7aabcc374/65bf3db11e82db4283570cbc3c4cb38b.png',
        iconDefault:
          'http://oss-api-audio.zuidie.net/h5/drama/141a29a97198c5dc75746e07dec132cc/7bf0af883b1a2fe91815e1d6c61f9b83.png',
      },
    ],
  },
  icons: {
    chevronRight:
      'http://oss-api-audio.zuidie.net/h5/drama/1cecfb7e2d749529ac4dede08830aa9e/aa3a8d3d5a3b3ce1eac5ff11db883386.png',
  },
  steps: [
    { key: 'basic', label: '基础配置' },
    { key: 'script', label: '剧本输入' },
    { key: 'assets', label: '资产解析' },
    { key: 'storyboard', label: '分镜生成' },
    { key: 'preview', label: '成片预览' },
  ],
} as const

export type CreateStoryStepKey = (typeof CREATE_STORY_PAGE.steps)[number]['key']

export function isCreateStepUnlocked(stepIndex: number, maxCompletedStep: number) {
  return stepIndex <= maxCompletedStep + 1
}

export function getCreateStoryNextButtonLabel(activeStep: number) {
  const nextStep = CREATE_STORY_PAGE.steps[activeStep + 1]
  if (!nextStep) {
    return '完成'
  }
  return `下一步：${nextStep.label}`
}

const FILM_NAME_INVALID_PATTERN = /[\\/:*?"<>|]/

export function isFilmNameInvalid(value: string) {
  return FILM_NAME_INVALID_PATTERN.test(value)
}

export function getArtStyleById(id: string): ArtStyleOption {
  return ART_STYLE_OPTIONS.find((item) => item.id === id) ?? DEFAULT_ART_STYLE
}

import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'

export type AssetGenerateOptionKey = 'redrawAll' | 'generateRemaining'

export const ASSET_GENERATE_OPTIONS_SHEET = {
  width: 375,
  paddingTop: 20,
  paddingX: 16,
  paddingBottom: 56,
  borderRadiusTop: 32,
  background: CREATE_STORY_PAGE.background,
  titleToOptionsGap: 16,
  optionGap: 12,
  optionToCancelGap: 12,
  optionPaddingY: 12,
  optionPaddingX: 16,
  optionRadius: 16,
  optionBackground: '#1C1C1E',
  optionIconSize: 35,
  optionIconGap: 12,
  titleToDescGap: 8,
  cancelWidth: CREATE_STORY_PAGE.contentWidth,
  cancelPaddingY: 14,
  cancelPaddingX: 43,
  cancelRadius: 26,
  cancelBackground: '#393939',
  starSize: CREATE_STORY_ASSETS_STEP.icons.starSize,
  starIcon: CREATE_STORY_ASSETS_STEP.icons.star,
  redrawAllPoints: 28,
  generateRemainingPoints: 24,
  options: [
    {
      key: 'redrawAll' as const,
      titlePrefix: '重绘全部参考图',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/1c415c5dfeffa227f6de30ed975a6869/08ac434b00f795f43616b53a19c7435c.png',
      description:
        '重新生成所有资产参考图，覆盖现有内容。适用于想要完全改变风格或重新构思资产的情况。',
    },
    {
      key: 'generateRemaining' as const,
      titlePrefix: '生成剩余参考图',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/94008814ae6550281af623c4495a12cf/14d7e8c0bc590114f2e92b1b1315ef72.png',
    },
  ],
  descriptionMutedColor: '#8d8c91',
  descriptionHighlightColor: '#f7f7f7',
} as const

export const ASSET_REDRAW_ALL_CONFIRM_POPUP = {
  width: 280,
  radius: 16,
  background: '#242424',
  paddingTop: 22,
  paddingX: 16,
  paddingBottom: 21,
  titleToMessageGap: 12,
  messageHighlightColor: '#6366F1',
  buttonGap: 12,
  buttonRadius: 24,
  cancelBackground: '#393939',
  confirmBackground: '#6366F1',
  confirmWidth: 118,
  buttonPaddingY: 11,
  title: '确认重绘全部参考图？',
  messagePrefix: '重新生成将覆盖现有参考图，且将再次扣除',
  messageSuffix: '积分。',
  confirmLabel: '确认重绘',
} as const

export const ASSET_REPARSE_CONFIRM_POPUP = {
  width: 280,
  radius: 16,
  background: '#242424',
  paddingTop: 22,
  paddingX: 16,
  paddingBottom: 21,
  titleToMessageGap: 12,
  buttonGap: 12,
  buttonRadius: 24,
  cancelBackground: '#393939',
  confirmBackground: '#6366F1',
  confirmWidth: 118,
  buttonPaddingY: 11,
  title: '确认重新解析？',
  message: '重新解析将覆盖已有资产数据，是否继续？',
  confirmLabel: '确认覆盖',
} as const

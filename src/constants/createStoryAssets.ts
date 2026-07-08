import { CREATE_STORY_PAGE } from '@/constants/createStory'
import type { AssetParseItemType } from '@/constants/assetParseCopy'

export type AssetParseListItem = {
  id: string
  name: string
  type: AssetParseItemType
  description?: string
  referenceReady?: boolean
}

export type AssetParseSectionConfig = {
  key: string
  title: string
  addLabel: string
  items: AssetParseListItem[]
}

const ITEM_COVER =
  'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png'

export const CREATE_STORY_ASSETS_STEP = {
  dividerToContentGap: CREATE_STORY_PAGE.dividerToContentGap,
  paddingX: 16,
  contentWidth: CREATE_STORY_PAGE.contentWidth,
  sectionGap: CREATE_STORY_PAGE.sectionGap,
  animationSize: 200,
  animationToProgressGap: 10,
  progressToTipGap: 4,
  parsingDuration: 5000,
  progressStepCount: 9,
  animationImage:
    'https://oss-api-audio.zuidie.net/h5/drama/d3adaf9bd4bcb7a54b767fccfc28d9f6/680d2cdf10bcb5dea588d4ce87307a73.webp',
  progressTip: '退出界面不会中止解析',
  headerToListGap: 12,
  listItemSize: 107,
  listItemGap: 11,
  listItemNameLeft: 8,
  listItemNameBottom: 5,
  listItemEditTop: 7,
  listItemEditRight: 7,
  listItemEditSize: 19,
  listItemGeneratingAnimationSize: 40,
  listItemGeneratingAnimationGap: 4,
  listItemGeneratingBackground: '#393939',
  listItemGeneratingTextColor: '#8d8c91',
  referenceGeneratingButtonLabel: '参考图生成中...',
  referenceGenerateDuration: 5000,
  referenceGenerateProgressStepCount: 9,
  listToActionsGap: 30,
  actionButtonGap: 12,
  actionButtonWidth: 239,
  actionButtonHeight: 51,
  actionButtonPaddingY: 14,
  actionButtonPaddingX: 43,
  actionButtonRadius: 26,
  actionButtonBackground: '#393939',
  footerAreaHeight: 108,
  footerAreaBackground: CREATE_STORY_PAGE.background,
  footerBottom: 46,
  prevButtonWidth: 136,
  prevButtonHeight: 52,
  prevButtonRadius: 26,
  prevButtonBorderColor: '#6366F1',
  storyboardButtonWidth: 191,
  storyboardButtonHeight: 52,
  collapsedRowCount: 3,
  generateAllPoints: 24,
  reparsePoints: 5,
  storyboardPoints: 10,
  icons: {
    chevronExpanded:
      'https://oss-api-audio.zuidie.net/h5/drama/4a485196eca33d092120f8c72df792c2/f18c3a9572b11c8b3d83cf6a68188905.png',
    chevronCollapsed:
      'https://oss-api-audio.zuidie.net/h5/drama/207dec807170937ba70b0e005984d0e7/b36e4c2a930efc244c8c3278d1a6aa7a.png',
    chevronSize: 13,
    chevronGap: 6,
    add:
      'https://oss-api-audio.zuidie.net/h5/drama/3449524eb3ef08b876a6342e8f360ae1/83496fe937a052303f75394cfc02e683.png',
    addSize: 17,
    addLabelGap: 6,
    itemCover: ITEM_COVER,
    edit:
      'https://oss-api-audio.zuidie.net/h5/drama/c028dbac7adf99f5d5a85ebde8e716fe/5e3692cc15d697fa97780931a103d875.png',
    star:
      'https://oss-api-audio.zuidie.net/h5/drama/c491f9f3634d4a6b2b302bb89139865c/a00bbafeedbf6dd2b2ea97967fd17251.png',
    starSize: 14,
  },
  sections: [
    {
      key: 'characters',
      title: '人物角色',
      addLabel: '添加角色',
      items: [
        { id: 'char-1', name: '苏清柔', type: 'character' },
        { id: 'char-2', name: '人物名字', type: 'character' },
        { id: 'char-3', name: '人物名字', type: 'character' },
        { id: 'char-4', name: '人物名字', type: 'character' },
        { id: 'char-5', name: '人物名字', type: 'character' },
        { id: 'char-6', name: '人物名字', type: 'character' },
      ],
    },
    {
      key: 'scenes',
      title: '核心场景',
      addLabel: '添加场景',
      items: [
        { id: 'scene-1', name: '场景名字', type: 'scene' },
        { id: 'scene-2', name: '场景名字', type: 'scene' },
      ],
    },
  ] satisfies AssetParseSectionConfig[],
} as const

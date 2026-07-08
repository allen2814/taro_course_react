import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'

export type StoryboardListItem = {
  id: string
  index: number
  title: string
  script: string
  isNew?: boolean
}

const MOCK_SCRIPT =
  '剧本内容内容内容剧本内容内容内容剧本内容内容内容剧本内容内容内容'

export const CREATE_STORY_STORYBOARD_STEP = {
  dividerToContentGap: CREATE_STORY_PAGE.dividerToContentGap,
  paddingX: 16,
  contentWidth: CREATE_STORY_PAGE.contentWidth,
  animationWidth: 160,
  animationHeight: 153,
  animationImage:
    'https://oss-api-audio.zuidie.net/h5/drama/398c34aa5acc917156c75c12594d5fca/55a2db0a25884fe4d10685658f02f9eb.png',
  animationToProgressGap: 16,
  progressToTipGap: 4,
  progressLabel: '分镜表生成中',
  progressTip: '分镜表生成中，退出界面不会中止任务',
  generatingDuration: 5000,
  progressStepCount: 9,
  listTopOffset: 20,
  headerToListGap: 20,
  listItemGap: 16,
  listItemPadding: 16,
  listItemInnerGap: 14,
  listItemRadius: 12,
  listItemBackground: '#272A31',
  coverSize: 115,
  coverRadius: 12,
  coverBackground: 'rgba(255, 255, 255, 0.06)',
  coverPadding: 8,
  coverIconSize: 24.3,
  coverIconToLabelGap: 4,
  coverPendingLabel: '待生成',
  badgePaddingY: 3,
  badgePaddingX: 10,
  badgeRadius: 100,
  badgeBackground: '#242424',
  badgeOffset: 8,
  titleToScriptGap: 14,
  scriptWidth: 154,
  scriptLineHeight: 16.5,
  moreIconSize: 20,
  moreIconInset: 16,
  newBadgeWidth: 41,
  newBadgeHeight: 21,
  reorderControlSize: 40,
  reorderControlGap: 35,
  headerActionPaddingY: 6,
  headerActionPaddingX: 10,
  headerActionGap: 4,
  headerActionRadius: 100,
  headerActionsGap: 8,
  reorderBorderColor: '#6366F1',
  editorBackground: '#6366F1',
  headerActionIconSize: 16,
  footerAreaHeight: CREATE_STORY_ASSETS_STEP.footerAreaHeight,
  footerAreaBackground: CREATE_STORY_PAGE.background,
  footerBottom: CREATE_STORY_ASSETS_STEP.footerBottom,
  footerButtonGap: 14,
  prevButtonSize: 52,
  prevButtonIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/dddd9ae6e40ef7145333e2aca09be3f5/bfe8aa2ee6203c231c3bae1f1a3fa189.png',
  batchButtonWidth: 175,
  batchButtonHeight: 52,
  batchButtonRadius: 26,
  batchButtonBackground: '#6366F1',
  batchButtonDisabledOpacity: 0.5,
  batchButtonPaddingX: 6,
    batchButtonContentGap: 2,
  batchGeneratePoints: 1050,
  regenerateButtonTopGap: 30,
  regenerateButtonWidth: 343,
  regenerateButtonHeight: 52,
  regenerateButtonRadius: 26,
  regenerateButtonBorderColor: '#6366F1',
  regenerateContentGap: 8,
  regeneratePoints: 10,
  regenerateStarSize: 8,
  regenerateLabel: '重新生成分镜表',
  composeButtonWidth: 88,
  composeButtonHeight: 52,
  composeButtonRadius: 26,
  composeButtonBorderColor: '#393939',
  composeButtonDisabledTextColor: '#8d8c91',
  icons: {
    reorder:
      'https://oss-api-audio.zuidie.net/h5/drama/ca680f83f880ce101d79d25ed583952c/f0830ec0cf16e9db9493eb19ec817dca.png',
    editor:
      'https://oss-api-audio.zuidie.net/h5/drama/b6f2d90d58715669f01dff8e2ff4a9d5/b204a63fca122da28fed38d8a8dc621c.png',
    coverPending:
      'https://oss-api-audio.zuidie.net/h5/drama/55b17b4e6567240e97203dd8f6adabed/c5e0e787c2170ed43f4155b482ce0b76.png',
    more:
      'https://oss-api-audio.zuidie.net/h5/drama/5c613127abdb0c36f987492b23d718ed/33dd0c0ddb00f0b705157138a34fc56a.png',
    newBadge:
      'https://oss-api-audio.zuidie.net/h5/drama/3b3dec85add944feb2743d2186334b7f/32b65de84c32b6f7db2f6693001b02e0.png',
    moveUp:
      'https://oss-api-audio.zuidie.net/h5/drama/a7d0f80d7d7063fba34730d1cfc063db/8778fa414de1675c3e3d75699e3c9403.png',
    moveDown:
      'https://oss-api-audio.zuidie.net/h5/drama/728fa40d6c85f7c060caf4a5a06531d4/50bbd9350042e173fe6cdbc27d9ae365.png',
    saveAndExit:
      'https://oss-api-audio.zuidie.net/h5/drama/ca680f83f880ce101d79d25ed583952c/f0830ec0cf16e9db9493eb19ec817dca.png',
    star: CREATE_STORY_ASSETS_STEP.icons.star,
    starSize: CREATE_STORY_ASSETS_STEP.icons.starSize,
  },
  mockItems: [
    {
      id: 'storyboard-new-preview',
      index: 1,
      title: '新分镜',
      script: MOCK_SCRIPT,
      isNew: true,
    },
    ...Array.from({ length: 9 }, (_, index) => ({
      id: `storyboard-${index + 1}`,
      index: index + 2,
      title: `标题${index + 1}`,
      script: MOCK_SCRIPT,
    })),
  ] satisfies StoryboardListItem[],
} as const

export function formatStoryboardIndex(index: number) {
  return String(index).padStart(2, '0')
}

export type StoryboardItemActionKey = 'insertAbove' | 'insertBelow' | 'edit' | 'delete'

export const STORYBOARD_ITEM_ACTION_SHEET = {
  width: 375,
  actionAreaHeight: 224,
  borderRadiusTop: 20,
  background: CREATE_STORY_PAGE.background,
  actionTextColor: '#f7f7f7',
  deleteTextColor: '#FF453A',
  dividerColor: '#393939',
  actionToCancelGap: 10,
  gapColor: '#2b2b2b',
  cancelAreaHeight: 85,
  options: [
    { key: 'insertAbove' as const, label: '向上插入分镜' },
    { key: 'insertBelow' as const, label: '向下插入分镜' },
    { key: 'edit' as const, label: '编辑分镜' },
    { key: 'delete' as const, label: '删除', danger: true },
  ],
} as const

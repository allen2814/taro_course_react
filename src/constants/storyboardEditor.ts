import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { ASSET_AI_GENERATE_PAGE } from '@/constants/assetAiGenerate'
import { CREATE_STORY_ASSETS_STEP, type AssetParseListItem } from '@/constants/createStoryAssets'
import { HISTORY_RECORD_PAGE } from '@/constants/historyRecord'
import { CREATE_STORY_STORYBOARD_STEP } from '@/constants/createStoryStoryboard'
import { PAGE_HEADER } from '@/constants/pageHeader'

export type StoryboardEditorTabKey = 'referenceImage' | 'storyboardVideo'

export type StoryboardResolutionKey = '2k' | '3k'

export type StoryboardReferenceAddActionKey = 'album' | 'history'

export type StoryboardHistoryRecordFilterKey = 'currentStoryboard' | 'all'

export type StoryboardAspectRatioKey =
  | 'smart'
  | '1:1'
  | '3:4'
  | '4:3'
  | '16:9'
  | '9:16'
  | '2:3'
  | '3:2'
  | '21:9'

export const STORYBOARD_ASPECT_RATIO_OPTIONS = [
  {
    key: 'smart' as const,
    label: '智能',
    icon: 'http://oss-api-audio.zuidie.net/h5/drama/0e0cfcf2390e9345495b870c057a27b8/4acd6d0e0ba6a2ba388431d0bdfac687.png',
  },
  {
    key: '1:1' as const,
    label: '1:1',
    icon: 'http://oss-api-audio.zuidie.net/h5/drama/276413dc88a9de641a803a2b298c6e15/bb1c6dbdfd3571465befbda84675ac3b.png',
  },
  {
    key: '3:4' as const,
    label: '3:4',
    icon: 'http://oss-api-audio.zuidie.net/h5/drama/61c54aa7a09d3fa6cd0adcf1f8359e90/6179dd300ec1e4f304f05ec95d5d93c4.png',
  },
  {
    key: '4:3' as const,
    label: '4:3',
    icon: 'http://oss-api-audio.zuidie.net/h5/drama/144dbc4793098f05e722a31d4e386207/15662f5a212cb3651c5e6eb1e80502b0.png',
  },
  {
    key: '16:9' as const,
    label: '16:9',
    icon: 'http://oss-api-audio.zuidie.net/h5/drama/d5a3668666a3b69026d35f4cf4b98d34/b13c257304d0b724d0b0f3d2b4d5bfba.png',
  },
  {
    key: '9:16' as const,
    label: '9:16',
    icon: 'http://oss-api-audio.zuidie.net/h5/drama/0493b929ac03acadcbc6a0c1484d846c/8f1ba83718a289c08922bfd9ab6ec221.png',
  },
  {
    key: '2:3' as const,
    label: '2:3',
    icon: 'http://oss-api-audio.zuidie.net/h5/drama/eba94c14a6a8d8c14f7b16d09bbb479c/7b6f9a60779e278fd0465751e28e1432.png',
  },
  {
    key: '3:2' as const,
    label: '3:2',
    icon: 'http://oss-api-audio.zuidie.net/h5/drama/43ef90bf123e345e684b41887af37478/0a2df3ff640db11a7d06e3e2a73b4f7e.png',
  },
  {
    key: '21:9' as const,
    label: '21:9',
    icon: 'http://oss-api-audio.zuidie.net/h5/drama/775ae58e53bd6f3fd32ccb315f7e318a/b78990ef0724755cf31a33e6eccf7d4f.png',
  },
] as const

export const STORYBOARD_RESOLUTION_OPTIONS = [
  { key: '2k' as const, label: '高清 2K' },
  { key: '3k' as const, label: '超清 3K' },
] as const

export function formatStoryboardGenerateTag(
  aspectRatio: StoryboardAspectRatioKey,
  resolution: StoryboardResolutionKey,
  imageCount: number,
) {
  const aspectLabel =
    STORYBOARD_ASPECT_RATIO_OPTIONS.find((item) => item.key === aspectRatio)?.label ?? aspectRatio
  const resolutionLabel = resolution === '2k' ? '2K' : '3K'

  return `${aspectLabel} | ${resolutionLabel} | ${imageCount}张`
}

export function splitStoryboardGenerateTag(tagText: string) {
  const parts = tagText.split('|').map((part) => part.trim())
  const aspectLabel = parts[0] ?? '9:16'
  const resolutionLabel = parts[1] ?? '2K'
  const countLabel = parts[2] ?? '1张'

  const aspectRatio =
    STORYBOARD_ASPECT_RATIO_OPTIONS.find((item) => item.label === aspectLabel)?.key ?? '9:16'
  const resolution: StoryboardResolutionKey = resolutionLabel.toUpperCase() === '3K' ? '3k' : '2k'
  const imageCount = Number.parseInt(countLabel, 10) || 1

  return { aspectRatio, resolution, imageCount }
}

export function getStoryboardGenerateRequiredPoints(imageCount: number) {
  return STORYBOARD_EDITOR_PAGE.generateCostPerImage * imageCount
}

export const STORYBOARD_TITLE_MAX_LENGTH = 20

export const STORYBOARD_EDITOR_PAGE = {
  path: '/subPackages/create/storyboardEditor/index',
  background: CREATE_STORY_PAGE.background,
  paddingX: 16,
  contentWidth: CREATE_STORY_PAGE.contentWidth,
  headerHeight: 22,
  headerToTabsGap: 20,
  backLabel: '分镜表',
  backLabelGap: 6,
  titleIconSize: 22,
  titleIconGap: 4,
  tabBarWidth: 343,
  tabBarHeight: 45,
  tabBarRadius: 43,
  tabBarBackground: '#2B2B2B',
  tabBarPadding: 4,
  tabItemRadius: 61,
  tabActiveBackground: '#393939',
  tabActiveTextColor: '#f7f7f7',
  tabInactiveTextColor: '#8d8c91',
  tabsToContentGap: 16,
  sectionTitleToContentGap: 16,
  previewTitleToPanelGap: 12,
  panelHeight: 170,
  panelRadius: 12,
  panelBackground: '#393939',
  previewEmptyIconWidth: 45,
  previewEmptyIconHeight: 55,
  previewEmptyIconToTitleGap: 12,
  previewEmptyTitleToTipGap: 2,
  descriptionSectionTopGap: 20,
  descriptionTitleToPanelGap: 12,
  descriptionPanelPaddingY: 12,
  descriptionPanelPaddingX: 16,
  descriptionPlaceholder: '输入画面描述，可穿插@角色/场景/参考图',
  descriptionPlaceholderColor: '#a5a5a5',
  descriptionControlsTopGap: 12,
  descriptionControlsHeight: 29,
  tagPaddingY: 6,
  tagPaddingX: 10,
  tagGap: 6,
  tagRadius: 49,
  tagBackground: '#2B2B2B',
  tagDividerWidth: 1,
  tagDividerHeight: 11,
  tagDividerColor: '#4E4E4E',
  mentionIconSize: 29,
  tagToMentionGap: 10,
  generateCostPerImage: 3,
  generateCostStarSize: 11,
  generateCostGap: 2,
  generateButtonPaddingY: 5,
  generateButtonPaddingX: 25,
  generateButtonRadius: 24,
  generateButtonBackground: '#6366F1',
  generateButtonToCostGap: 10,
  descriptionEditSheet: {
    title: '编辑画面描述',
    borderRadiusTop: 20,
    background: CREATE_STORY_PAGE.background,
    paddingTop: 16,
    paddingX: 16,
    paddingBottom: 34,
    titleToPanelGap: 16,
    panelHeight: 210,
    panelRadius: 12,
    panelBackground: '#393939',
    panelPaddingY: 12,
    panelPaddingX: 16,
    addButtonSize: ASSET_AI_GENERATE_PAGE.promptEditPopup.addButtonSize,
    addButtonRadius: ASSET_AI_GENERATE_PAGE.promptEditPopup.addButtonRadius,
    addButtonBackground: ASSET_AI_GENERATE_PAGE.promptEditPopup.addButtonBackground,
    addButtonPadding: ASSET_AI_GENERATE_PAGE.promptEditPopup.addButtonPadding,
    addIconSize: ASSET_AI_GENERATE_PAGE.promptEditPopup.addIconSize,
    addIcon: ASSET_AI_GENERATE_PAGE.promptEditPopup.addIcon,
    addToTextareaGap: 8,
    textareaHeight: 80,
  },
  mentionPickerSheet: {
    title: '编辑画面描述',
    height: 666,
    borderRadiusTop: 20,
    background: CREATE_STORY_PAGE.background,
    paddingTop: 16,
    paddingX: 16,
    paddingBottom: 34,
    titleToPanelGap: 16,
    panelToMentionTitleGap: 20,
    mentionTitle: '可能@的内容',
    mentionTitleToListGap: 12,
    mentionItemSize: CREATE_STORY_ASSETS_STEP.listItemSize,
    mentionItemGap: CREATE_STORY_ASSETS_STEP.listItemGap,
    mentionCoverToNameGap: 6,
    mentionItemCover:
      'http://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
  },
  referenceAddActionSheet: {
    width: 375,
    actionAreaHeight: 112,
    borderRadiusTop: 20,
    background: CREATE_STORY_PAGE.background,
    actionTextColor: '#f7f7f7',
    dividerColor: '#393939',
    actionToCancelGap: 10,
    gapColor: '#2b2b2b',
    cancelAreaHeight: 85,
    options: [
      { key: 'album' as const, label: '从相册上传' },
      { key: 'history' as const, label: '历史生成记录中选择' },
    ],
  },
  historyRecordPickerSheet: {
    height: 666,
    borderRadiusTop: 20,
    background: CREATE_STORY_PAGE.background,
    paddingTop: 16,
    paddingX: 16,
    title: HISTORY_RECORD_PAGE.title,
    titleToContentGap: 20,
    tipText: HISTORY_RECORD_PAGE.tipText,
    emptyTitle: HISTORY_RECORD_PAGE.emptyTitle,
    emptySubtitle: HISTORY_RECORD_PAGE.emptySubtitle,
    confirmLabel: '确认选择',
    confirmButtonWidth: 343,
    confirmButtonHeight: 52,
    confirmButtonBottom: 46,
    confirmButtonRadius: 26,
    confirmButtonBackground: '#6366F1',
    confirmButtonDisabledOpacity: 0.5,
    filters: [
      { id: 'currentStoryboard' as const, label: '本分镜' },
      { id: 'all' as const, label: '全部' },
    ],
  },
  generateSettingsSheet: {
    title: '编辑画面描述',
    height: 666,
    borderRadiusTop: 20,
    background: CREATE_STORY_PAGE.background,
    paddingTop: 16,
    paddingX: 16,
    paddingBottom: 34,
    titleToPanelGap: 16,
    panelToScrollGap: 20,
    titleHeight: 22,
    sectionGap: 20,
    labelToControlGap: 12,
    clarityTabBarWidth: 343,
    clarityTabBarHeight: 46,
    clarityTabBarRadius: 12,
    clarityTabBarBackground: '#2B2B2B',
    clarityTabBarPadding: 4,
    clarityTabItemRadius: 12,
    clarityTabActiveBackground: '#393939',
    clarityTabActiveTextColor: '#f7f7f7',
    clarityTabInactiveTextColor: '#8d8c91',
    aspectRatioItemSize: 62,
    aspectRatioItemGap: 8,
    aspectRatioItemRadius: 12,
    aspectRatioItemBorderColor: '#6366F1',
    aspectRatioItemBackground: '#1C1C1E',
    aspectRatioIconSize: 20,
    aspectRatioLabelColor: '#a5a5a5',
    sliderTrackWidth: 327,
    sliderTrackHeight: 3,
    sliderTrackRadius: 35,
    sliderTrackBackground: '#4E4E4E',
    sliderThumbSize: 20,
    sliderThumbColor: '#6366F1',
    sliderLabelColor: '#a5a5a5',
    imageCountMin: 1,
    imageCountMax: 9,
  },
  retentionNoteTopGap: 12,
  scrollAreaTopOffset:
    PAGE_HEADER.regionTop + 22 + 20 + 45 + 16,
  footerAreaHeight: 108,
  footerAreaBackground: '#2B2B2B',
  footerPaddingTop: 13,
  footerPaddingX: 16,
  footerPaddingBottom: 46,
  frameSize: 49,
  frameRadius: 9,
  frameBackground: CREATE_STORY_PAGE.background,
  frameActiveBorderColor: '#6366F1',
  frameActiveBorderWidth: 1.5,
  frameInactiveBorderColor: '#313131',
  frameBadgeSize: 15,
  frameBadgeActiveColor: '#6366F1',
  frameBadgeInactiveColor: '#313131',
  framePendingTextColor: '#8d8c91',
  frameAddIconSize: 16,
  frameToAddGap: 10,
  headerActionPaddingY: CREATE_STORY_STORYBOARD_STEP.headerActionPaddingY,
  headerActionPaddingX: CREATE_STORY_STORYBOARD_STEP.headerActionPaddingX,
  headerActionGap: CREATE_STORY_STORYBOARD_STEP.headerActionGap,
  headerActionRadius: CREATE_STORY_STORYBOARD_STEP.headerActionRadius,
  headerActionIconSize: CREATE_STORY_STORYBOARD_STEP.headerActionIconSize,
  headerActionBorderColor: CREATE_STORY_STORYBOARD_STEP.reorderBorderColor,
  titleEditPopup: {
    title: '编辑分镜标题',
    placeholder: '请输入分镜标题',
    width: 343,
    paddingTop: 25,
    paddingX: 16,
    borderRadius: 16,
    background: '#242424',
    titleToInputGap: 16,
    inputToActionsGap: 20,
    inputBackground: '#1C1C1E',
    inputRadius: 12,
    inputHeight: 52,
    inputPaddingX: 16,
    buttonHeight: 46,
    buttonRadius: 24,
    buttonGap: 12,
    cancelBackground: '#393939',
    confirmBackground: '#6366F1',
  },
  tabs: [
    { key: 'referenceImage' as const, label: '参考图生成' },
    { key: 'storyboardVideo' as const, label: '分镜视频生成' },
  ],
  tagItems: ['9:16', '2K', '1张'],
  icons: {
    title:
      'http://oss-api-audio.zuidie.net/h5/drama/b6f2d90d58715669f01dff8e2ff4a9d5/b204a63fca122da28fed38d8a8dc621c.png',
    history:
      'http://oss-api-audio.zuidie.net/h5/drama/8979b8f7af893960465d0883eb507e07/9e6dedbafe175dfb1896596696a926de.png',
    previewEmpty:
      'http://oss-api-audio.zuidie.net/h5/drama/26ee6b242b50d3bff99e3b5a7dd6cf30/86fad41d6e920e4dc9808dacb343fea4.png',
    mention:
      'http://oss-api-audio.zuidie.net/h5/drama/8938b2227d8eeef66b6f06d9341cc2eb/ad0af476fc340d4dec67000b27a6fd9b.png',
    star: CREATE_STORY_STORYBOARD_STEP.icons.star,
    frameAdd:
      'http://oss-api-audio.zuidie.net/h5/drama/3449524eb3ef08b876a6342e8f360ae1/83496fe937a052303f75394cfc02e683.png',
  },
  mockFrames: [
    { id: 'frame-1', index: 1, isActive: true },
    { id: 'frame-2', index: 2, isActive: false },
    { id: 'frame-3', index: 3, isActive: false },
    { id: 'frame-4', index: 4, isActive: false },
    { id: 'frame-11', index: 11, isActive: false },
  ],
} as const

export function getStoryboardEditorPath(params: { index: number; title: string }) {
  return `${STORYBOARD_EDITOR_PAGE.path}?index=${params.index}&title=${encodeURIComponent(params.title)}`
}

export function decodeStoryboardEditorTitle(value?: string) {
  if (!value) {
    return '新分镜'
  }

  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export function getStoryboardMentionItems(): AssetParseListItem[] {
  return CREATE_STORY_ASSETS_STEP.sections.flatMap((section) => [...section.items])
}

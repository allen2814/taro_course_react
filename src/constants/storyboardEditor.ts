import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { ASSET_AI_GENERATE_PAGE } from '@/constants/assetAiGenerate'
import { CREATE_STORY_ASSETS_STEP, type AssetParseListItem } from '@/constants/createStoryAssets'
import { HISTORY_RECORD_PAGE } from '@/constants/historyRecord'
import { LOGIN_POPUP } from '@/constants/loginPopup'
import { CREATE_STORY_STORYBOARD_STEP } from '@/constants/createStoryStoryboard'
import { PAGE_HEADER } from '@/constants/pageHeader'

export type StoryboardEditorTabKey = 'referenceImage' | 'storyboardVideo'

export type StoryboardResolutionKey = '2k' | '3k'

export type StoryboardReferenceAddActionKey = 'album' | 'history'

export type StoryboardHistoryRecordFilterKey = 'currentStoryboard' | 'all'

export type StoryboardHistoryBrowseFilterKey = 'all' | 'image' | 'video'

export type StoryboardHistoryRecordMediaType = 'image' | 'video'

export type StoryboardHistoryRecordItem = {
  id: string
  type: StoryboardHistoryRecordMediaType
  cover: string
  mediaUrl?: string
  duration?: string
}

export type StoryboardHistoryRecordGroup = {
  label: string
  items: StoryboardHistoryRecordItem[]
}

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
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/0e0cfcf2390e9345495b870c057a27b8/4acd6d0e0ba6a2ba388431d0bdfac687.png',
  },
  {
    key: '1:1' as const,
    label: '1:1',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/276413dc88a9de641a803a2b298c6e15/bb1c6dbdfd3571465befbda84675ac3b.png',
  },
  {
    key: '3:4' as const,
    label: '3:4',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/61c54aa7a09d3fa6cd0adcf1f8359e90/6179dd300ec1e4f304f05ec95d5d93c4.png',
  },
  {
    key: '4:3' as const,
    label: '4:3',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/144dbc4793098f05e722a31d4e386207/15662f5a212cb3651c5e6eb1e80502b0.png',
  },
  {
    key: '16:9' as const,
    label: '16:9',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/d5a3668666a3b69026d35f4cf4b98d34/b13c257304d0b724d0b0f3d2b4d5bfba.png',
  },
  {
    key: '9:16' as const,
    label: '9:16',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/0493b929ac03acadcbc6a0c1484d846c/8f1ba83718a289c08922bfd9ab6ec221.png',
  },
  {
    key: '2:3' as const,
    label: '2:3',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/eba94c14a6a8d8c14f7b16d09bbb479c/7b6f9a60779e278fd0465751e28e1432.png',
  },
  {
    key: '3:2' as const,
    label: '3:2',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/43ef90bf123e345e684b41887af37478/0a2df3ff640db11a7d06e3e2a73b4f7e.png',
  },
  {
    key: '21:9' as const,
    label: '21:9',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/775ae58e53bd6f3fd32ccb315f7e318a/b78990ef0724755cf31a33e6eccf7d4f.png',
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

export function getStoryboardVideoGenerateRequiredPoints() {
  return STORYBOARD_EDITOR_PAGE.storyboardVideo.generateCostPerVideo
}

export function getStoryboardEditorProgressSteps(
  duration: number,
  stepCount: number,
) {
  const interval = duration / stepCount

  return Array.from({ length: stepCount }, (_, index) => ({
    at: Math.round(interval * (index + 1)),
    value: Math.min(99, Math.floor(((index + 1) / stepCount) * 100)),
  }))
}

export type StoryboardEditorPreviewStatus = 'empty' | 'generating' | 'done'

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
  generateButtonPaddingX: 18,
  generateButtonRadius: 24,
  generateButtonBackground: '#6366F1',
  generateButtonToCostGap: 10,
  controlsDisabledOpacity: 0.5,
  generatingDuration: 5000,
  generatingProgressStepCount: 9,
  referenceImagePreview: {
    sectionTitle: '画面预览',
    descriptionTitle: '画面描述',
    generatingIcon:
      'https://oss-api-audio.zuidie.net/h5/drama/79be6894ef8b2797e992b9f265f4ac71/46490ef1f884fa0926717bab7657f743.png',
    generatingIconWidth: 32,
    generatingIconHeight: 29,
    generatingTextGap: 6,
    resultPaddingLeft: 16,
    resultPaddingTop: 16,
    resultImageWidth: 98,
    resultImageHeight: 138,
    resultImageRadius: 6,
    resultImageBackground: '#D9D9D9',
    mockResultImage:
      'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
  },
  storyboardVideo: {
    sectionTitle: '视频预览',
    descriptionTitle: '视频描述',
    descriptionPlaceholder: '输入视频描述，可穿插@角色/场景/参考图',
    videoModelLabel: 'Seedance 2.0 Pro',
    videoModelPillHeight: 29,
    videoModelPillPaddingY: 6,
    videoModelPillPaddingX: 10,
    videoModelPillGap: 6,
    videoModelPillRadius: 49,
    videoModelPillBackground: '#2B2B2B',
    videoModelSettingsGap: 6,
    videoModelSettingsIconSize: 12,
    videoModelSettingsIcon:
      'https://oss-api-audio.zuidie.net/h5/drama/ca680f83f880ce101d79d25ed583952c/f0830ec0cf16e9db9493eb19ec817dca.png',
    generateCostPerVideo: 105,
    generatingPreviewBackground: '#030303',
    redrawButtonPaddingY: 6,
    redrawButtonPaddingX: 10,
    redrawButtonGap: 4,
    redrawButtonRadius: 100,
    redrawButtonBorderColor: '#6366F1',
    redrawIconSize: 16,
    redrawIcon:
      'https://oss-api-audio.zuidie.net/h5/drama/54f6b1d735d3795f5b0e3043cd8357ac/9338063d455963e52f217a2b1a1d3697.png',
    playButtonSize: 41,
    playButtonIcon:
      'https://oss-api-audio.zuidie.net/h5/drama/3e528a4683232ff4de4052e47aa7afad/e34c205e012b3c7c07f1f9abf8015bdd.png',
    progressBottom: 20,
    progressTimeAbove: 7,
    progressTrackWidth: 287,
    progressToFullscreenGap: 12,
    fullscreenButtonSize: 20,
    fullscreenIcon:
      'https://oss-api-audio.zuidie.net/h5/drama/91cb345491b7b7b2527acf2ea0aaa2b5/b7cdf4a429e272793852c0465e1b8678.png',
    mockVideoDuration: 7,
    mockVideoCover:
      'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
    mockVideoUrl:
      'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
    fullscreenPreview: {
      videoToProgressGap: 5,
      progressTrackWidth: 343,
      progressToTimeGap: 12,
      footerPaddingX: 16,
      downloadSize: 26,
    },
  },
  descriptionEditSheet: {
    imageTitle: '编辑画面描述',
    videoTitle: '编辑视频描述',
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
      'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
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
  historyRecordSheet: {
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
    filters: HISTORY_RECORD_PAGE.filters,
    groupTitleToItemsGap: 12,
    groupGap: 20,
    itemSize: 107,
    itemGap: 11,
    itemRadius: 8,
    durationInset: 6,
    manageBarWidth: 375,
    manageBarHeight: 108,
    manageBarBackground: '#2B2B2B',
    manageBarPaddingTop: 22,
    manageBarPaddingX: 80,
    manageBarPaddingBottom: 46,
    manageActionSize: 40,
    selectionCheckboxSize: 20,
    selectionCheckboxInset: 6,
    checkboxUnchecked: LOGIN_POPUP.checkboxUnchecked,
    checkboxChecked: LOGIN_POPUP.checkboxChecked,
    icons: {
      download:
        'https://oss-api-audio.zuidie.net/h5/drama/57c5462015f625855b44e36284ec2a21/8e3f9d263521ad7532fa2a16952ecf8f.png',
      delete:
        'https://oss-api-audio.zuidie.net/h5/drama/7d979af2f91334d17b02f7b776814b0c/460dc26d5ea6376e791a933189fe0d5d.png',
    },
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
      message: '当前非 Wi-Fi 环境，是否继续下载？',
    },
    deleteConfirmPopup: {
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
      description: '删除后，相关素材记录将被永久移除，无法找回。',
    },
    previewSheet: {
      height: 724,
      borderRadiusTop: 20,
      background: CREATE_STORY_PAGE.background,
      mediaHeight: 634,
      mediaOverlay: '#00000021',
      footerHeight: 90,
      footerPaddingX: 35,
      footerPaddingTop: 18,
      downloadSize: 40,
      applyButtonWidth: 195,
      applyButtonHeight: 43,
      applyButtonRadius: 38,
      applyButtonBackground: '#6366F1',
      applyButtonLabel: '应用成分镜视频',
      playButtonSize: 56,
      progressBottom: 41,
      icons: {
        download:
          'https://oss-api-audio.zuidie.net/h5/drama/57c5462015f625855b44e36284ec2a21/8e3f9d263521ad7532fa2a16952ecf8f.png',
        play:
          'https://oss-api-audio.zuidie.net/h5/drama/3e528a4683232ff4de4052e47aa7afad/e34c205e012b3c7c07f1f9abf8015bdd.png',
      },
    },
    mockGroups: [
      {
        label: '今天',
        items: [
          {
            id: 'history-today-1',
            type: 'image' as const,
            cover:
              'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
          },
          {
            id: 'history-today-2',
            type: 'video' as const,
            cover:
              'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
            mediaUrl:
              'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
            duration: '00:07',
          },
          {
            id: 'history-today-3',
            type: 'image' as const,
            cover:
              'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
          },
        ],
      },
      {
        label: '昨天',
        items: [
          {
            id: 'history-yesterday-1',
            type: 'video' as const,
            cover:
              'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
            mediaUrl:
              'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
            duration: '00:15',
          },
          {
            id: 'history-yesterday-2',
            type: 'image' as const,
            cover:
              'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
          },
        ],
      },
    ] satisfies StoryboardHistoryRecordGroup[],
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
      'https://oss-api-audio.zuidie.net/h5/drama/b6f2d90d58715669f01dff8e2ff4a9d5/b204a63fca122da28fed38d8a8dc621c.png',
    history:
      'https://oss-api-audio.zuidie.net/h5/drama/8979b8f7af893960465d0883eb507e07/9e6dedbafe175dfb1896596696a926de.png',
    previewEmpty:
      'https://oss-api-audio.zuidie.net/h5/drama/26ee6b242b50d3bff99e3b5a7dd6cf30/86fad41d6e920e4dc9808dacb343fea4.png',
    mention:
      'https://oss-api-audio.zuidie.net/h5/drama/8938b2227d8eeef66b6f06d9341cc2eb/ad0af476fc340d4dec67000b27a6fd9b.png',
    star: CREATE_STORY_STORYBOARD_STEP.icons.star,
    frameAdd:
      'https://oss-api-audio.zuidie.net/h5/drama/3449524eb3ef08b876a6342e8f360ae1/83496fe937a052303f75394cfc02e683.png',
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

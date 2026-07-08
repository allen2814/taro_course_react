import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'

import type { AssetParseItemType } from '@/constants/assetParseCopy'

export const ASSET_AI_GENERATE_COPY: Record<
  AssetParseItemType,
  {
    title: string
    promptPlaceholder: string
    promptEditPlaceholder: string
    confirmLabel: string
  }
> = {
  character: {
    title: '角色形象生成',
    promptPlaceholder: '请输入角色外貌、服装、年龄等描述，用于生成角色图片',
    promptEditPlaceholder: '请输入角色外貌、服装、年龄等描述。',
    confirmLabel: '确认选择',
  },
  scene: {
    title: '场景画面生成',
    promptPlaceholder: '请输入场景环境、光影、氛围等描述，用于生成场景画面',
    promptEditPlaceholder: '请输入场景环境、光影、氛围等描述。',
    confirmLabel: '确认选用',
  },
}

export const ASSET_AI_GENERATE_PAGE = {
  path: '/subPackages/create/assetAiGenerate/index',
  background: CREATE_STORY_PAGE.background,
  paddingX: 16,
  headerToContentGap: 20,
  contentWidth: CREATE_STORY_PAGE.contentWidth,
  promptInnerWidth: 311,
  promptFieldHeight: 190,
  promptFieldRadius: 12,
  promptFieldBackground: '#393939',
  promptFieldPaddingY: 12,
  promptFieldPaddingX: 16,
  promptToPreviewGap: 20,
  previewHeight: 325,
  previewRadius: 12,
  previewBackground: '#393939',
  previewIconWidth: 32,
  previewIconHeight: 29,
  previewIconToLabelGap: 6,
  scrollAreaTopOffset: 126,
  footerAreaHeight: 108,
  footerAreaBackground: CREATE_STORY_PAGE.background,
  footerBottom: CREATE_STORY_ASSETS_STEP.footerBottom,
  confirmButtonHeight: 52,
  confirmButtonRadius: 26,
  confirmButtonActiveBackground: '#6366F1',
  confirmButtonDisabledOpacity: 0.5,
  generatePoints: 4,
  generatingAnimationSize: 90,
  generatingAnimationToProgressGap: 10,
  generatingDuration: CREATE_STORY_ASSETS_STEP.parsingDuration,
  generatingProgressStepCount: CREATE_STORY_ASSETS_STEP.progressStepCount,
  generatingAnimationImage: CREATE_STORY_ASSETS_STEP.animationImage,
  redrawButtonPaddingY: 6,
  redrawButtonPaddingX: 12,
  redrawButtonGap: 4,
  redrawButtonRadius: 27.98,
  redrawButtonBorderColor: '#6366F1',
  redrawButtonBackground: '#6366f126',
  redrawIconSize: 13,
  redrawIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/1c70f09fe6727377f3e295dec48932c3/414f5b71edda9930165d0b12b4b6cd19.png',
  previewToResultsGap: 12,
  resultItemSize: 56,
  resultItemRadius: 12,
  resultItemGap: 10,
  resultItemBackground: '#D9D9D9',
  resultItemSelectedBorderColor: '#6366F1',
  resultItemSelectedBorderWidth: 1.5,
  resultSelectedIconSize: 15,
  resultSelectedIconInset: 5,
  resultSelectedIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/00d24d0a203de149d4598d771d058444/0915bc50e1bb59079be5098bb8b4dbff.png',
  resultPreviewBackground: '#D9D9D9',
  previewIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/79be6894ef8b2797e992b9f265f4ac71/46490ef1f884fa0926717bab7657f743.png',
  promptEditPopup: {
    width: 343,
    height: 299,
    radius: 16,
    background: '#242424',
    paddingTop: 20,
    titleToContentGap: 20,
    contentWidth: 311,
    contentHeight: 210,
    contentRadius: 12,
    contentBackground: '#1C1C1E',
    contentPaddingY: 12,
    contentPaddingX: 16,
    addButtonSize: 52,
    addButtonRadius: 8,
    addButtonBackground: '#2B2B2B',
    addButtonPadding: 16,
    addIconSize: 19.5,
    addIcon:
      'https://oss-api-audio.zuidie.net/h5/drama/0b358693cb9088397722d78739e58ad4/24e6351108f5a82edb7536c33419023f.png',
    starIcon:
      'https://oss-api-audio.zuidie.net/h5/drama/c491f9f3634d4a6b2b302bb89139865c/a00bbafeedbf6dd2b2ea97967fd17251.png',
    starSize: 11,
    generateButtonPaddingY: 5,
    generateButtonPaddingX: 25,
    generateButtonRadius: 24,
    generateButtonBackground: '#6366F1',
    bottomRowGap: 8,
  },
} as const

export function getAssetAiGenerateLabels(type: AssetParseItemType) {
  const copy = ASSET_AI_GENERATE_COPY[type]

  return {
    title: copy.title,
    promptLabel: '提示词',
    previewLabel: '预览',
    previewPending: '待生成',
    generatingLabel: '生成中...',
    promptPlaceholder: copy.promptPlaceholder,
    promptEditPlaceholder: copy.promptEditPlaceholder,
    promptEditTitle: '编辑提示词',
    consumeLabel: '消耗',
    generateLabel: '生成',
    redrawLabel: '重绘',
    confirmLabel: copy.confirmLabel,
  }
}

export function getAssetAiGeneratePath(type: AssetParseItemType) {
  return `${ASSET_AI_GENERATE_PAGE.path}?type=${encodeURIComponent(type)}`
}

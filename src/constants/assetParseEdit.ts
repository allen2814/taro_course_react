import { CREATE_STORY_PAGE } from '@/constants/createStory'
import { CREATE_STORY_ASSETS_STEP } from '@/constants/createStoryAssets'

import type { AssetParseEditMode, AssetParseItemType } from '@/constants/assetParseCopy'

export type { AssetParseEditMode, AssetParseItemType } from '@/constants/assetParseCopy'
export { getAssetParseEditLabels } from '@/constants/assetParseCopy'

export const ASSET_PARSE_EDIT_PAGE = {
  path: '/subPackages/create/assetEdit/index',
  background: CREATE_STORY_PAGE.background,
  paddingX: 16,
  headerToContentGap: 20,
  contentWidth: CREATE_STORY_PAGE.contentWidth,
  uploadHeight: 325,
  uploadRadius: 12,
  uploadBackground: '#393939',
  uploadIconWidth: 32,
  uploadIconHeight: 29,
  uploadIconToLabelGap: 6,
  uploadToNameGap: 20,
  labelToFieldGap: 12,
  nameToDescriptionGap: 20,
  fieldBackground: '#393939',
  fieldRadius: 12,
  nameFieldHeight: 52,
  nameFieldPaddingX: 16,
  descriptionFieldHeight: 170,
  descriptionFieldPaddingY: 12,
  descriptionFieldPaddingX: 16,
  descriptionTextWidth: 311,
  placeholderColor: '#a5a5a5',
  scrollAreaTopOffset: 126,
  footerAreaHeight: 108,
  footerAreaBackground: CREATE_STORY_PAGE.background,
  footerBottom: CREATE_STORY_ASSETS_STEP.footerBottom,
  saveButtonHeight: 52,
  saveButtonRadius: 26,
  saveBackground: '#6366F1',
  uploadIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/79be6894ef8b2797e992b9f265f4ac71/46490ef1f884fa0926717bab7657f743.png',
  uploadActionButtonSize: 34,
  uploadActionButtonGap: 20,
  uploadActionBottom: 16,
  uploadActionRight: 12,
  uploadPreviewIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/d7da137991ce3bb17ebf94c767dc0939/07d3f5ad45edf26923c0e97b7e24b978.png',
  uploadReplaceIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/9d4b7b3309d9694b7751931968583a61/ed80cb74d2271cd4c2f3480c9bfab9d5.png',
  imagePreviewDownloadBottom: 54,
  imagePreviewDownloadSize: 40,
  imagePreviewDownloadIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/57c5462015f625855b44e36284ec2a21/8e3f9d263521ad7532fa2a16952ecf8f.png',
  imageSelectedEvent: 'assetParseImageSelected',
  nameEditPopup: {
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
  descriptionEditPopup: {
    width: 343,
    paddingTop: 25,
    paddingX: 16,
    paddingBottom: 25,
    borderRadius: 16,
    background: '#242424',
    titleToContentGap: 16,
    contentBackground: '#1C1C1E',
    contentRadius: 12,
    contentHeight: 210,
    contentPaddingY: 12,
    contentPaddingX: 16,
    contentToActionsGap: 20,
    buttonHeight: 52,
    buttonRadius: 26,
    confirmBackground: '#6366F1',
  },
} as const

export const ASSET_IMAGE_ADD_METHOD_SHEET = {
  width: 375,
  height: 382,
  paddingTop: 20,
  paddingX: 16,
  paddingBottom: 56,
  borderRadiusTop: 32,
  background: CREATE_STORY_PAGE.background,
  titleToActionsGap: 16,
  actionGap: 12,
  actionToCancelGap: 12,
  actionPaddingY: 12,
  actionPaddingX: 16,
  actionRadius: 16,
  actionBackground: '#1C1C1E',
  actionIconSize: 35,
  actionIconGap: 14,
  cancelWidth: CREATE_STORY_PAGE.contentWidth,
  cancelPaddingY: 14,
  cancelPaddingX: 43,
  cancelRadius: 26,
  cancelBackground: '#393939',
  options: [
    {
      key: 'ai',
      label: 'AI生成',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/a87e460b514cc3c674c1a7a400e518bb/4547826d9b79e27334fa62f69afab777.png',
    },
    {
      key: 'camera',
      label: '拍照',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/83e4daab3f8efa8e44d7d9f4b52c93df/fa3f95ee1e54ec6966dbc209531fbb31.png',
    },
    {
      key: 'album',
      label: '从本地相册选择',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/c806bbf3c5483dabd4d5e8372212f3e4/811176c9a82ec4e1217a230169f7b46c.png',
    },
  ],
} as const

export type AssetImageAddMethod = (typeof ASSET_IMAGE_ADD_METHOD_SHEET.options)[number]['key']

export function getAssetParseEditPath(params: {
  type: AssetParseItemType
  mode?: AssetParseEditMode
  id?: string
  name?: string
  description?: string
}) {
  const mode = params.mode ?? 'edit'
  const query = [`type=${encodeURIComponent(params.type)}`, `mode=${encodeURIComponent(mode)}`]

  if (params.id) {
    query.push(`id=${encodeURIComponent(params.id)}`)
  }
  if (params.name) {
    query.push(`name=${encodeURIComponent(params.name)}`)
  }
  if (params.description) {
    query.push(`description=${encodeURIComponent(params.description)}`)
  }

  return `${ASSET_PARSE_EDIT_PAGE.path}?${query.join('&')}`
}

export function decodeRouteParam(value?: string) {
  if (!value) {
    return ''
  }

  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

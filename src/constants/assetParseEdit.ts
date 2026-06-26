import { CREATE_STORY_PAGE } from '@/constants/createStory'

import type { AssetParseItemType } from '@/constants/assetParseManage'

export type AssetParseEditMode = 'create' | 'edit'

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
  footerBottom: 50,
  saveButtonHeight: 52,
  saveButtonRadius: 26,
  saveBackground: '#6366F1',
  uploadIcon:
    'http://oss-api-audio.zuidie.net/h5/drama/79be6894ef8b2797e992b9f265f4ac71/46490ef1f884fa0926717bab7657f743.png',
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
      icon: 'http://oss-api-audio.zuidie.net/h5/drama/a87e460b514cc3c674c1a7a400e518bb/4547826d9b79e27334fa62f69afab777.png',
    },
    {
      key: 'camera',
      label: '拍照',
      icon: 'http://oss-api-audio.zuidie.net/h5/drama/83e4daab3f8efa8e44d7d9f4b52c93df/fa3f95ee1e54ec6966dbc209531fbb31.png',
    },
    {
      key: 'album',
      label: '从本地相册选择',
      icon: 'http://oss-api-audio.zuidie.net/h5/drama/c806bbf3c5483dabd4d5e8372212f3e4/811176c9a82ec4e1217a230169f7b46c.png',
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

export function getAssetParseEditLabels(type: AssetParseItemType, mode: AssetParseEditMode = 'edit') {
  const isCreate = mode === 'create'

  if (type === 'character') {
    return {
      title: isCreate ? '新建角色' : '编辑角色',
      uploadLabel: '添加角色形象',
      nameLabel: '角色名称',
      descriptionLabel: '角色描述',
      namePlaceholder: '输入角色名称',
      descriptionPlaceholder:
        '描述角色的核心特征与细节等，例如性格、背景故事或独特的视觉元素...',
      saveLabel: isCreate ? '保存' : '保存修改',
    }
  }

  return {
    title: isCreate ? '新建场景' : '编辑场景',
    uploadLabel: '添加场景形象',
    nameLabel: '场景名称',
    descriptionLabel: '场景描述',
    namePlaceholder: '输入场景名称',
    descriptionPlaceholder: '描述场景的核心特征与环境细节等...',
    saveLabel: isCreate ? '保存' : '保存修改',
  }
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

export type AssetParseItemType = 'character' | 'scene'

export type AssetParseEditMode = 'create' | 'edit'

type AssetParseCopy = {
  createTitle: string
  editTitle: string
  uploadLabel: string
  nameLabel: string
  descriptionLabel: string
  editNameTitle: string
  editDescriptionTitle: string
  namePlaceholder: string
  descriptionPlaceholder: string
  deleteTitle: string
  deletePrefix: string
}

export const ASSET_PARSE_COPY: Record<AssetParseItemType, AssetParseCopy> = {
  character: {
    createTitle: '新建角色',
    editTitle: '编辑角色',
    uploadLabel: '添加角色形象',
    nameLabel: '角色名称',
    descriptionLabel: '角色描述',
    editNameTitle: '编辑角色名称',
    editDescriptionTitle: '编辑角色描述',
    namePlaceholder: '输入角色名称',
    descriptionPlaceholder:
      '描述角色的核心特征与细节等，例如性格、背景故事或独特的视觉元素...',
    deleteTitle: '删除角色资产',
    deletePrefix: '删除角色',
  },
  scene: {
    createTitle: '新建场景',
    editTitle: '编辑场景',
    uploadLabel: '添加场景形象',
    nameLabel: '场景名称',
    descriptionLabel: '场景描述',
    editNameTitle: '编辑场景名称',
    editDescriptionTitle: '编辑场景描述',
    namePlaceholder: '输入场景名称',
    descriptionPlaceholder:
      '描述场景的核心特征与细节等，例如光影氛围、空间布局或独特的视觉元素...',
    deleteTitle: '删除场景资产',
    deletePrefix: '删除场景',
  },
}

export const ASSET_PARSE_DELETE_MESSAGE_SUFFIX = '？相关参考图将被一并删除，不可恢复。'

export const ASSET_PARSE_NAME_MAX_LENGTH = 20
export const ASSET_PARSE_DESCRIPTION_MAX_LENGTH = 1000

export function getAssetParseTypeFromSectionKey(sectionKey: string): AssetParseItemType {
  return sectionKey === 'scenes' ? 'scene' : 'character'
}

export function getAssetParseEditLabels(type: AssetParseItemType, mode: AssetParseEditMode = 'edit') {
  const copy = ASSET_PARSE_COPY[type]
  const isCreate = mode === 'create'

  return {
    title: isCreate ? copy.createTitle : copy.editTitle,
    uploadLabel: copy.uploadLabel,
    nameLabel: copy.nameLabel,
    descriptionLabel: copy.descriptionLabel,
    editNameTitle: copy.editNameTitle,
    editDescriptionTitle: copy.editDescriptionTitle,
    namePlaceholder: copy.namePlaceholder,
    descriptionPlaceholder: copy.descriptionPlaceholder,
    saveLabel: isCreate ? '保存' : '保存修改',
  }
}

export function getAssetParseDeleteLabels(type: AssetParseItemType) {
  const copy = ASSET_PARSE_COPY[type]

  return {
    title: copy.deleteTitle,
    prefix: copy.deletePrefix,
    suffix: ASSET_PARSE_DELETE_MESSAGE_SUFFIX,
  }
}

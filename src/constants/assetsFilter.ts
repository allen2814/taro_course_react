export type AssetStatusFilter = 'all' | 'preparing' | 'in_progress' | 'completed'
export type AssetModeFilter = 'all' | 'step' | 'one_click'

export type AssetFilterOption<T extends string> = {
  key: T
  label: string
  icon: string
}

export const ASSET_STATUS_FILTER_OPTIONS: AssetFilterOption<AssetStatusFilter>[] = [
  {
    key: 'all',
    label: '全部',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/379547d85fcaf36f76649c5665df1676/f2fe9a169df9c9399b8d34e59637d077.png',
  },
  {
    key: 'preparing',
    label: '准备中',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/8979b8f7af893960465d0883eb507e07/9e6dedbafe175dfb1896596696a926de.png',
  },
  {
    key: 'in_progress',
    label: '制作中',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/dd9be17b6db21541da3ad4e0d0bfeb47/142fc0f4a638c614c1eb652a1aa14e55.png',
  },
  {
    key: 'completed',
    label: '已完成',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/cfd9fd7c27e212a5059ba97182e1092a/2944a2135f1bff963f7da674c68342f9.png',
  },
]

export const ASSET_MODE_FILTER_OPTIONS: AssetFilterOption<AssetModeFilter>[] = [
  {
    key: 'all',
    label: '全部',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/379547d85fcaf36f76649c5665df1676/f2fe9a169df9c9399b8d34e59637d077.png',
  },
  {
    key: 'step',
    label: '分步创作',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/8e618d3c5228bb792ae90ac54cc36c41/f35e8c4d6830f4c3bca4fd7a9a2fcfef.png',
  },
  {
    key: 'one_click',
    label: '一键成片',
    icon: 'https://oss-api-audio.zuidie.net/h5/drama/a5fa26b0b3b84005c3ef755f2844f6a1/863255168a49ee6cc7818ee34a3e3119.png',
  },
]

export const DEFAULT_ASSET_STATUS_FILTER: AssetStatusFilter = 'all'
export const DEFAULT_ASSET_MODE_FILTER: AssetModeFilter = 'all'

export const ASSETS_FILTER_POPUP = {
  width: 375,
  height: 552,
  borderRadiusTop: 16,
  background: '#242424',
  paddingX: 16,
  paddingTop: 20,
  titleToSectionGap: 20,
  sectionToOptionsGap: 12,
  sectionGap: 20,
  optionGap: 20,
  optionHeight: 52,
  optionRadius: 12,
  optionIconSize: 15,
  optionIconGap: 8,
  selectedBackground: '#6366F1',
  unselectedBackground: '#393939',
  footerBottom: 50,
  footerButtonHeight: 52,
  footerButtonRadius: 26,
  footerButtonGap: 12,
  resetBackground: '#393939',
  confirmBackground: '#6366F1',
  closeIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/5bece0b5ddfb47ad57b177b91d8c94dc/a5a340ab3264f4e6b84d7f65d8392121.png',
  closeIconSize: 18,
} as const

export function getAssetStatusFilterLabel(status: AssetStatusFilter) {
  if (status === 'all') {
    return '全部状态'
  }
  return ASSET_STATUS_FILTER_OPTIONS.find((item) => item.key === status)?.label ?? '全部状态'
}

export type AssetSortOrder = 'desc' | 'asc'

export type AssetListItem = {
  id: string
  title: string
  meta: string
  updatedLabel: string
  /** 用于正序 / 倒序排序 */
  updatedAt: number
  cover: string
}

export const ASSETS_PAGE = {
  regionTop: 62,
  titleToFilterGap: 20,
  filterToListGap: 20,
  listGap: 16,
  filterIconSize: 14,
  searchIconSize: 19,
  listWidth: 343,
  listHeight: 132,
  listRadius: 12,
  listBackground: '#272A31',
  listPadding: 16,
  coverSize: 100,
  coverToContentGap: 12,
  fabSize: 51,
  fabBottom: 133,
  fabRight: 13,
  listBottomInset: 180,
  fadeHeight: 40,
  fadeColor: '#242424',
  defaultCover:
    'https://oss-api-audio.zuidie.net/h5/drama/b67965d361dcfff8a0952e3b05114a52/9e4a73ef237ff7451e2a72c5f4a0e0cc.png',
  icons: {
    statusArrow:
      'https://oss-api-audio.zuidie.net/h5/drama/94eb0a9f0b0d735416aa588cc6944ae9/eb01fa13ca2689b28867bacdcf753fe7.png',
    sort:
      'https://oss-api-audio.zuidie.net/h5/drama/7262ed6a16def4c5fa8a80eee5b1dd3d/db7c6eecc0762cd33bdf2d857512860e.png',
    search:
      'https://oss-api-audio.zuidie.net/h5/drama/1669ddc6a225e357f88df8b79909ae25/a82c02cad84b0c9e422ddc5a451688e3.png',
    addFab:
      'https://oss-api-audio.zuidie.net/h5/drama/f04bb2cd34e99b96bc581103ad6934c1/73a0c3825f4e36c38bafa9e60f1dff30.png',
  },
} as const

export const MOCK_ASSET_ITEMS: AssetListItem[] = [
  {
    id: '1',
    title: '未命名短片',
    meta: '2D动漫 · 9:16 · 准备中',
    updatedLabel: '更新于昨天',
    updatedAt: 1,
    cover: ASSETS_PAGE.defaultCover,
  },
  {
    id: '2',
    title: '未命名短片',
    meta: '2D动漫 · 9:16 · 准备中',
    updatedLabel: '更新于昨天',
    updatedAt: 2,
    cover: ASSETS_PAGE.defaultCover,
  },
  {
    id: '3',
    title: '未命名短片',
    meta: '2D动漫 · 9:16 · 准备中',
    updatedLabel: '更新于昨天',
    updatedAt: 3,
    cover: ASSETS_PAGE.defaultCover,
  },
]

export function sortAssetItems(items: AssetListItem[], order: AssetSortOrder) {
  const sorted = [...items].sort((a, b) =>
    order === 'desc' ? b.updatedAt - a.updatedAt : a.updatedAt - b.updatedAt,
  )
  return sorted
}

export function getSortLabel(order: AssetSortOrder) {
  return order === 'desc' ? '倒序' : '正序'
}

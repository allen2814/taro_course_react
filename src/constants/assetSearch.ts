import { CREATE_STORY_PAGE } from '@/constants/createStory'

export const ASSET_SEARCH_PAGE = {
  path: '/subPackages/search/index',
  title: '搜索',
  background: CREATE_STORY_PAGE.background,
  paddingX: 16,
  headerToContentGap: 20,
  inputWidth: 268,
  inputHeight: 36,
  inputBackground: '#393939',
  inputPaddingLeft: 16,
  inputPaddingY: 8,
  inputToButtonGap: 12,
  searchIconSize: 17,
  searchIconGap: 8,
  searchButtonWidth: 63,
  searchButtonPaddingY: 8,
  searchButtonPaddingX: 18,
  searchButtonRadius: 29,
  searchButtonBackground: '#6366F1',
  clearIconSize: 16,
  clearIconRight: 16,
  historyToInputGap: 20,
  historyToTagsGap: 12,
  historyTagGap: 10,
  placeholder: '搜索影片',
  icons: {
    search:
      'https://oss-api-audio.zuidie.net/h5/drama/1669ddc6a225e357f88df8b79909ae25/a82c02cad84b0c9e422ddc5a451688e3.png',
    deleteHistory:
      'https://oss-api-audio.zuidie.net/h5/drama/b44847d43adece27f7ab31176175e202/dd8b6d2c91384e732e24e5475530323a.png',
    clearInput:
      'https://oss-api-audio.zuidie.net/h5/drama/d5aeb0b1d5a9f8c33fb23caa14031491/3b82fef9a7c6623a92fa1ca391288535.png',
  },
} as const

export const ASSET_SEARCH_HISTORY_KEY = 'asset_search_history'

export const MAX_ASSET_SEARCH_HISTORY = 20

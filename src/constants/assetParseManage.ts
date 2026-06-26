import { CREATE_STORY_PAGE } from '@/constants/createStory'

export type AssetParseItemType = 'character' | 'scene'

export const ASSET_PARSE_MANAGE_SHEET = {
  width: 375,
  paddingTop: 20,
  paddingX: 16,
  paddingBottom: 56,
  borderRadiusTop: 32,
  background: CREATE_STORY_PAGE.background,
  titleToNameGap: 2,
  nameToActionsGap: 16,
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
  icons: {
    edit:
      'http://oss-api-audio.zuidie.net/h5/drama/76eafd6c38ed5ce04db46ed17c8fc9ff/8c4f692abbedd982b87fb9658428bfd0.png',
    delete:
      'http://oss-api-audio.zuidie.net/h5/drama/7d979af2f91334d17b02f7b776814b0c/460dc26d5ea6376e791a933189fe0d5d.png',
  },
} as const

export const ASSET_PARSE_DELETE_CONFIRM = {
  width: 280,
  radius: 16,
  background: '#242424',
  paddingTop: 22,
  paddingX: 16,
  paddingBottom: 21,
  titleToMessageGap: 12,
  messageNameColor: '#6366F1',
  buttonGap: 12,
  buttonRadius: 24,
  cancelBackground: '#393939',
  confirmBackground: '#6366F1',
  confirmWidth: 118,
  buttonPaddingY: 11,
} as const

export function getAssetParseDeleteTitle(type: AssetParseItemType) {
  return type === 'character' ? '删除角色资产' : '删除场景资产'
}

export function getAssetParseDeletePrefix(type: AssetParseItemType) {
  return type === 'character' ? '删除角色' : '删除场景'
}

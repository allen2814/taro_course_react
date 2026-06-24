export const ASSET_DETAIL_PAGE = {
  path: '/subPackages/assetDetail/index',
  titleGap: 6,
  actionBottom: 70,
  actionRight: 16,
  actionButtonSize: 45,
  actionButtonGap: 12,
  backgroundImage:
    'http://oss-api-audio.zuidie.net/h5/drama/3d59a55ce5e08ddc866429bf7d7757e5/3f940665c4ba4fbbcc41214de04333d5.png',
  deleteConfirm: {
    width: 280,
    height: 174,
    radius: 16,
    background: '#242424',
    paddingTop: 22,
    titleToMessageGap: 12,
    paddingBottom: 21,
    buttonGap: 12,
    buttonRadius: 24,
    cancelBackground: '#393939',
    confirmBackground: '#6366F1',
    confirmWidth: 118,
    buttonPaddingY: 11,
    buttonPaddingX: 44,
  },
  icons: {
    edit:
      'http://oss-api-audio.zuidie.net/h5/drama/76eafd6c38ed5ce04db46ed17c8fc9ff/8c4f692abbedd982b87fb9658428bfd0.png',
    delete:
      'http://oss-api-audio.zuidie.net/h5/drama/7d979af2f91334d17b02f7b776814b0c/460dc26d5ea6376e791a933189fe0d5d.png',
  },
} as const

export function getAssetDetailPath(id: string) {
  return `${ASSET_DETAIL_PAGE.path}?id=${encodeURIComponent(id)}`
}

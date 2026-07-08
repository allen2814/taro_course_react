export const ASSET_DETAIL_PAGE = {
  path: '/subPackages/assetDetail/index',
  titleGap: 6,
  actionBottom: 70,
  actionRight: 16,
  actionButtonSize: 45,
  actionButtonGap: 12,
  completedVideo: {
    videoToActionsGap: 16,
    actionRight: 16,
    actionGap: 20,
    editIconSize: 40,
    moreIconSize: 40,
    actionsBottom: 34,
    overlayLeft: 16,
    titleBottom: 16,
    titleToTagsGap: 10,
    tagsToProgressGap: 10,
    tagsPaddingY: 2,
    tagsPaddingX: 10,
    tagsGap: 8,
    tagsRadius: 39,
    tagsBackground: '#2B2B2B',
    progressTrackWidth: 343,
    videoId: 'asset-detail-completed-video',
    cleanScreen: {
      centerPlaySize: 56,
      centerPlayVisibleMs: 2000,
      centerPlayIcon:
        'https://oss-api-audio.zuidie.net/h5/drama/0412704591f72c188d1213f968fbd98a/63ac68d953df7a6fede7a4ebc7c7414d.png',
      videoToControlsGap: 16,
      controlLeft: 16,
      controlRight: 16,
      controlsBottom: 34,
      controlIconSize: 40,
      closeIcon:
        'https://oss-api-audio.zuidie.net/h5/drama/3443746312bff68fc98caf4e98b7644a/dd232e0cd7ed51f0cc08f2283ee787b7.png',
      pauseIcon:
        'https://oss-api-audio.zuidie.net/h5/drama/f61b22876c6265799ee3fda92126cafc/4118d050641eabcb6e05d46f47d17482.png',
    },
  },
  moreActionSheet: {
    width: 375,
    paddingTop: 25,
    paddingX: 16,
    paddingBottom: 56,
    gap: 16,
    borderRadiusTop: 32,
    background: '#242424',
    actionGap: 12,
    actionToCancelGap: 12,
    actionPaddingY: 12,
    actionPaddingX: 16,
    actionInnerGap: 14,
    actionRadius: 16,
    actionBackground: '#1C1C1E',
    actionIconSize: 35,
    cancelWidth: 343,
    cancelPaddingY: 14,
    cancelPaddingX: 43,
    cancelRadius: 26,
    cancelBackground: '#393939',
    options: [
      {
        key: 'cleanScreen' as const,
        label: '清屏播放',
        icon:
          'https://oss-api-audio.zuidie.net/h5/drama/e0396ddaa5e1ad607a384b9d89f41453/78ef0b1a53bf227a3f8ad4d83611d3af.png',
      },
      {
        key: 'download' as const,
        label: '下载视频',
        icon:
          'https://oss-api-audio.zuidie.net/h5/drama/57c5462015f625855b44e36284ec2a21/8e3f9d263521ad7532fa2a16952ecf8f.png',
      },
      {
        key: 'delete' as const,
        label: '删除',
        icon:
          'https://oss-api-audio.zuidie.net/h5/drama/7d979af2f91334d17b02f7b776814b0c/460dc26d5ea6376e791a933189fe0d5d.png',
      },
    ],
    cancelLabel: '取消',
  },
  backgroundImage:
    'https://oss-api-audio.zuidie.net/h5/drama/3d59a55ce5e08ddc866429bf7d7757e5/3f940665c4ba4fbbcc41214de04333d5.png',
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
      'https://oss-api-audio.zuidie.net/h5/drama/76eafd6c38ed5ce04db46ed17c8fc9ff/8c4f692abbedd982b87fb9658428bfd0.png',
    delete:
      'https://oss-api-audio.zuidie.net/h5/drama/7d979af2f91334d17b02f7b776814b0c/460dc26d5ea6376e791a933189fe0d5d.png',
    completedEdit:
      'https://oss-api-audio.zuidie.net/h5/drama/76eafd6c38ed5ce04db46ed17c8fc9ff/8c4f692abbedd982b87fb9658428bfd0.png',
    completedMore:
      'https://oss-api-audio.zuidie.net/h5/drama/c4458b655d4e37d5f87c066ab14bc994/0d2471e1e061a7fac558e0b400763fb0.png',
  },
} as const

export function getAssetDetailPath(id: string) {
  return `${ASSET_DETAIL_PAGE.path}?id=${encodeURIComponent(id)}`
}

export type AssetDetailMoreActionKey = (typeof ASSET_DETAIL_PAGE.moreActionSheet.options)[number]['key']

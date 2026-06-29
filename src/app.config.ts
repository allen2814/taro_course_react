export default defineAppConfig({
  pages: ['pages/index/index', 'pages/resources/index', 'pages/mine/index'],
  subPackages: [
    {
      root: 'subPackages',
      pages: [
        'create/index',
        'create/customStyle/index',
        'create/assetEdit/index',
        'create/assetAiGenerate/index',
        'create/storyboardEditor/index',
        'search/index',
        'webview/index',
        'profile/index',
        'history/index',
        'download/index',
        'pointsRecharge/index',
        'membership/index',
        'assetDetail/index',
      ],
    },
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTitleText: 'Taro App',
    navigationBarTextStyle: 'black',
    navigationStyle: 'custom',
  },
})

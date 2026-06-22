export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/resources/index',
    'pages/mine/index',
    'pages/webview/index',
    'pages/search/index',
  ],
  subPackages: [
    {
      root: 'subPackages',
      pages: ['create/index', 'create/customStyle/index'],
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

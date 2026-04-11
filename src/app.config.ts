export default defineAppConfig({
  pages: ['pages/index/index'],
  /** 微信 `app.json` 字段为全小写 `subpackages`，与 Taro 类型中 `subPackages` 等价 */
  subpackages: [
    {
      root: 'packageCourse',
      pages: ['pages/detail/index', 'pages/planCourseDetail/index', 'pages/lessonPlay/index'],
    },
    {
      root: 'packageWechatLogin',
      pages: ['pages/wechatLogin/index', 'pages/agreementWebview/index'],
    },
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTitleText: '课程中心',
    navigationBarTextStyle: 'black',
  },
})

export default definePageConfig({
  navigationBarTitleText: '选课大厅',
  /** 与浅色导航栏搭配，使微信下拉刷新三点/小圆点可见（全局 `backgroundTextStyle` 为 light 时几乎看不见） */
  backgroundTextStyle: 'dark',
  enablePullDownRefresh: true,
})

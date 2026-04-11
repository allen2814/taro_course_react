/**
 * 与 `config/index.ts` 的 copy：`src/assets/index/` → `assets/index/` 一致。
 * `<Image>` 本地相对路径相对**当前页面目录**，须用 `/` 从**小程序根**起算。
 */
export const INDEX_PAGE_IMAGES = {
  bg: '/assets/index/index-bg.png',
  writingCover: '/assets/index/image.png',
  /** 正式课列表「录播」前小图标，见 `src/assets/index/playIcon@2x.png` */
  playIcon: '/assets/index/playIcon@2x.png',
  /** 微信登录页顶图，见 `src/assets/index/login/image.png` */
  loginBanner: '/assets/index/login/image.png',
  /** 学习计划（`src/assets/index/plan/`） */
  today: '/assets/index/plan/today@2x.png',
  planDown: '/assets/index/plan/down@2x.png',
  planTodayCourse: '/assets/index/plan/todayCourse@2x.png',
  planWeek: '/assets/index/plan/week@2x.png',
  planClock: '/assets/index/plan/clock@2x.png',
} as const

/** 支付方式弹窗（与 copy 目录一致） */
export const PAY_MODAL_IMAGES = {
  alipay: '/assets/index/alipay@2x.png',
  wechat: '/assets/index/wechat@2x.png',
  selected: '/assets/index/selected.png',
  unselect: '/assets/index/unselect@2x.png',
} as const

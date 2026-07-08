export const MINE_PROFILE = {
  /** 内容区顶边距屏幕顶部 */
  regionTop: 104,
  /** 未登录默认头像 */
  defaultAvatar:
    'https://oss-api-audio.zuidie.net/h5/acitve_26/xs/875a6592d07fc00d48ea33b264b39e80/4d0b5db2d100ae95d42685fe963fcba8.png',
  avatar:
    'https://oss-api-audio.zuidie.net/h5/acitve_26/xs/875a6592d07fc00d48ea33b264b39e80/4d0b5db2d100ae95d42685fe963fcba8.png',
  copyIdIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/90bd7fc3762f8caf411540d6c1ed3ee2/dca456378f46958741d09529353b47ac.png',
  settingsIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/879e69c29ad0fa1f9f7dc74d35e01875/b97745f8f28cd51e50dccd9503fbf789.png',
  nickname: '创作者2177',
  userId: '00002177',
} as const

export const MINE_INFO_CARDS = {
  cardWidth: 165,
  cardHeight: 109,
  /** 信息区底部到卡片区域 */
  sectionGap: 20,
  membership: {
    background:
      'https://oss-api-audio.zuidie.net/h5/drama/b00ebef2d6c935266450d92ee78349a1/c47ca914c94e06cd218f69b6cf07a2e2.png',
    title: '成为会员',
    subtitle: '大额积分 & 专属权益',
    actionIcon:
      'https://oss-api-audio.zuidie.net/h5/drama/8c1029f849cd89024877cf7fd8b82e29/684e15236a08f90f09aa9f8b6358a9e1.png',
  },
  points: {
    background:
      'https://oss-api-audio.zuidie.net/h5/drama/2707e158bdcf66d42e23f8ebb478f23b/7b5fac671dee960d8b490684a0c3304a.png',
    title: '剩余: 100',
    subtitle: '积分余额',
    actionIcon:
      'https://oss-api-audio.zuidie.net/h5/drama/533186526591f397a6c28270113f1b8f/d04bbb2899235d00394fa261a4e72e87.png',
  },
  actionWidth: 57,
  actionHeight: 25,
  /** 副文案到按钮 */
  actionGap: 15,
  /** 卡片区域底部到列表 */
  menuGap: 20,
} as const

export type MineMenuItem = {
  id: string
  label: string
  icon: string
}

export const MINE_MENU_LIST = {
  width: 343,
  height: 172,
  borderRadius: 12,
  background: '#272A31',
  paddingY: 20,
  paddingX: 16,
  dividerWidth: 311,
  dividerColor: '#4e4e4e4d',
  itemDividerGap: 18,
  iconSize: 20,
  iconTextGap: 11,
  chevronIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/1cecfb7e2d749529ac4dede08830aa9e/aa3a8d3d5a3b3ce1eac5ff11db883386.png',
  chevronSize: 13,
  items: [
    {
      id: 'history',
      label: '历史生成记录',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/16640d532ccabdda02948876a4e9216b/aa0afbb3957e33eea69b9415f049ec33.png',
    },
    {
      id: 'download',
      label: '下载记录',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/0838ac60ed005966aceffeb63d3a6b34/0f74600604812bcad58da1ca4d97115c.png',
    },
    {
      id: 'service',
      label: '联系客服',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/09b3601057f32ece7414c68c65c4cee0/9e63a769cc094723550f744ecaf8c9a0.png',
    },
  ] satisfies MineMenuItem[],
} as const

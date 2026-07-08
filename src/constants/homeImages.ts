/** 首页全屏背景 */
export const HOME_BG =
  'https://oss-api-audio.zuidie.net/h5/drama/7683829e648fdee6c1dcc35f486d566b/423453986f613c3ad491822b75b9e595.png'

export const TABBAR_ICONS = {
  home: {
    selected:
      'https://oss-api-audio.zuidie.net/h5/drama/1233e6e13302f00dc1405bf87ce0f48e/a8f589bec3d62880d00607026e123788.png',
    default:
      'https://oss-api-audio.zuidie.net/h5/drama/872840e0dfd1b7d9c12d197d19fc7148/0bde8de533f0409483895ae381f1a86c.png',
  },
  resources: {
    selected:
      'https://oss-api-audio.zuidie.net/h5/drama/065c940de22acd4bae6b35ad098d25a3/e0e8ae4b9e4f39a6c4116a0ca194b2c4.png',
    default:
      'https://oss-api-audio.zuidie.net/h5/drama/bd218b12f9a3048e58476d7bdf030952/f4208338ebca49864e857a7a1a44cd3a.png',
  },
  mine: {
    selected:
      'https://oss-api-audio.zuidie.net/h5/drama/4f937498ff93bf241bdb4d25b9bb8f89/c83b5d3032ff44f69d853ec618805fb8.png',
    default:
      'https://oss-api-audio.zuidie.net/h5/drama/88af55197d81fcc6a7a50ad2ea085732/f823c2378e024ad88aaade4096b71b6a.png',
  },
} as const

export type TabKey = keyof typeof TABBAR_ICONS

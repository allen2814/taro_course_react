export type VideoAspectRatio = 'portrait' | 'landscape'

export type ArtStyleOption = {
  id: string
  label: string
  cover: string
  isRealistic?: boolean
}

export const ART_STYLE_OPTIONS: ArtStyleOption[] = [
  {
    id: '2d-style',
    label: '2D风格',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/e17970374f3740db5dc2a2815ffa93ee/bd6d2fbf4472116ee20f00dce3c3fe97.png',
  },
  {
    id: '3d-anime',
    label: '3D动漫',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/a567b61af692edc3260d49141f6eba60/76d60c0c49328de75606bdb8c49f4613.png',
  },
  {
    id: 'realistic',
    label: '真人写实',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/f7cfbc71b7cfb2e425bce97f1815be85/3d77a9caceff065807729e5b092c25e9.png',
    isRealistic: true,
  },
  {
    id: 'cyber-flat',
    label: '赛博平涂',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/b1df65b6badf9dea517408a43da657f8/410bea16b6c73fec08f46ec1d545ac40.png',
  },
  {
    id: 'gu-feng-xian-xia',
    label: '古风仙侠',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/603caca986ae5e64266b5eba2d6e8f28/ad441ad8a8504d5eef80d15616080351.png',
  },
  {
    id: 'korean-comic',
    label: '韩系漫画',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/4eb40543e40cd0cf73feb75399c8a350/4e9807a1764a3398a719b7769b797219.png',
  },
  {
    id: 'gothic-dark',
    label: '哥特暗黑',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/7ad1fe2cb82ad358f0bcf50e84d4b604/18bfb77fd245c1afb5100230bf191694.png',
  },
  {
    id: 'ink-wash',
    label: '水墨国风',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/88ba5fafe029e153b1271a21a7cdffab/d3641a3880ba00535518cda12767176d.png',
  },
  {
    id: 'ghibli',
    label: '吉卜力',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/bfe03fb307b8de6570a0a2cd8eed3882/3bb58f7f2782ed4712c6b288edfd0409.png',
  },
  {
    id: 'chibi-comic',
    label: 'Q版漫画',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/5d38af3b7a133e70f4233e95aaea654e/5c631b273e3969c8e2a13cb1aa8d7886.png',
  },
  {
    id: 'chibi-3d',
    label: 'Q版3D',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/3b24ddc3ec383d56a70046e8e90608fc/67f4605fbd2cfb056deb6d99ac12e277.png',
  },
  {
    id: 'cel-shading',
    label: '赛璐璐',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/56ccabd6ee91bcee34f7590f56048092/e0986120b686957971d8ec751e7e5190.png',
  },
  {
    id: 'shinkai',
    label: '新海诚',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/7377337b2680d5f43d6345584247c8a6/f88a84a042db32f611a1cae33ec5539e.png',
  },
  {
    id: 'cg-render',
    label: 'CG渲染',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/b4facb4f9ded77063d0f3a23c5792f32/be7f43d97dc65ef13797ba2be68d0587.png',
  },
  {
    id: 'retro-american-comic',
    label: '复古美漫',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/0ceac8aca2bf9544bb517aee0e53463d/5bd6d1011ac892dd4772538d86133c82.png',
  },
  {
    id: 'oil-painting',
    label: '油画厚涂',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/18441e32923fda22e3305160793aaa6b/c38aff989c7619ade065933df1e12a95.png',
  },
  {
    id: 'pixar',
    label: '皮克斯动画',
    cover:
      'https://oss-api-audio.zuidie.net/h5/drama/14e383e3b4fc61416822478313fae2c8/0d1511aff42f64ac7a75909c6a9c5a68.png',
  },
]

export const DEFAULT_ART_STYLE = ART_STYLE_OPTIONS[0]

export const CREATE_STORY_PAGE = {
  background: '#242424',
  headerToTabsGap: 16,
  tabGap: 14,
  selectedIndicatorGap: 9,
  dividerToContentGap: 20,
  sectionGap: 20,
  tipGap: 20,
  contentWidth: 343,
  fieldHeight: 52,
  fieldRadius: 12,
  fieldBackground: '#393939',
  artStyleCoverSize: 64,
  arrowIconSize: 20,
  footerButtonHeight: 52,
  footerButtonBottom: 46,
  footerButtonRadius: 26,
  filmName: {
    maxLength: 20,
    fieldPlaceholder: '请输入短片名称~',
    editPlaceholder: '未命名短片',
    invalidCharsHint: '输入内容不可包含 \\ / : * ? " < > | 等无效字符',
  },
  editFilmNamePopup: {
    width: 343,
    paddingTop: 25,
    paddingX: 16,
    borderRadius: 16,
    background: '#242424',
    titleToInputGap: 16,
    inputToHintGap: 10,
    hintToActionsGap: 20,
    inputBackground: '#1C1C1E',
    inputRadius: 12,
    hintWidth: 260,
    buttonHeight: 46,
    buttonRadius: 24,
    cancelBackground: '#393939',
    confirmBackground: '#6366F1',
  },
  lockIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/fa6d5c3206317b0401572cb75c524af2/10de75c6961d7b102cdb4cfeb6a66f1e.png',
  lockIconSize: 14,
  dividerColor: '#4E4E4E',
  defaultArtStyle: {
    label: DEFAULT_ART_STYLE.label,
    cover: DEFAULT_ART_STYLE.cover,
  },
  artStylePopup: {
    width: 375,
    height: 666,
    borderRadiusTop: 16,
    background: '#242424',
    paddingTop: 20,
    paddingX: 16,
    paddingBottom: 20,
    titleToNoticeGap: 16,
    noticeHeight: 108,
    noticeRadius: 12,
    noticePaddingY: 16,
    noticePaddingX: 9,
    noticeToListGap: 20,
    listColumns: 3,
    itemSize: 108,
    itemRadius: 6,
    itemGap: 10,
    itemBorderDefault: '#3C3E43',
    itemBorderSelected: '#6366F1',
    itemSelectedShadow: '0 0 12px 0 rgba(139, 92, 246, 0.25)',
    customItemBackground: '#2B2B2B',
    customIconTop: 33.75,
    customIconToLabelGap: 5.75,
    addIcon:
      'https://oss-api-audio.zuidie.net/h5/drama/0b358693cb9088397722d78739e58ad4/24e6351108f5a82edb7536c33419023f.png',
    addIconSize: 40.5,
    coverOffsetSelected: -21.64,
    coverOffsetDefault: -27.29,
  },
  basicTip: {
    prefix: '提示：',
    prefixColor: '#d0d0d0',
    content:
      '在此设置的美术风格将作为本短片的默认设置，本短片分镜视频将自动应用，支持针对单个分镜再单独修改。',
    contentColor: '#8d8c91',
  },
  videoRatio: {
    containerHeight: 124,
    cardWidth: 153,
    cardHeight: 100,
    iconSize: 32,
    options: [
      {
        key: 'portrait' as const,
        label: '竖屏(9:16)',
        iconSelected:
          'https://oss-api-audio.zuidie.net/h5/drama/96d886331a4471878485676d5603c317/c6cb10013a38d2dc39b3b783733d2d71.png',
        iconDefault:
          'https://oss-api-audio.zuidie.net/h5/drama/1b699e67acbfdb68a8454e9e9e8ffe22/a5c246ace37b16ab7682d37e875e9240.png',
      },
      {
        key: 'landscape' as const,
        label: '横屏(16:9)',
        iconSelected:
          'https://oss-api-audio.zuidie.net/h5/drama/76ce5281314154a2cac594f7aabcc374/65bf3db11e82db4283570cbc3c4cb38b.png',
        iconDefault:
          'https://oss-api-audio.zuidie.net/h5/drama/141a29a97198c5dc75746e07dec132cc/7bf0af883b1a2fe91815e1d6c61f9b83.png',
      },
    ],
  },
  icons: {
    chevronRight:
      'https://oss-api-audio.zuidie.net/h5/drama/1cecfb7e2d749529ac4dede08830aa9e/aa3a8d3d5a3b3ce1eac5ff11db883386.png',
  },
  steps: [
    { key: 'basic', label: '基础配置' },
    { key: 'script', label: '剧本输入' },
    { key: 'assets', label: '资产解析' },
    { key: 'storyboard', label: '分镜生成' },
    { key: 'preview', label: '成片预览' },
  ],
} as const

export type CreateStoryStepKey = (typeof CREATE_STORY_PAGE.steps)[number]['key']

export function isCreateStepUnlocked(stepIndex: number, maxCompletedStep: number) {
  return stepIndex <= maxCompletedStep + 1
}

export function getCreateStoryNextButtonLabel(activeStep: number) {
  const nextStep = CREATE_STORY_PAGE.steps[activeStep + 1]
  if (!nextStep) {
    return '完成'
  }
  return `下一步：${nextStep.label}`
}

const FILM_NAME_INVALID_PATTERN = /[\\/:*?"<>|]/

export function isFilmNameInvalid(value: string) {
  return FILM_NAME_INVALID_PATTERN.test(value)
}

export function getArtStyleGridItemSize(
  contentWidth: number = CREATE_STORY_PAGE.contentWidth,
  columns: number = CREATE_STORY_PAGE.artStylePopup.listColumns,
  gap: number = CREATE_STORY_PAGE.artStylePopup.itemGap,
) {
  return Math.floor((contentWidth - gap * (columns - 1)) / columns)
}

export function getArtStyleById(id: string): ArtStyleOption {
  return ART_STYLE_OPTIONS.find((item) => item.id === id) ?? DEFAULT_ART_STYLE
}

import { CREATE_STORY_PAGE } from '@/constants/createStory'

export type CreateModeOption = {
  key: 'one_click' | 'step'
  title: string
  description: string
  icon: string
}

export const CREATE_MODE_POPUP = {
  width: 375,
  borderRadiusTop: 32,
  background: '#242424',
  paddingTop: 20,
  paddingX: 16,
  paddingBottom: 20,
  sectionGap: 16,
  optionGap: 16,
  optionPadding: 16,
  optionRadius: 16,
  optionBackground: '#1C1C1E',
  optionIconSize: 42,
  optionIconGap: 14,
  titleToDescriptionGap: 3,
  createPath: '/subPackages/create/index',
  options: [
    {
      key: 'one_click' as const,
      title: '一键成片',
      description: '输入脚本，一键成片',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/38d25f1e3e08e7db1d6a27959489c817/b3dd7806400342a7fd8408ac4f8df7c4.png',
    },
    {
      key: 'step' as const,
      title: '分步创作',
      description: '分步精修，深度掌控',
      icon: 'https://oss-api-audio.zuidie.net/h5/drama/99c302af83c86f71c96bc1da4e369bcd/e76356523b101748ba4b09818c7b7c83.png',
    },
  ] satisfies CreateModeOption[],
} as const

import { CREATE_STORY_PAGE } from '@/constants/createStory'

export const USER_PROFILE_PAGE = {
  path: '/subPackages/profile/index',
  title: '个人资料',
  background: CREATE_STORY_PAGE.background,
  paddingX: 16,
  headerToAvatarGap: 34,
  avatarSize: 90,
  avatarToFormGap: 30,
  fieldGap: 20,
  contentWidth: 343,
  fieldHeight: 52,
  fieldRadius: 12,
  fieldBackground: '#393939',
  fieldPaddingX: 16,
  cameraBadgeSize: 27,
  footerBottom: 50,
  saveButtonHeight: 52,
  saveButtonRadius: 26,
  saveBackground: '#6366F1',
  defaultNickname: '创作者2177',
  defaultPhone: '178****2280',
  cameraBadgeIcon:
    'https://oss-api-audio.zuidie.net/h5/drama/83e4daab3f8efa8e44d7d9f4b52c93df/fa3f95ee1e54ec6966dbc209531fbb31.png',
} as const

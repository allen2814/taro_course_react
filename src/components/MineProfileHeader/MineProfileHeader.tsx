import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'

import { MINE_PROFILE } from '@/constants/mineProfile'
import { USER_PROFILE_PAGE } from '@/constants/userProfile'

type MineProfileHeaderProps = {
  isLoggedIn: boolean
  onLoginClick?: () => void
}

export function MineProfileHeader({ isLoggedIn, onLoginClick }: MineProfileHeaderProps) {
  const handleCopyId = () => {
    void Taro.setClipboardData({
      data: MINE_PROFILE.userId,
      success: () => {
        void Taro.showToast({ title: 'ID 已复制', icon: 'success' })
      },
    })
  }

  const handleSettingsClick = () => {
    void Taro.navigateTo({ url: USER_PROFILE_PAGE.path })
  }

  if (!isLoggedIn) {
    return (
      <View
        className='box-border flex w-full flex-row items-center'
        onClick={() => onLoginClick?.()}
      >
        <Image
          className='block h-[70px] w-[70px] shrink-0 rounded-full'
          src={MINE_PROFILE.defaultAvatar}
          mode='aspectFill'
        />
        <Text className='ml-[20px] text-[19px] font-medium leading-normal text-[#f7f7f7]'>
          点击登录
        </Text>
      </View>
    )
  }

  return (
    <View className='box-border flex w-full flex-row items-center justify-between'>
      <View className='box-border flex min-w-0 flex-1 flex-row items-center'>
        <Image
          className='block h-[70px] w-[70px] shrink-0 rounded-full'
          src={MINE_PROFILE.avatar}
          mode='aspectFill'
        />
        <View className='ml-[20px] box-border min-w-0 flex-1'>
          <Text className='block text-[19px] font-medium leading-normal text-[#f7f7f7]'>
            {MINE_PROFILE.nickname}
          </Text>
          <View className='mt-[6px] box-border flex flex-row items-center'>
            <Text className='text-[13px] font-normal leading-normal text-[#d0d0d0]'>
              ID: {MINE_PROFILE.userId}
            </Text>
            <View className='ml-[8px] box-border flex h-[14px] w-[14px] shrink-0' onClick={handleCopyId}>
              <Image
                className='block h-[14px] w-[14px]'
                src={MINE_PROFILE.copyIdIcon}
                mode='aspectFit'
              />
            </View>
          </View>
        </View>
      </View>
      <View className='ml-[12px] box-border shrink-0' onClick={handleSettingsClick}>
        <Image
          className='block h-[35px] w-[35px]'
          src={MINE_PROFILE.settingsIcon}
          mode='aspectFit'
        />
      </View>
    </View>
  )
}

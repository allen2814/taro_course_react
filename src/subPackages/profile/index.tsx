import { Image, Input, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'

import { SecondaryPageLayout } from '@/components/SecondaryPageLayout/SecondaryPageLayout'
import { MINE_PROFILE } from '@/constants/mineProfile'
import { USER_PROFILE_PAGE } from '@/constants/userProfile'

export default function UserProfilePage() {
  const [avatar, setAvatar] = useState(MINE_PROFILE.avatar)
  const [nickname, setNickname] = useState(USER_PROFILE_PAGE.defaultNickname)

  const {
    title,
    background,
    paddingX,
    headerToAvatarGap,
    avatarSize,
    avatarToFormGap,
    fieldGap,
    contentWidth,
    fieldHeight,
    fieldRadius,
    fieldBackground,
    fieldPaddingX,
    cameraBadgeSize,
    footerBottom,
    saveButtonHeight,
    saveButtonRadius,
    saveBackground,
    defaultPhone,
    cameraBadgeIcon,
  } = USER_PROFILE_PAGE

  const handleChooseAvatar = () => {
    void Taro.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success: (result) => {
        const nextAvatar = result.tempFilePaths[0]
        if (nextAvatar) {
          setAvatar(nextAvatar)
        }
      },
    })
  }

  const handleAuthorizePhone = () => {
    void Taro.showToast({ title: '授权手机号即将上线', icon: 'none' })
  }

  const handleSave = () => {
    if (!nickname.trim()) {
      void Taro.showToast({ title: '请输入昵称', icon: 'none' })
      return
    }
    void Taro.showToast({ title: '保存成功', icon: 'success' })
    setTimeout(() => {
      void Taro.navigateBack()
    }, 500)
  }

  return (
    <SecondaryPageLayout
      title={title}
      backgroundColor={background}
      headerToContentGap={headerToAvatarGap}
    >
      <View
        className='box-border w-full'
        style={{
          paddingLeft: `${paddingX}px`,
          paddingRight: `${paddingX}px`,
          paddingBottom: `${footerBottom + saveButtonHeight + 16}px`,
        }}
      >
        <View
          className='relative mx-auto box-border'
          style={{ width: `${avatarSize}px`, height: `${avatarSize}px` }}
          onClick={handleChooseAvatar}
        >
          <Image
            className='block rounded-full'
            style={{ width: `${avatarSize}px`, height: `${avatarSize}px` }}
            src={avatar}
            mode='aspectFill'
          />
          <Image
            className='absolute block'
            style={{
              width: `${cameraBadgeSize}px`,
              height: `${cameraBadgeSize}px`,
              right: 0,
              bottom: 0,
            }}
            src={cameraBadgeIcon}
            mode='aspectFit'
          />
        </View>

        <View style={{ marginTop: `${avatarToFormGap}px` }}>
          <View
            className='box-border flex flex-row items-center'
            style={{
              width: `${contentWidth}px`,
              height: `${fieldHeight}px`,
              paddingLeft: `${fieldPaddingX}px`,
              paddingRight: `${fieldPaddingX}px`,
              borderRadius: `${fieldRadius}px`,
              backgroundColor: fieldBackground,
            }}
          >
            <Input
              className='min-w-0 flex-1 text-[15px] font-normal leading-normal text-[#f7f7f7]'
              value={nickname}
              maxlength={20}
              onInput={(event) => setNickname(event.detail.value)}
            />
          </View>
        </View>

        <View style={{ marginTop: `${fieldGap}px` }}>
          <View
            className='box-border flex flex-row items-center justify-between'
            style={{
              width: `${contentWidth}px`,
              height: `${fieldHeight}px`,
              paddingLeft: `${fieldPaddingX}px`,
              paddingRight: `${fieldPaddingX}px`,
              borderRadius: `${fieldRadius}px`,
              backgroundColor: fieldBackground,
            }}
          >
            <Text className='text-[15px] font-normal leading-normal text-[#f7f7f7]'>{defaultPhone}</Text>
            <Text
              className='text-[15px] font-medium leading-normal text-[#6366f1]'
              onClick={handleAuthorizePhone}
            >
              授权手机号
            </Text>
          </View>
        </View>
      </View>

      <View
        className='fixed left-0 z-10 box-border flex w-full justify-center px-[16px]'
        style={{ bottom: `${footerBottom}px` }}
      >
        <View
          className='box-border flex items-center justify-center'
          style={{
            width: `${contentWidth}px`,
            height: `${saveButtonHeight}px`,
            borderRadius: `${saveButtonRadius}px`,
            backgroundColor: saveBackground,
          }}
          onClick={handleSave}
        >
          <Text className='text-[15px] font-bold leading-normal text-[#ffffff]'>保存</Text>
        </View>
      </View>
    </SecondaryPageLayout>
  )
}

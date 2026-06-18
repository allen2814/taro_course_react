import { View } from '@tarojs/components'
import { useState } from 'react'

import { LoginPopup } from '@/components/LoginPopup/LoginPopup'
import { MainLayout } from '@/components/MainLayout/MainLayout'
import { MineInfoCards } from '@/components/MineInfoCards/MineInfoCards'
import { MineMenuList } from '@/components/MineMenuList/MineMenuList'
import { MineProfileHeader } from '@/components/MineProfileHeader/MineProfileHeader'
import { MINE_PROFILE } from '@/constants/mineProfile'
import { useAuthState } from '@/hooks/useAuthState'
import { performLogin } from '@/utils/authStorage'

export default function MinePage() {
  const { loggedIn, refresh } = useAuthState()
  const [loginVisible, setLoginVisible] = useState(false)

  const handleLoginSuccess = () => {
    void performLogin().then(refresh)
  }

  return (
    <View className='relative box-border h-screen w-full'>
      <MainLayout activeTab='mine'>
        <View
          className='absolute left-0 box-border w-full px-[16px]'
          style={{ top: `${MINE_PROFILE.regionTop}px` }}
        >
          <MineProfileHeader
            isLoggedIn={loggedIn}
            onLoginClick={() => setLoginVisible(true)}
          />
          {loggedIn ? (
            <>
              <View className='mt-[20px] box-border w-full'>
                <MineInfoCards />
              </View>
              <View className='mt-[20px] box-border w-full'>
                <MineMenuList />
              </View>
            </>
          ) : null}
        </View>
      </MainLayout>
      <LoginPopup
        visible={loginVisible}
        onClose={() => setLoginVisible(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </View>
  )
}

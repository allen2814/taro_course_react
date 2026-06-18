import { View } from '@tarojs/components'

import { MainLayout } from '@/components/MainLayout/MainLayout'
import { MineInfoCards } from '@/components/MineInfoCards/MineInfoCards'
import { MineMenuList } from '@/components/MineMenuList/MineMenuList'
import { MineProfileHeader } from '@/components/MineProfileHeader/MineProfileHeader'
import { MINE_PROFILE } from '@/constants/mineProfile'

export default function MinePage() {
  return (
    <MainLayout activeTab='mine'>
      <View
        className='absolute left-0 box-border w-full px-[16px]'
        style={{ top: `${MINE_PROFILE.regionTop}px` }}
      >
        <MineProfileHeader />
        <View className='mt-[20px] box-border w-full'>
          <MineInfoCards />
        </View>
        <View className='mt-[20px] box-border w-full'>
          <MineMenuList />
        </View>
      </View>
    </MainLayout>
  )
}

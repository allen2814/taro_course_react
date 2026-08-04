import { Text, View } from '@tarojs/components'

import { MainLayout } from '@/components/MainLayout/MainLayout'

export default function MinePage() {
  return (
    <MainLayout activeTab='mine'>
      <View className='box-border flex h-full w-full items-center justify-center bg-[#f7f7f7]'>
        <Text className='text-[17px] font-medium text-[#2c2c3c]'>我的</Text>
      </View>
    </MainLayout>
  )
}

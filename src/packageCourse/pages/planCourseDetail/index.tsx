import { Image, ScrollView, Text, View } from '@tarojs/components'
import Taro, { usePullDownRefresh } from '@tarojs/taro'

import { OfficialLessonList } from '@/components/OfficialLessonList/OfficialLessonList'
import { INDEX_PAGE_IMAGES } from '@/constants/indexImages'

const INDEX_BG_SRC = INDEX_PAGE_IMAGES.bg
const COVER_SRC = INDEX_PAGE_IMAGES.writingCover

export default function PlanCourseDetailPage() {
  usePullDownRefresh(() => {
    void Taro.stopPullDownRefresh()
  })

  return (
    <View className='relative box-border flex h-screen w-full flex-col overflow-hidden bg-white'>
      <View className='pointer-events-none absolute left-0 top-0 z-0 h-[360px] w-full overflow-hidden'>
        <Image className='block h-full w-full' src={INDEX_BG_SRC} mode='widthFix' />
      </View>

      <ScrollView
        scrollY
        enhanced
        showScrollbar={false}
        className='relative z-10 box-border min-h-0 w-full flex-1'
      >
        <View className='box-border w-full px-[16px] pb-[32px] pt-[16px]'>
          <View className='box-border flex w-full flex-row bg-transparent py-[8px]'>
            <Image
              className='box-border shrink-0 rounded-[6px]'
              src={COVER_SRC}
              mode='aspectFill'
              style={{ width: '100px', height: '56px' }}
            />
            <View className='box-border ml-[10px] flex min-w-0 flex-1 flex-col justify-center'>
              <Text className='text-[15px] font-medium leading-snug text-[#2c2c3c]' numberOfLines={2}>
                课程名课程名课程名课程名
              </Text>
              <Text className='mt-[4px] text-[11px] font-normal leading-normal text-[#74788a]' numberOfLines={1}>
                开课时间开课时间
              </Text>
              <Text className='mt-[8px] text-[11px] font-normal leading-normal text-[#a6a7af]' numberOfLines={1}>
                已完成6节 • 共12节
              </Text>
            </View>
          </View>

          <View className='mt-[12px] box-border w-full rounded-[12px] bg-white px-[16px] py-[16px]'>
            <View className='box-border flex w-full flex-row flex-wrap items-center gap-[4px]'>
              <Text className='text-[15px] font-medium leading-none text-[#2c2c3c]'>目录</Text>
              <Text className='text-[12px] font-normal leading-none text-[#a6a7af]'>内容更新6/28节</Text>
            </View>
            <View className='mt-[16px] box-border w-full'>
              <OfficialLessonList />
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

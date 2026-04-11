import { Image, Text, View } from '@tarojs/components'
import type { FC } from 'react'

import { INDEX_PAGE_IMAGES } from '@/constants/indexImages'
import { OFFICIAL_LESSONS, type OfficialLessonRow } from '@/constants/officialLessons'
import { navigateToLessonPlay } from '@/utils/navigateLessonPlay'

type OfficialLessonListProps = {
  /** 默认与 `packageCourse/pages/detail` 目录 Tab 一致 */
  lessons?: OfficialLessonRow[]
}

export const OfficialLessonList: FC<OfficialLessonListProps> = ({ lessons = OFFICIAL_LESSONS }) => {
  return (
    <>
      <Text className='block text-[15px] font-bold leading-normal text-[#2c2c3c]'>正式课</Text>
      <View className='mt-[16px] box-border flex w-full flex-col gap-[12px]'>
        {lessons.map((row) => (
          <View
            key={row.id}
            className='box-border w-full rounded-[6px] bg-[#F5F5F5] p-[12px]'
            onClick={() => navigateToLessonPlay(row.id)}
          >
            <Text className='block text-[15px] font-normal leading-snug text-[#2c2c3c]'>{row.title}</Text>
            <View className='mt-[6px] box-border flex flex-row items-center gap-[6px]'>
              <Image
                className='shrink-0'
                src={INDEX_PAGE_IMAGES.playIcon}
                mode='aspectFit'
                style={{ width: '12px', height: '12px' }}
              />
              <Text className='min-w-0 flex-1 text-[13px] font-normal leading-normal text-[#a6a7af]'>
                {row.meta}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </>
  )
}

import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import type { FC } from 'react'
import { useCallback } from 'react'

import { INDEX_PAGE_IMAGES } from '@/constants/indexImages'
import { OFFICIAL_LESSONS, type OfficialLessonRow } from '@/constants/officialLessons'
import { useCoursePurchaseModal } from '@/hooks/useCoursePurchaseModal'
import { navigateToLessonPlay } from '@/utils/navigateLessonPlay'

type OfficialLessonListProps = {
  /** 默认与 `packageCourse/pages/detail` 目录 Tab 一致 */
  lessons?: OfficialLessonRow[]
  /** 与详情页路由 `id`（course_id）一致，便于播放页读取目录/课时缓存 */
  courseId?: string
  /** 接口 `is_purchased === 1` 为已购买；未传时演示数据仍可直接进播放页 */
  isPurchased?: boolean
  /** 详情 `sale_price`，用于「去购买」支付弹窗 */
  salePrice?: number
}

export const OfficialLessonList: FC<OfficialLessonListProps> = ({
  lessons = OFFICIAL_LESSONS,
  courseId,
  isPurchased,
  salePrice,
}) => {
  const { openPurchase, purchaseModal } = useCoursePurchaseModal()

  const handleLessonClick = useCallback(
    (row: OfficialLessonRow) => {
      if (isPurchased === false) {
        void Taro.showModal({
          title: '提示',
          content: '您尚未购买该课程，是否前往购买？',
          confirmText: '去购买',
          cancelText: '取消',
          success: (res) => {
            if (res.confirm) openPurchase({ priceAmount: salePrice, courseId })
          },
        })
        return
      }
      navigateToLessonPlay(row.id, courseId)
    },
    [courseId, isPurchased, openPurchase, salePrice],
  )

  return (
    <>
      <View className='box-border flex w-full flex-row flex-wrap items-baseline justify-between gap-[8px]'>
        <Text className='block text-[15px] font-bold leading-normal text-[#2c2c3c]'>正式课</Text>
        {isPurchased !== undefined ? (
          <Text
            className={`text-[13px] font-normal leading-none ${
              isPurchased ? 'text-[#2c2c3c]' : 'text-[#a6a7af]'
            }`}
          >
            {isPurchased ? '已购买' : '未购买'}
          </Text>
        ) : null}
      </View>
      <View className='mt-[16px] box-border flex w-full flex-col gap-[12px]'>
        {lessons.map((row) => (
          <View
            key={row.id}
            className='box-border w-full rounded-[6px] bg-[#F5F5F5] p-[12px]'
            onClick={() => handleLessonClick(row)}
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
      {purchaseModal}
    </>
  )
}

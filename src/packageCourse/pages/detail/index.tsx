import { Image, ScrollView, Text, View } from '@tarojs/components'
import { Swiper, SwiperItem } from '@nutui/nutui-react-taro'
import Taro from '@tarojs/taro'
import { useState } from 'react'

import { OfficialLessonList } from '@/components/OfficialLessonList/OfficialLessonList'
import { PaymentSelectModal, type PayMethod } from '@/components/PaymentSelectModal/PaymentSelectModal'
import { BANNER_SLIDES, SWIPER_H } from '@/constants/courseBanner'
import { INDEX_PAGE_IMAGES } from '@/constants/indexImages'

const INDEX_BG_SRC = INDEX_PAGE_IMAGES.bg

const DETAIL_TABS = ['简介', '目录'] as const

export default function CourseDetailPage() {
  const [activeTab, setActiveTab] = useState<0 | 1>(1)
  const [payModalOpen, setPayModalOpen] = useState(false)

  const handleConfirmPay = (method: PayMethod) => {
    setPayModalOpen(false)
    Taro.showToast({
      title: method === 'alipay' ? '已选择支付宝' : '已选择微信',
      icon: 'none',
    })
  }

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
        <View className='box-border w-full px-[16px] pb-[110px] pt-[20px]'>
          <View className='box-border aspect-[49/20] w-full overflow-hidden rounded-[6px]'>
            <Swiper
              height={SWIPER_H}
              autoPlay
              loop
              indicator={false}
              className='overflow-hidden rounded-[6px]'
            >
              {BANNER_SLIDES.map((item) => (
                <SwiperItem key={item.key}>
                  <View
                    className='box-border flex h-full w-full flex-col items-center justify-center'
                    style={{
                      background: `linear-gradient(135deg, ${item.from}, ${item.to})`,
                    }}
                  >
                    <Text className='text-[16px] font-medium text-white'>轮播 {item.key}</Text>
                  </View>
                </SwiperItem>
              ))}
            </Swiper>
          </View>

          <View className='mt-[16px] box-border w-full'>
            <View className='box-border flex flex-row flex-wrap items-baseline'>
              <Text className='text-[21px] font-bold leading-none text-[#ff5730]'>¥ 199</Text>
              <View className='ml-[10px] box-border flex flex-row items-baseline'>
                <Text className='text-[13px] font-normal leading-none text-[#a6a7af] line-through'>￥</Text>
                <Text className='text-[15px] font-normal leading-none text-[#a6a7af] line-through'>230</Text>
              </View>
            </View>
            <Text className='mt-[4px] block text-[13px] font-normal leading-normal text-[#a6a7af]'>
              999人感兴趣·1314热度
            </Text>
          </View>

          <Text className='mt-[12px] block text-[17px] font-medium leading-normal text-[#2c2c3c]'>兔U训练营</Text>

          <View className='mt-[32px] box-border w-full'>
            <View className='box-border flex w-full flex-row justify-center gap-[60px]'>
              {DETAIL_TABS.map((label, index) => {
                const active = activeTab === index
                return (
                  <View
                    key={label}
                    className='box-border flex shrink-0 flex-col items-center'
                    onClick={() => setActiveTab(index as 0 | 1)}
                  >
                    <Text
                      className={
                        active
                          ? 'text-[17px] font-bold leading-none text-[#2c2c3c]'
                          : 'text-[17px] font-normal leading-none text-[#a6a7af]'
                      }
                    >
                      {label}
                    </Text>
                    <View
                      className={`mt-[6px] h-[3px] w-[24px] shrink-0 rounded-[6px] ${
                        active ? 'bg-[#FF5730]' : 'bg-transparent'
                      }`}
                    />
                  </View>
                )
              })}
            </View>
            <View className='-mx-[16px] mt-[10px] box-border h-px w-[calc(100%+32px)] bg-[#E4E8EB]' />
          </View>

          <View className='mt-[15px] box-border w-full'>
            {activeTab === 0 ? (
              <Text className='text-[15px] font-normal leading-relaxed text-[#2c2c3c]'>
                课程简介占位：接入接口后展示图文详情。
              </Text>
            ) : (
              <OfficialLessonList />
            )}
          </View>
        </View>
      </ScrollView>

      <View className='fixed bottom-0 left-0 z-20 box-border flex h-[94px] w-full flex-col items-center justify-center bg-white shadow-[0_-2px_8px_0_rgba(181,181,181,0.3)]'>
        <View
          className='box-border flex h-[41px] w-[334px] items-center justify-center rounded-[20.5px] bg-[#FF5730]'
          onClick={() => setPayModalOpen(true)}
        >
          <Text className='text-[17px] font-bold leading-none text-white'>去购买</Text>
        </View>
      </View>

      <PaymentSelectModal
        visible={payModalOpen}
        onClose={() => setPayModalOpen(false)}
        onConfirm={handleConfirmPay}
        priceAmount='199'
      />
    </View>
  )
}

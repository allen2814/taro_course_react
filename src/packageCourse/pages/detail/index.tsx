import { Image, ScrollView, Text, View } from '@tarojs/components'
import { Swiper, SwiperItem } from '@nutui/nutui-react-taro'
import Taro, { getCurrentInstance, usePullDownRefresh } from '@tarojs/taro'
import { useCallback, useEffect, useRef, useState } from 'react'

import { OfficialLessonList } from '@/components/OfficialLessonList/OfficialLessonList'
import { PageLoadFailureHint } from '@/components/PageLoadFailureHint/PageLoadFailureHint'
import { CourseDetailSkeleton } from '@/components/PageSkeleton/PageSkeleton'
import { SWIPER_H } from '@/constants/courseBanner'
import { INDEX_PAGE_IMAGES } from '@/constants/indexImages'
import { getApiBaseUrl } from '@/config/apiBase'
import {
  courseInfoToViewModel,
  fetchCourseCourseInfo,
  pickCourseInfoObject,
  type CourseDetailViewModel,
} from '@/services/courseInfo'
import { setCourseDetailSession, type CourseDetailLessonDraft } from '@/utils/courseDetailSession'
import { useCoursePurchaseModal } from '@/hooks/useCoursePurchaseModal'
import { getFriendlyRequestErrorMessage, presentationForLoadHint } from '@/utils/requestErrorMessage'

const INDEX_BG_SRC = INDEX_PAGE_IMAGES.bg

const DETAIL_TABS = ['简介', '目录'] as const

export default function CourseDetailPage() {
  const [courseIdRoute] = useState(() => getCurrentInstance()?.router?.params?.id ?? '')
  const [activeTab, setActiveTab] = useState<0 | 1>(0)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | undefined>()
  const [reloadTick, setReloadTick] = useState(0)
  const [vm, setVm] = useState<CourseDetailViewModel | null>(null)
  const { openPurchase, purchaseModal } = useCoursePurchaseModal()
  const pullRefreshPendingRef = useRef(false)

  const retryLoad = useCallback(() => {
    setReloadTick((n) => n + 1)
  }, [])

  usePullDownRefresh(() => {
    pullRefreshPendingRef.current = true
    void Taro.showNavigationBarLoading()
    setReloadTick((n) => n + 1)
  })

  useEffect(() => {
    const courseId = getCurrentInstance()?.router?.params?.id ?? ''
    if (!courseId) {
      setLoading(false)
      setLoadError('缺少课程参数')
      if (pullRefreshPendingRef.current) {
        pullRefreshPendingRef.current = false
        void Taro.hideNavigationBarLoading()
        void Taro.stopPullDownRefresh()
      }
      return
    }
    const base = getApiBaseUrl()
    if (!base) {
      setLoading(false)
      setLoadError(
        '未配置接口地址：请在 .env.development 中设置 TARO_APP_API_BASE（无尾斜杠），保存后重新编译。',
      )
      if (pullRefreshPendingRef.current) {
        pullRefreshPendingRef.current = false
        void Taro.hideNavigationBarLoading()
        void Taro.stopPullDownRefresh()
      }
      return
    }
    setLoading(true)
    setLoadError(undefined)
    void (async () => {
      try {
        const res = await fetchCourseCourseInfo(courseId)
        const raw = pickCourseInfoObject(res.data)
        if (!raw || typeof raw !== 'object') {
          throw new Error('暂无课程数据')
        }
        const next = courseInfoToViewModel(raw)
        setVm(next)
        if (next.title) {
          void Taro.setNavigationBarTitle({ title: next.title })
        }
      } catch (e) {
        setVm(null)
        setLoadError(getFriendlyRequestErrorMessage(e))
      } finally {
        setLoading(false)
        if (pullRefreshPendingRef.current) {
          pullRefreshPendingRef.current = false
          void Taro.hideNavigationBarLoading()
          void Taro.stopPullDownRefresh()
        }
      }
    })()
  }, [reloadTick])

  useEffect(() => {
    if (!vm || !courseIdRoute) return
    const lessonDrafts: Record<string, CourseDetailLessonDraft> = {}
    for (const row of vm.chapters) {
      if (row.hlsVideoUrl) {
        lessonDrafts[row.id] = { title: row.title, hlsVideoUrl: row.hlsVideoUrl }
      }
    }
    setCourseDetailSession({
      courseId: courseIdRoute,
      title: vm.title,
      isPurchased: vm.isPurchased,
      salePrice: vm.salePrice,
      contactInfo: vm.contactInfo,
      catalog: vm.chapters.map((r) => ({ id: r.id, catalogLine: r.catalogLine })),
      lessonDrafts,
    })
  }, [vm, courseIdRoute])

  const bannerUrls = vm?.bannerUrls ?? []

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
          {loading ? <CourseDetailSkeleton /> : null}
          {loadError && !loading ? (
            <PageLoadFailureHint
              {...presentationForLoadHint(loadError)}
              onRetry={retryLoad}
            />
          ) : null}

          {!loading && !loadError && vm ? (
            <>
              {bannerUrls.length > 0 ? (
                <View className='mt-[16px] box-border aspect-[49/20] w-full overflow-hidden rounded-[6px]'>
                  <Swiper
                    height={SWIPER_H}
                    autoPlay={bannerUrls.length > 1}
                    loop={bannerUrls.length > 1}
                    indicator={false}
                    className='overflow-hidden rounded-[6px]'
                  >
                    {bannerUrls.map((src, i) => (
                      <SwiperItem key={`${src}-${i}`}>
                        <View className='box-border h-full w-full overflow-hidden'>
                          <Image className='block h-full w-full' src={src} mode='aspectFill' />
                        </View>
                      </SwiperItem>
                    ))}
                  </Swiper>
                </View>
              ) : null}

              <View className='mt-[16px] box-border w-full'>
                <View className='box-border flex flex-row flex-wrap items-baseline'>
                  <Text className='text-[21px] font-bold leading-none text-[#ff5730]'>¥ {vm.salePrice}</Text>
                  <View className='ml-[10px] box-border flex flex-row items-baseline'>
                    <Text className='text-[13px] font-normal leading-none text-[#a6a7af] line-through'>￥</Text>
                    <Text className='text-[15px] font-normal leading-none text-[#a6a7af] line-through'>
                      {vm.listPrice}
                    </Text>
                  </View>
                </View>
                {vm.metaLine ? (
                  <Text className='mt-[4px] block text-[13px] font-normal leading-normal text-[#a6a7af]'>
                    {vm.metaLine}
                  </Text>
                ) : null}
              </View>

              {vm.title ? (
                <Text className='mt-[12px] block text-[17px] font-medium leading-normal text-[#2c2c3c]'>
                  {vm.title}
                </Text>
              ) : null}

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
                  <>
                    {vm.classStartTime ? (
                      <Text className='text-[14px] font-normal leading-relaxed text-[#74788a]'>
                        开课时间 {vm.classStartTime}
                      </Text>
                    ) : null}
                    {vm.remarkCoverUrl ? (
                      <Image
                        className={`block w-full rounded-[6px] ${vm.classStartTime ? 'mt-[12px]' : ''}`}
                        src={vm.remarkCoverUrl}
                        mode='widthFix'
                        lazyLoad
                      />
                    ) : null}
                    {vm.remark ? (
                      <Text
                        className={`text-[15px] font-normal leading-relaxed text-[#2c2c3c] ${
                          vm.classStartTime || vm.remarkCoverUrl ? 'mt-[12px]' : ''
                        }`}
                      >
                        {vm.remark}
                      </Text>
                    ) : null}
                    {vm.description ? (
                      <Text
                        className={`text-[15px] font-normal leading-relaxed text-[#2c2c3c] ${
                          vm.classStartTime || vm.remarkCoverUrl || vm.remark ? 'mt-[10px]' : ''
                        }`}
                      >
                        {vm.description}
                      </Text>
                    ) : null}
                  </>
                ) : (
                  <OfficialLessonList
                    lessons={vm.chapters}
                    courseId={courseIdRoute}
                    isPurchased={vm.isPurchased}
                    salePrice={vm.salePrice}
                    contactInfo={vm.contactInfo}
                  />
                )}
              </View>
            </>
          ) : null}
        </View>
      </ScrollView>

      {vm ? (
        <View className='fixed bottom-0 left-0 z-20 box-border flex h-[94px] w-full flex-col items-center justify-center bg-white shadow-[0_-2px_8px_0_rgba(181,181,181,0.3)]'>
          <View
            className='box-border flex h-[41px] w-[334px] items-center justify-center rounded-[20.5px] bg-[#FF5730]'
            onClick={() =>
              openPurchase({
                priceAmount: vm.salePrice,
                courseId: courseIdRoute,
                contactInfo: vm.contactInfo,
              })
            }
          >
            <Text className='text-[17px] font-bold leading-none text-white'>去购买</Text>
          </View>
        </View>
      ) : null}
      {purchaseModal}
    </View>
  )
}

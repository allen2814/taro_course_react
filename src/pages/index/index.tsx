import { Image, ScrollView, Text, View } from '@tarojs/components'
import { Swiper, SwiperItem } from '@nutui/nutui-react-taro'
import { Component } from 'react'

import { CommonCover } from '@/components/CommonCover/CommonCover'
import { LearningPlanPanel } from '@/components/LearningPlanPanel/LearningPlanPanel'
import { SectionTitleBanner } from '@/components/SectionTitleBanner/SectionTitleBanner'
import { BANNER_SLIDES, SWIPER_H } from '@/constants/courseBanner'
import { INDEX_PAGE_IMAGES } from '@/constants/indexImages'
import { navigateToCourseDetail } from '@/utils/navigateCourseDetail'
import { navigateToPlanCourseDetail } from '@/utils/navigatePlanCourseDetail'

const HOME_TABS = ['精选课程', '学习计划', '我的课程'] as const

/** 物理资源在 `src/assets/index/`，构建后路径见 `@/constants/indexImages` */
const INDEX_BG_SRC = INDEX_PAGE_IMAGES.bg
const INDEX_BG_SRC_WRITING = INDEX_PAGE_IMAGES.writingCover

/** 第三部分横向推荐：仅展示信息，不带金额 */
type RecommendCard = {
  id: string
  title: string
  startTime: string
  intro: string
}

const RECOMMEND_CAMPS: RecommendCard[] = [
  {
    id: '1',
    title: '课程名课程名课程名课程名',
    startTime: '开课时间开课时间',
    intro: '课程简介',
  },
  {
    id: '2',
    title: '写作训练营写作训练营',
    startTime: '2025-03-01 开课',
    intro: '系统提升写作与表达',
  },
  {
    id: '3',
    title: '达人掘金训练营',
    startTime: '滚动开班',
    intro: '0基础快速打通高佣闭环',
  },
  {
    id: '4',
    title: '短视频实战短视频实战短视频实战',
    startTime: '每周三晚 20:00',
    intro: '脚本、拍摄、剪辑一条龙',
  },
]

/** 列表区：占满宽，带金额 */
type ListCourseItem = {
  id: string
  title: string
  startTime: string
  intro: string
  price: number
}

const WRITING_CAMP_LIST: ListCourseItem[] = [
  {
    id: 'w1',
    title: '课程名课程名课程名课程名',
    startTime: '开课时间开课时间',
    intro: '课程简介',
    price: 199,
  },
  {
    id: 'w2',
    title: '课程名课程名课程名课程名',
    startTime: '开课时间开课时间',
    intro: '课程简介',
    price: 199,
  },
]

const EXPERT_CAMP_LIST: ListCourseItem[] = [
  {
    id: 'e1',
    title: '课程名课程名课程名课程名',
    startTime: '开课时间开课时间',
    intro: '课程简介',
    price: 199,
  },
  {
    id: 'e2',
    title: '课程名课程名课程名课程名',
    startTime: '开课时间开课时间',
    intro: '课程简介',
    price: 199,
  },
]

type CampListSection = {
  key: string
  bannerTitle: string
  items: ListCourseItem[]
}

const CAMP_LIST_SECTIONS: CampListSection[] = [
  { key: 'writing', bannerTitle: '兔U·写作训练营', items: WRITING_CAMP_LIST },
  { key: 'expert', bannerTitle: '兔U·达人掘金训练营', items: EXPERT_CAMP_LIST },
]

const MINE_SUB_TABS = ['已购课程', '最近学习'] as const

type MineCourseItem = {
  id: string
  title: string
  startTime: string
  intro: string
}

const MY_PURCHASED_LIST: MineCourseItem[] = [
  {
    id: 'mp1',
    title: '课程名课程名课程名课程名',
    startTime: '开课时间开课时间',
    intro: '已完成6节 · 共12节',
  },
  {
    id: 'mp2',
    title: '课程名课程名课程名课程名',
    startTime: '开课时间开课时间',
    intro: '已完成6节 · 共12节',
  },
]

const MY_RECENT_LIST: MineCourseItem[] = [
  {
    id: 'mr1',
    title: '课程名课程名课程名课程名',
    startTime: '开课时间开课时间',
    intro: '已完成6节 · 共12节',
  },
  {
    id: 'mr2',
    title: '课程名课程名课程名课程名',
    startTime: '开课时间开课时间',
    intro: '已完成6节 · 共12节',
  },
]

type IndexPageState = {
  activeTab: number
  mineSubTab: 0 | 1
}

export default class IndexPage extends Component<Record<string, never>, IndexPageState> {
  state: IndexPageState = {
    activeTab: 0,
    mineSubTab: 0,
  }

  render() {
    const { activeTab, mineSubTab } = this.state
    const mineCourseList = mineSubTab === 0 ? MY_PURCHASED_LIST : MY_RECENT_LIST

    const tabItemBox =
      'box-border inline-flex h-[25px] shrink-0 flex-row items-center justify-center rounded-[20px] px-[10px] py-[5px]'

    return (
      <View className='relative box-border min-h-screen w-full bg-white pb-[24px] pt-[12px]'>
        <View className='pointer-events-none absolute left-0 top-0 z-0 h-[360px] w-full overflow-hidden'>
          <Image
            className='block h-full w-full'
            src={INDEX_BG_SRC}
            mode='widthFix'
            onError={(e) => console.error('index bg image error', e.detail)}
          />
        </View>
        <View className='relative z-10 box-border px-[16px]'>
          <View className='box-border inline-flex h-[33px] w-fit max-w-full flex-row items-center gap-[28px] rounded-[65px] bg-[linear-gradient(90deg,#ff573017_0%,#ff573000_102.67%)] p-[4px]'>
            {HOME_TABS.map((label, index) => {
              const active = activeTab === index
              return (
                <View
                  key={label}
                  className={`${tabItemBox} ${active ? 'bg-white' : 'bg-transparent'}`}
                  onClick={() => this.setState({ activeTab: index })}
                >
                  <Text
                    className={
                      active
                        ? 'text-[15px] font-normal leading-none text-[#ff5730]'
                        : 'text-[15px] font-normal leading-none text-[#878892]'
                    }
                  >
                    {label}
                  </Text>
                </View>
              )
            })}
          </View>

          {activeTab === 0 ? (
            <>
              <View className='mt-[16px] box-border aspect-[49/20] w-full overflow-hidden rounded-[6px]'>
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

              <View className='mt-[20px] box-border w-full'>
                <SectionTitleBanner>兔U·训练营推荐</SectionTitleBanner>
                <ScrollView scrollX showScrollbar={false} enhanced enableFlex className='box-border w-full'>
                  <View className='box-border flex flex-row gap-[16px] pr-[16px]'>
                    {RECOMMEND_CAMPS.map((item) => (
                      <View key={item.id} className='box-border w-[248px] shrink-0'>
                        <CommonCover
                          coverSrc={INDEX_BG_SRC_WRITING}
                          title={item.title}
                          startTime={item.startTime}
                          intro={item.intro}
                          onClick={() => navigateToCourseDetail(item.id)}
                        />
                      </View>
                    ))}
                  </View>
                </ScrollView>
              </View>

              {CAMP_LIST_SECTIONS.map((section) => (
                <View key={section.key} className='mt-[20px] box-border w-full'>
                  <SectionTitleBanner>{section.bannerTitle}</SectionTitleBanner>
                  <View className='box-border flex w-full flex-col gap-[12px]'>
                    {section.items.map((item) => (
                      <View key={item.id} className='box-border w-full'>
                        <CommonCover
                          coverSrc={INDEX_BG_SRC_WRITING}
                          title={item.title}
                          startTime={item.startTime}
                          intro={item.intro}
                          price={item.price}
                          onClick={() => navigateToCourseDetail(item.id)}
                        />
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </>
          ) : null}

          {activeTab === 1 ? <LearningPlanPanel coverSrc={INDEX_BG_SRC_WRITING} /> : null}

          {activeTab === 2 ? (
            <View className='mt-[16px] box-border flex w-full flex-col'>
              <View className='box-border flex w-full flex-row items-center gap-[12px]'>
                {MINE_SUB_TABS.map((label, index) => {
                  const subActive = mineSubTab === index
                  return (
                    <View key={label} onClick={() => this.setState({ mineSubTab: index as 0 | 1 })}>
                      <Text
                        className={
                          subActive
                            ? 'text-[17px] font-bold leading-none text-[#2c2c3c]'
                            : 'text-[17px] font-normal leading-none text-[#a6a7af]'
                        }
                      >
                        {label}
                      </Text>
                    </View>
                  )
                })}
              </View>
              <View className='mt-[16px] box-border flex w-full flex-col gap-[16px]'>
                {mineCourseList.map((item) => (
                  <View key={item.id} className='box-border w-full'>
                    <CommonCover
                      coverSrc={INDEX_BG_SRC_WRITING}
                      title={item.title}
                      startTime={item.startTime}
                      intro={item.intro}
                      onClick={() => navigateToPlanCourseDetail(item.id)}
                    />
                  </View>
                ))}
              </View>
            </View>
          ) : null}
        </View>
      </View>
    )
  }
}

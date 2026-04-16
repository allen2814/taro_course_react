/** 恢复「精选第一组」横向滚动时，请改回：`import { Image, ScrollView, Text, View }` 并解开下方注释块内的 ScrollView */
import { Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { Swiper, SwiperItem } from '@nutui/nutui-react-taro'
import { useDidShow } from '@tarojs/plugin-framework-react/dist/runtime'
import { Component } from 'react'

import { CommonCover } from '@/components/CommonCover/CommonCover'
import { IndexLoginPromptBar } from '@/components/IndexLoginPromptBar/IndexLoginPromptBar'
import { PageLoadFailureHint } from '@/components/PageLoadFailureHint/PageLoadFailureHint'
import { HomeFeaturedSkeleton } from '@/components/PageSkeleton/PageSkeleton'
import { LearningPlanPanel } from '@/components/LearningPlanPanel/LearningPlanPanel'
import { SectionTitleBanner } from '@/components/SectionTitleBanner/SectionTitleBanner'
import { SWIPER_H } from '@/constants/courseBanner'
import { INDEX_PAGE_IMAGES } from '@/constants/indexImages'
import { getApiBaseUrl } from '@/config/apiBase'
import {
  fetchCourseCourseList,
  mapCourseResultRowToCard,
  parseCourseListFeaturedPayload,
  type CourseGroupResultItem,
  type RecAlbumResultItem,
} from '@/services/courseList'
import { fetchMyCourseList, mapMyCourseListToCards } from '@/services/myCourseList'
import { navigateToCourseDetail } from '@/utils/navigateCourseDetail'
import { hasAuthToken } from '@/utils/authStorage'
import { getFriendlyRequestErrorMessage, presentationForLoadHint } from '@/utils/requestErrorMessage'

const HOME_TABS = ['精选课程', '学习计划', '我的课程'] as const

/** 类页面无法用 hooks，用于从登录页返回时刷新「我的课程」 */
function IndexPageOnShow(props: { onShow: () => void }) {
  useDidShow(() => props.onShow())
  return null
}

/** 物理资源在 `src/assets/index/`，构建后路径见 `@/constants/indexImages` */
const INDEX_BG_SRC = INDEX_PAGE_IMAGES.bg
const INDEX_BG_SRC_WRITING = INDEX_PAGE_IMAGES.writingCover

const MINE_SUB_TABS = ['已购课程', '最近学习'] as const

type MineCourseCard = ReturnType<typeof mapCourseResultRowToCard>

type IndexPageState = {
  activeTab: number
  mineSubTab: 0 | 1
  /** 「学习计划」下拉刷新时递增 */
  learningPlanRefreshTick: number
  /** 轮播：推荐专辑 */
  recAlbumResult: RecAlbumResultItem[]
  /** 下方模块：分组课程 */
  courseGroups: CourseGroupResultItem[]
  featuredLoading: boolean
  featuredLoadError?: string
  /** 「我的课程」列表 */
  mineCourseCards: MineCourseCard[]
  mineLoading: boolean
  mineLoadError?: string
}

export default class IndexPage extends Component<Record<string, never>, IndexPageState> {
  state: IndexPageState = {
    activeTab: 0,
    mineSubTab: 0,
    learningPlanRefreshTick: 0,
    recAlbumResult: [],
    courseGroups: [],
    featuredLoading: false,
    mineCourseCards: [],
    mineLoading: false,
  }

  componentDidMount() {
    if (this.state.activeTab === 0) {
      void this.loadFeaturedCourseList()
    }
  }

  onPullDownRefresh = () => {
    void Taro.showNavigationBarLoading()
    const stop = () => {
      void Taro.hideNavigationBarLoading()
      void Taro.stopPullDownRefresh()
    }
    const { activeTab } = this.state
    if (activeTab === 0) {
      void this.loadFeaturedCourseList().finally(stop)
    } else if (activeTab === 1) {
      this.setState(
        (s) => ({ learningPlanRefreshTick: s.learningPlanRefreshTick + 1 }),
        // LearningPlanPanel 内请求结束后 stopPullDownRefresh
      )
    } else if (activeTab === 2) {
      void this.loadMyCourseList().finally(stop)
    } else {
      stop()
    }
  }

  componentDidUpdate(_prevProps: unknown, prevState: IndexPageState) {
    if (this.state.activeTab === 0 && prevState.activeTab !== 0) {
      void this.loadFeaturedCourseList()
    }
    if (this.state.activeTab === 2) {
      if (prevState.activeTab !== 2 || prevState.mineSubTab !== this.state.mineSubTab) {
        if (hasAuthToken()) {
          void this.loadMyCourseList()
        } else {
          this.setState({ mineCourseCards: [], mineLoading: false, mineLoadError: undefined })
        }
      }
    }
  }

  /** 仅在「精选课程」Tab 拉课程列表，供整页两个训练营区块使用 */
  loadFeaturedCourseList = async () => {
    const base = getApiBaseUrl()
    if (!base) {
      this.setState({
        featuredLoading: false,
        recAlbumResult: [],
        courseGroups: [],
        featuredLoadError:
          '未配置接口地址：请在 .env.development 中设置 TARO_APP_API_BASE（无尾斜杠），保存后重新编译。',
      })
      return
    }
    this.setState({ featuredLoading: true, featuredLoadError: undefined })
    try {
      const res = await fetchCourseCourseList()
      const { recAlbumResult, courseGroups } = parseCourseListFeaturedPayload(res.data)
      this.setState({ recAlbumResult, courseGroups, featuredLoading: false })
    } catch (e) {
      this.setState({
        featuredLoading: false,
        featuredLoadError: getFriendlyRequestErrorMessage(e),
      })
    }
  }

  /** 「我的课程」：`type` 0 已购 / 1 最近学习 */
  loadMyCourseList = async () => {
    if (!hasAuthToken()) {
      this.setState({ mineCourseCards: [], mineLoading: false, mineLoadError: undefined })
      return
    }
    const base = getApiBaseUrl()
    if (!base) {
      this.setState({
        mineLoading: false,
        mineCourseCards: [],
        mineLoadError:
          '未配置接口地址：请在 .env.development 中设置 TARO_APP_API_BASE（无尾斜杠），保存后重新编译。',
      })
      return
    }
    const { mineSubTab } = this.state
    this.setState({ mineLoading: true, mineLoadError: undefined })
    try {
      const res = await fetchMyCourseList(
        {
          type: mineSubTab,
          page: 1,
          pageSize: 10,
        },
        { authRedirectOnMissingToken: false },
      )
      const mineCourseCards = mapMyCourseListToCards(res.data)
      this.setState({ mineCourseCards, mineLoading: false })
    } catch (e) {
      this.setState({
        mineLoading: false,
        mineCourseCards: [],
        mineLoadError: getFriendlyRequestErrorMessage(e),
      })
    }
  }

  render() {
    const {
      activeTab,
      mineSubTab,
      recAlbumResult,
      courseGroups,
      featuredLoading,
      featuredLoadError,
      mineCourseCards,
      mineLoading,
      mineLoadError,
      learningPlanRefreshTick,
    } = this.state
    const mapGroupCourses = (group: (typeof courseGroups)[number]) =>
      group.course_result?.map((row) => mapCourseResultRowToCard(row)).filter((c) => c.id && c.coverSrc) ?? []

    const bannerSlides = recAlbumResult
      .filter((a) => a.thumb_url)
      .map((a) => ({
        key: String(a.id),
        thumbUrl: a.thumb_url,
        albumId: a.album_id,
      }))

    const tabItemBox =
      'box-border inline-flex h-[25px] shrink-0 flex-row items-center justify-center rounded-[20px] px-[10px] py-[5px]'

    return (
      <View className='relative box-border min-h-screen w-full bg-white pb-[24px] pt-[12px]'>
        <IndexPageOnShow
          onShow={() => {
            if (this.state.activeTab === 2 && hasAuthToken()) void this.loadMyCourseList()
          }}
        />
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
              {featuredLoading ? <HomeFeaturedSkeleton /> : null}
              {featuredLoadError ? (
                <PageLoadFailureHint
                  {...presentationForLoadHint(featuredLoadError)}
                  onRetry={() => void this.loadFeaturedCourseList()}
                />
              ) : null}

              {bannerSlides.length > 0 ? (
                <View className='mt-[16px] box-border aspect-[49/20] w-full overflow-hidden rounded-[6px]'>
                  <Swiper
                    height={SWIPER_H}
                    autoPlay
                    loop={bannerSlides.length > 1}
                    indicator={false}
                    className='overflow-hidden rounded-[6px]'
                  >
                    {bannerSlides.map((item) => (
                      <SwiperItem key={item.key}>
                        <View
                          className='box-border h-full w-full overflow-hidden'
                          onClick={() => item.albumId && navigateToCourseDetail(String(item.albumId))}
                        >
                          <Image
                            className='block h-full w-full'
                            src={item.thumbUrl}
                            mode='aspectFill'
                          />
                        </View>
                      </SwiperItem>
                    ))}
                  </Swiper>
                </View>
              ) : null}

              {courseGroups.map((group, index) => {
                const items = mapGroupCourses(group)
                const isFirst = index === 0
                return (
                  <View key={String(group.group_id)} className='mt-[20px] box-border w-full'>
                    <SectionTitleBanner>{group.group_title}</SectionTitleBanner>
                    {isFirst ? (
                      <>
                        {/*
                         * 精选课程第一组：原为横向 scroll（多卡横滑）。
                         * 产品要求暂时不要横向滚动，先与下方分组一致用纵向列表；若以后要恢复，解开下面注释并删掉紧邻的纵向 View 即可。
                         *
                        <ScrollView scrollX showScrollbar={false} enhanced enableFlex className='box-border w-full'>
                          <View className='box-border flex flex-row gap-[16px] pr-[16px]'>
                            {items.map((item) => (
                              <View key={item.id} className='box-border w-[248px] shrink-0'>
                                <CommonCover
                                  coverSrc={item.coverSrc}
                                  title={item.title}
                                  startTime={item.startTime}
                                  intro={item.intro}
                                  price={item.price}
                                  onClick={() => navigateToCourseDetail(item.id)}
                                />
                              </View>
                            ))}
                          </View>
                        </ScrollView>
                        */}
                        <View className='box-border flex w-full flex-col gap-[12px]'>
                          {items.map((item) => (
                            <View key={item.id} className='box-border w-full'>
                              <CommonCover
                                coverSrc={item.coverSrc}
                                title={item.title}
                                startTime={item.startTime}
                                intro={item.intro}
                                price={item.price}
                                onClick={() => navigateToCourseDetail(item.id)}
                              />
                            </View>
                          ))}
                        </View>
                      </>
                    ) : (
                      <View className='box-border flex w-full flex-col gap-[12px]'>
                        {items.map((item) => (
                          <View key={item.id} className='box-border w-full'>
                            <CommonCover
                              coverSrc={item.coverSrc}
                              title={item.title}
                              startTime={item.startTime}
                              intro={item.intro}
                              price={item.price}
                              onClick={() => navigateToCourseDetail(item.id)}
                            />
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                )
              })}
            </>
          ) : null}

          {activeTab === 1 ? (
            <LearningPlanPanel coverSrc={INDEX_BG_SRC_WRITING} pullRefreshTick={learningPlanRefreshTick} />
          ) : null}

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
              {mineLoadError ? (
                <PageLoadFailureHint
                  {...presentationForLoadHint(mineLoadError)}
                  onRetry={() => void this.loadMyCourseList()}
                />
              ) : null}
              {mineLoading ? (
                <Text className='mt-[12px] text-[13px] leading-snug text-[#a6a7af]'>加载中…</Text>
              ) : null}
              <View className='mt-[16px] box-border flex w-full flex-col gap-[16px]'>
                {!mineLoading && !mineLoadError && mineCourseCards.length === 0 ? (
                  <Text className='text-[13px] leading-snug text-[#a6a7af]'>暂无课程</Text>
                ) : null}
                {mineCourseCards.map((item) => (
                  <View key={item.id} className='box-border w-full'>
                    <CommonCover
                      coverSrc={item.coverSrc?.trim() ? item.coverSrc : INDEX_BG_SRC_WRITING}
                      title={item.title}
                      startTime={item.startTime || '开课时间待定'}
                      intro={item.intro || ' '}
                      price={item.price}
                      onClick={() => navigateToCourseDetail(item.id)}
                    />
                  </View>
                ))}
              </View>
            </View>
          ) : null}
        </View>
        <IndexLoginPromptBar activeTab={activeTab} />
      </View>
    )
  }
}

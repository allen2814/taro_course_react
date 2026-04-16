import {
  CoverImage,
  CoverView,
  Image,
  ScrollView,
  Slider,
  Text,
  Video,
  View,
} from '@tarojs/components'
import Taro, { getCurrentInstance, nextTick, usePullDownRefresh } from '@tarojs/taro'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { INDEX_PAGE_IMAGES } from '@/constants/indexImages'
import { getApiBaseUrl } from '@/config/apiBase'
import {
  getOfficialLessonById,
  LESSON_DEMO_VIDEO_SRC,
  OFFICIAL_LESSONS,
  type OfficialLessonRow,
} from '@/constants/officialLessons'
import {
  courseInfoToViewModel,
  fetchCourseCourseInfo,
  pickCourseInfoObject,
} from '@/services/courseInfo'
import {
  getCourseDetailSession,
  getLessonPlaybackDraft,
  setCourseDetailSession,
  type CourseDetailLessonDraft,
} from '@/utils/courseDetailSession'
import { useCoursePurchaseModal } from '@/hooks/useCoursePurchaseModal'

const ORANGE = '#ff5730'

const VIDEO_ID = 'lessonPlayMainVideo'
/** 全屏 cover-view 内进度条，用于 SelectorQuery */
const FS_PROGRESS_TRACK_ID = 'lessonPlayFsProgressTrack'

/** 微信 `VideoContext.playbackRate` 常用档位（以基础库为准，0.75 等可能无效） */
const PLAYBACK_RATE_OPTIONS = [0.5, 0.8, 1.0, 1.25, 1.5, 2.0] as const

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00'
  const s = Math.floor(sec)
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

/** 播放中：暂停（双竖条），避免用「暂停」二字撑满小圆钮 */
function PauseBarsIcon() {
  return (
    <View className='flex flex-row items-center justify-center gap-[3px]'>
      <View className='h-[10px] w-[2px] rounded-[1px] bg-white' />
      <View className='h-[10px] w-[2px] rounded-[1px] bg-white' />
    </View>
  )
}

/** 进入原生全屏：四角向外 */
function FullscreenCornersIcon() {
  return (
    <View className='relative box-border h-[14px] w-[14px]'>
      <View className='absolute left-0 top-0 box-border h-[5px] w-[5px] border-l-2 border-t-2 border-solid border-white' />
      <View className='absolute right-0 top-0 box-border h-[5px] w-[5px] border-r-2 border-t-2 border-solid border-white' />
      <View className='absolute bottom-0 left-0 box-border h-[5px] w-[5px] border-b-2 border-l-2 border-solid border-white' />
      <View className='absolute bottom-0 right-0 box-border h-[5px] w-[5px] border-b-2 border-r-2 border-solid border-white' />
    </View>
  )
}

/** 原生全屏内：暂停图标（仅 cover-view） */
function CoverPauseBars() {
  return (
    <CoverView
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
      }}
    >
      <CoverView style={{ width: '2px', height: '10px', backgroundColor: '#ffffff' }} />
      <CoverView style={{ width: '3px', height: '1px' }} />
      <CoverView style={{ width: '2px', height: '10px', backgroundColor: '#ffffff' }} />
    </CoverView>
  )
}

/** 原生全屏内：缩小图标（仅 cover-view） */
function CoverShrinkIcon() {
  return (
    <CoverView
      style={{
        position: 'relative',
        width: '14px',
        height: '14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <CoverView
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          right: 0,
          bottom: 0,
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: 'rgba(255,255,255,0.9)',
        }}
      />
      <CoverView
        style={{
          width: '6px',
          height: '6px',
          borderWidth: '1px',
          borderStyle: 'solid',
          borderColor: '#ffffff',
        }}
      />
    </CoverView>
  )
}

export default function LessonPlayPage() {
  const { openPurchase, purchaseModal } = useCoursePurchaseModal()
  const [activeLessonId, setActiveLessonId] = useState(() => {
    const raw = getCurrentInstance()?.router?.params?.id
    if (raw) return decodeURIComponent(raw)
    return OFFICIAL_LESSONS[0]?.id ?? 'l1'
  })
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [sliderDragging, setSliderDragging] = useState(false)
  const [seekPreview, setSeekPreview] = useState(0)
  const [playbackRate, setPlaybackRate] = useState(1)
  /** 微信原生全屏（横屏等由系统/Video 处理） */
  const [videoFullscreen, setVideoFullscreen] = useState(false)
  /** 原生全屏下：点视频区域切换自定义条显隐（须用 cover-view 叠在 video 上） */
  const [nativeFsControlsVisible, setNativeFsControlsVisible] = useState(true)

  const videoCtxRef = useRef<Taro.VideoContext | null>(null)
  /** 全屏进度拖动手势：缓存轨道矩形，避免每帧 query */
  const fsTrackRectRef = useRef<{ left: number; width: number } | null>(null)

  const bindVideoContext = useCallback(() => {
    nextTick(() => {
      const ctx = Taro.createVideoContext(VIDEO_ID)
      videoCtxRef.current = ctx
      try {
        ctx.playbackRate(1)
      } catch {
        /* 忽略 */
      }
    })
  }, [])

  const courseIdParam = useMemo(() => {
    const raw = getCurrentInstance()?.router?.params?.courseId
    return raw ? decodeURIComponent(raw) : ''
  }, [])

  /** 拉取 courseInfo 并写入会话后递增，驱动目录与播放地址 useMemo 刷新 */
  const [courseDetailTick, setCourseDetailTick] = useState(0)
  const [courseInfoReloadTick, setCourseInfoReloadTick] = useState(0)
  const coursePullRefreshPendingRef = useRef(false)

  usePullDownRefresh(() => {
    if (!courseIdParam) {
      void Taro.stopPullDownRefresh()
      return
    }
    coursePullRefreshPendingRef.current = true
    void Taro.showNavigationBarLoading()
    setCourseInfoReloadTick((n) => n + 1)
  })

  const playbackDraft = useMemo(() => {
    if (!courseIdParam) return null
    return getLessonPlaybackDraft(courseIdParam, activeLessonId)
  }, [courseIdParam, activeLessonId, courseDetailTick])

  useEffect(() => {
    if (!courseIdParam) {
      if (coursePullRefreshPendingRef.current) {
        coursePullRefreshPendingRef.current = false
        void Taro.hideNavigationBarLoading()
        void Taro.stopPullDownRefresh()
      }
      return
    }
    const base = getApiBaseUrl()
    if (!base) {
      void Taro.showToast({ title: '未配置接口地址', icon: 'none' })
      if (coursePullRefreshPendingRef.current) {
        coursePullRefreshPendingRef.current = false
        void Taro.hideNavigationBarLoading()
        void Taro.stopPullDownRefresh()
      }
      return
    }
    let cancelled = false
    void (async () => {
      try {
        const res = await fetchCourseCourseInfo(courseIdParam)
        const raw = pickCourseInfoObject(res.data)
        if (!raw || typeof raw !== 'object') throw new Error('暂无课程数据')
        const vm = courseInfoToViewModel(raw)
        const lessonDrafts: Record<string, CourseDetailLessonDraft> = {}
        for (const row of vm.chapters) {
          if (row.hlsVideoUrl) {
            lessonDrafts[row.id] = { title: row.title, hlsVideoUrl: row.hlsVideoUrl }
          }
        }
        setCourseDetailSession({
          courseId: courseIdParam,
          title: vm.title,
          isPurchased: vm.isPurchased,
          salePrice: vm.salePrice,
          contactInfo: vm.contactInfo,
          catalog: vm.chapters.map((r) => ({ id: r.id, catalogLine: r.catalogLine })),
          lessonDrafts,
        })
        if (!cancelled) setCourseDetailTick((t) => t + 1)
      } catch {
        if (!cancelled) void Taro.showToast({ title: '课程目录加载失败', icon: 'none' })
      } finally {
        if (!cancelled && coursePullRefreshPendingRef.current) {
          coursePullRefreshPendingRef.current = false
          void Taro.hideNavigationBarLoading()
          void Taro.stopPullDownRefresh()
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [courseIdParam, courseInfoReloadTick])

  const videoSrc = useMemo(
    () => playbackDraft?.hlsVideoUrl || LESSON_DEMO_VIDEO_SRC,
    [playbackDraft],
  )

  const catalogRows = useMemo(() => {
    if (courseIdParam) {
      const s = getCourseDetailSession(courseIdParam)
      if (s?.catalog?.length) return s.catalog
    }
    return OFFICIAL_LESSONS.map((row) => ({ id: row.id, catalogLine: row.catalogLine }))
  }, [courseIdParam, courseDetailTick])

  const courseListTitle = useMemo(() => {
    if (courseIdParam) {
      const s = getCourseDetailSession(courseIdParam)
      if (s?.title) return s.title
    }
    return '课程'
  }, [courseIdParam, courseDetailTick])

  /** 无 courseId 时为演示进播放页，不拦截；有 courseId 时以详情内存会话为准，未命中会话视为未购买 */
  const isCoursePurchased = useMemo(() => {
    if (!courseIdParam) return true
    const s = getCourseDetailSession(courseIdParam)
    return s?.isPurchased === true
  }, [courseIdParam, courseDetailTick])

  useEffect(() => {
    setCurrentTime(0)
    setDuration(0)
    setPlaying(false)
    setSliderDragging(false)
    setSeekPreview(0)
    setPlaybackRate(1)
    setVideoFullscreen(false)
    setNativeFsControlsVisible(true)
    fsTrackRectRef.current = null
    bindVideoContext()
  }, [activeLessonId, bindVideoContext])

  const currentLesson = useMemo((): OfficialLessonRow => {
    const from = getOfficialLessonById(activeLessonId)
    if (from) return from
    if (playbackDraft) {
      return {
        id: activeLessonId,
        episode: 1,
        title: playbackDraft.title,
        meta: '',
        catalogLine: playbackDraft.title,
        hlsVideoUrl: playbackDraft.hlsVideoUrl,
      }
    }
    return OFFICIAL_LESSONS[0]
  }, [activeLessonId, playbackDraft])

  const sliderMax = duration > 0 ? duration : 1
  const sliderValue = sliderDragging ? seekPreview : currentTime

  const togglePlay = () => {
    const ctx = videoCtxRef.current
    if (!ctx) return
    if (playing) ctx.pause()
    else ctx.play()
  }

  const handleSeekComplete = (sec: number) => {
    const ctx = videoCtxRef.current
    if (!ctx) return
    const t = Math.max(0, Math.min(sec, duration || sec))
    ctx.seek(t)
    setCurrentTime(t)
    setSeekPreview(t)
    setSliderDragging(false)
  }

  const requestNativeFullscreen = useCallback(() => {
    setNativeFsControlsVisible(false)
    const ctx = videoCtxRef.current as unknown as {
      requestFullScreen?: (opts?: { direction?: number }) => void
    } | null
    try {
      ctx?.requestFullScreen?.({ direction: 90 })
    } catch {
      Taro.showToast({ title: '无法进入全屏', icon: 'none' })
    }
  }, [])

  const exitNativeFullscreen = useCallback(() => {
    const ctx = videoCtxRef.current as unknown as { exitFullScreen?: () => void } | null
    try {
      ctx?.exitFullScreen?.()
    } catch {
      /* 忽略 */
    }
  }, [])

  const toggleNativeFsControls = useCallback(() => {
    if (!videoFullscreen) return
    setNativeFsControlsVisible((v) => !v)
  }, [videoFullscreen])

  const skipSeconds = (delta: number) => {
    const ctx = videoCtxRef.current
    if (!ctx) return
    const base = sliderDragging ? seekPreview : currentTime
    const max = duration > 0 ? duration : base + Math.abs(delta)
    const next = Math.max(0, Math.min(base + delta, max))
    ctx.seek(next)
    setCurrentTime(next)
    setSeekPreview(next)
    setSliderDragging(false)
  }

  const showPortraitCenterPlay = !videoFullscreen && !playing
  const showPortraitBottomBar = !videoFullscreen

  const showFsTapLayer = videoFullscreen
  const showFsCenterPlay = videoFullscreen && !playing && nativeFsControlsVisible
  const showFsBottomBar = videoFullscreen && nativeFsControlsVisible

  const fsProgressRatio =
    duration > 0 ? clamp((sliderDragging ? seekPreview : currentTime) / duration, 0, 1) : 0
  const fsPlayedPct = `${Math.round(fsProgressRatio * 1000) / 10}%`

  const openPlaybackRateSheet = () => {
    Taro.showActionSheet({
      itemList: PLAYBACK_RATE_OPTIONS.map((r) => (r === 1 ? '1.0 倍（正常）' : `${r} 倍`)),
      success: (res) => {
        const rate = PLAYBACK_RATE_OPTIONS[res.tapIndex]
        if (rate == null) return
        try {
          videoCtxRef.current?.playbackRate(rate)
          setPlaybackRate(rate)
        } catch {
          Taro.showToast({ title: '当前环境不支持该倍速', icon: 'none' })
        }
      },
    })
  }

  const handleFsTrackTouchStart = (e: any) => {
    if (duration <= 0) return
    const touch = e.touches?.[0]
    if (!touch) return
    Taro.createSelectorQuery()
      .select(`#${FS_PROGRESS_TRACK_ID}`)
      .boundingClientRect()
      .exec((res) => {
        const raw = res[0]
        const rect = Array.isArray(raw) ? raw[0] : raw
        if (!rect || typeof rect.width !== 'number' || rect.width <= 0) return
        fsTrackRectRef.current = { left: rect.left, width: rect.width }
        setSliderDragging(true)
        const ratio = clamp((touch.clientX - rect.left) / rect.width, 0, 1)
        setSeekPreview(ratio * duration)
      })
  }

  const handleFsTrackTouchMove = (e: any) => {
    const rect = fsTrackRectRef.current
    if (!rect || duration <= 0) return
    const touch = e.touches?.[0]
    if (!touch) return
    const ratio = clamp((touch.clientX - rect.left) / rect.width, 0, 1)
    setSeekPreview(ratio * duration)
  }

  const handleFsTrackTouchEnd = (e: any) => {
    const rect = fsTrackRectRef.current
    fsTrackRectRef.current = null
    const touch = e.changedTouches?.[0] ?? e.touches?.[0]
    if (!rect || !touch || duration <= 0) {
      setSliderDragging(false)
      return
    }
    const ratio = clamp((touch.clientX - rect.left) / rect.width, 0, 1)
    handleSeekComplete(ratio * duration)
  }

  const handleFsTrackTouchCancel = () => {
    fsTrackRectRef.current = null
    setSliderDragging(false)
  }

  return (
    <View className='box-border flex h-screen w-full flex-col overflow-hidden bg-white'>
      <View
        className='relative box-border w-full shrink-0 overflow-hidden bg-[#1a1a1a]'
        style={{ height: '35vh' }}
      >
        {currentLesson ? (
          <View className='relative box-border h-full w-full'>
            <Video
              id={VIDEO_ID}
              key={activeLessonId}
              className='block h-full w-full'
              src={videoSrc}
              title={currentLesson.title}
              direction={90}
              enableAutoRotation
              controls={false}
              showCenterPlayBtn={false}
              showProgress={false}
              showFullscreenBtn={false}
              showPlayBtn={false}
              objectFit='contain'
              enableProgressGesture={false}
              onLoadedMetaData={(e) => {
                const d = e.detail?.duration
                if (typeof d === 'number' && d > 0) setDuration(d)
              }}
              onTimeUpdate={(e) => {
                if (sliderDragging) return
                const t = e.detail?.currentTime
                if (typeof t === 'number') setCurrentTime(t)
              }}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              onFullScreenChange={(e) => {
                const fs = e.detail?.fullScreen
                const on = fs === true || fs === 1
                setVideoFullscreen(on)
                if (!on) {
                  setNativeFsControlsVisible(true)
                  fsTrackRectRef.current = null
                  setSliderDragging(false)
                }
              }}
            >
              {showFsTapLayer ? (
                <CoverView
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: 5,
                  }}
                  onClick={toggleNativeFsControls}
                />
              ) : null}

              {showFsCenterPlay ? (
                <CoverView
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: 6,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onClick={togglePlay}
                >
                  <CoverView
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '20px',
                      backgroundColor: 'rgba(0,0,0,0.45)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CoverImage
                      src={INDEX_PAGE_IMAGES.playIcon}
                      style={{ width: '18px', height: '18px', marginLeft: '2px' }}
                    />
                  </CoverView>
                </CoverView>
              ) : null}

              {showFsBottomBar ? (
                <CoverView
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    zIndex: 10,
                    paddingLeft: '10px',
                    paddingRight: '10px',
                    paddingBottom: '8px',
                    paddingTop: '10px',
                    backgroundColor: 'rgba(0,0,0,0.62)',
                  }}
                >
                  <CoverView
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '8px',
                    }}
                  >
                    <CoverView
                      style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
                      onClick={() => skipSeconds(-10)}
                    >
                      <CoverView style={{ fontSize: '11px', color: 'rgba(255,255,255,0.95)', fontWeight: '500' }}>
                        后退10秒
                      </CoverView>
                    </CoverView>
                    <CoverView
                      style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
                      onClick={() => skipSeconds(10)}
                    >
                      <CoverView style={{ fontSize: '11px', color: 'rgba(255,255,255,0.95)', fontWeight: '500' }}>
                        前进10秒
                      </CoverView>
                    </CoverView>
                    <CoverView onClick={openPlaybackRateSheet}>
                      <CoverView style={{ fontSize: '11px', color: 'rgba(255,255,255,0.95)', fontWeight: '500' }}>
                        {playbackRate === 1 ? '倍速' : `${playbackRate}x`}
                      </CoverView>
                    </CoverView>
                  </CoverView>

                  <CoverView
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      width: '100%',
                    }}
                  >
                    <CoverView
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '16px',
                        backgroundColor: 'rgba(0,0,0,0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '6px',
                      }}
                      onClick={togglePlay}
                    >
                      {playing ? (
                        <CoverPauseBars />
                      ) : (
                        <CoverImage
                          src={INDEX_PAGE_IMAGES.playIcon}
                          style={{ width: '14px', height: '14px', marginLeft: '2px' }}
                        />
                      )}
                    </CoverView>

                    <CoverView
                      style={{
                        width: '38px',
                        marginRight: '6px',
                        textAlign: 'right',
                        fontSize: '11px',
                        color: 'rgba(255,255,255,0.95)',
                        fontWeight: '500',
                      }}
                    >
                      {formatTime(sliderDragging ? seekPreview : currentTime)}
                    </CoverView>

                    <CoverView
                      id={FS_PROGRESS_TRACK_ID}
                      style={{
                        flex: 1,
                        height: '16px',
                        marginRight: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        position: 'relative',
                      }}
                      onTouchStart={handleFsTrackTouchStart}
                      onTouchMove={handleFsTrackTouchMove}
                      onTouchEnd={handleFsTrackTouchEnd}
                      onTouchCancel={handleFsTrackTouchCancel}
                    >
                      <CoverView
                        style={{
                          position: 'absolute',
                          left: 0,
                          right: 0,
                          top: '7px',
                          height: '3px',
                          borderRadius: '2px',
                          backgroundColor: 'rgba(255,255,255,0.22)',
                        }}
                      />
                      <CoverView
                        style={{
                          position: 'absolute',
                          left: 0,
                          top: '7px',
                          height: '3px',
                          width: fsPlayedPct,
                          borderRadius: '2px',
                          backgroundColor: ORANGE,
                        }}
                      />
                      <CoverView
                        style={{
                          position: 'absolute',
                          left: fsPlayedPct,
                          marginLeft: '-7px',
                          top: '4px',
                          width: '14px',
                          height: '14px',
                          borderRadius: '7px',
                          backgroundColor: '#ffffff',
                        }}
                      />
                    </CoverView>

                    <CoverView
                      style={{
                        width: '38px',
                        marginRight: '6px',
                        fontSize: '11px',
                        color: 'rgba(255,255,255,0.75)',
                        fontWeight: '500',
                      }}
                    >
                      {formatTime(duration)}
                    </CoverView>

                    <CoverView
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '16px',
                        backgroundColor: 'rgba(0,0,0,0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      onClick={exitNativeFullscreen}
                    >
                      <CoverShrinkIcon />
                    </CoverView>
                  </CoverView>
                </CoverView>
              ) : null}
            </Video>

            {showPortraitCenterPlay ? (
              <View
                className='absolute left-0 top-0 z-[6] flex h-full w-full items-center justify-center'
                onClick={togglePlay}
              >
                <View className='box-border flex h-10 w-10 items-center justify-center rounded-full bg-black/45'>
                  <Image
                    className='ml-px shrink-0'
                    src={INDEX_PAGE_IMAGES.playIcon}
                    mode='aspectFit'
                    style={{ width: '18px', height: '18px' }}
                  />
                </View>
              </View>
            ) : null}

            {showPortraitBottomBar ? (
              <View
                className='absolute bottom-0 left-0 right-0 z-10 box-border flex flex-col gap-[4px] px-[10px] pb-[8px] pt-[10px]'
                style={{
                  background:
                    'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.72) 100%)',
                }}
              >
                <View className='box-border flex w-full flex-row items-center justify-between'>
                  <View className='box-border flex flex-row items-center gap-[14px]'>
                    <View onClick={() => skipSeconds(-10)}>
                      <Text className='text-[11px] font-medium leading-none text-white/95'>后退10秒</Text>
                    </View>
                    <View onClick={() => skipSeconds(10)}>
                      <Text className='text-[11px] font-medium leading-none text-white/95'>前进10秒</Text>
                    </View>
                  </View>
                  <View onClick={openPlaybackRateSheet}>
                    <Text className='text-[11px] font-medium leading-none text-white/95'>
                      {playbackRate === 1 ? '倍速' : `${playbackRate}x`}
                    </Text>
                  </View>
                </View>

                <View className='box-border flex w-full flex-row items-center gap-[6px]'>
                  <View
                    className='box-border flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/35'
                    onClick={togglePlay}
                  >
                    {playing ? (
                      <PauseBarsIcon />
                    ) : (
                      <Image
                        className='ml-px shrink-0'
                        src={INDEX_PAGE_IMAGES.playIcon}
                        mode='aspectFit'
                        style={{ width: '14px', height: '14px' }}
                      />
                    )}
                  </View>
                  <Text className='w-[38px] shrink-0 text-right text-[11px] font-medium tabular-nums leading-none text-white/95'>
                    {formatTime(sliderDragging ? seekPreview : currentTime)}
                  </Text>
                  <Slider
                    className='box-border min-w-0 flex-1'
                    value={sliderValue}
                    min={0}
                    max={sliderMax}
                    step={0.5}
                    activeColor={ORANGE}
                    backgroundColor='rgba(255,255,255,0.22)'
                    blockColor='#fff'
                    blockSize={14}
                    onChanging={(e) => {
                      setSliderDragging(true)
                      const v = Number(e.detail?.value)
                      if (Number.isFinite(v)) setSeekPreview(v)
                    }}
                    onChange={(e) => {
                      const v = Number(e.detail?.value)
                      if (Number.isFinite(v)) handleSeekComplete(v)
                    }}
                  />
                  <Text className='w-[38px] shrink-0 text-[11px] font-medium tabular-nums leading-none text-white/75'>
                    {formatTime(duration)}
                  </Text>
                  <View
                    className='box-border flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/30'
                    onClick={requestNativeFullscreen}
                  >
                    <FullscreenCornersIcon />
                  </View>
                </View>
              </View>
            ) : null}
          </View>
        ) : null}
      </View>

      <ScrollView
        scrollY
        enhanced
        showScrollbar={false}
        className='box-border min-h-0 w-full flex-1'
        style={{ flex: 1, height: 0 }}
      >
        <View className='box-border w-full px-[16px] pb-[24px]'>
          <View className='box-border flex w-full flex-col items-center pt-[12px]'>
            <Text className='text-[17px] font-bold leading-none text-[#2c2c3c]'>目录</Text>
            <View
              className='mt-[6px] h-[3px] w-[24px] shrink-0 rounded-[6px]'
              style={{ backgroundColor: ORANGE }}
            />
          </View>
          <View className='mt-[10px] box-border h-px w-full bg-[#E4E8EB]' />

          <View className='mt-[16px] box-border flex w-full flex-row items-start justify-between gap-[12px]'>
            <Text className='min-w-0 flex-1 text-[18px] font-bold leading-snug text-[#2c2c3c]'>
              {courseListTitle}
            </Text>
            <Text className='shrink-0 text-[15px] font-normal leading-none text-[#a6a7af]'>
              共{catalogRows.length}节
            </Text>
          </View>

          <Text className='mt-[12px] block text-[15px] font-bold leading-none text-[#2c2c3c]'>目录</Text>

          <View className='mt-[16px] box-border flex w-full flex-col gap-[12px]'>
            {catalogRows.map((row) => {
              const active = String(row.id) === String(activeLessonId)
              return (
                <View
                  key={row.id}
                  className={`box-border w-full rounded-[8px] border border-solid p-[16px] ${
                    active ? 'border-[#ff5730]' : 'border-[#E4E8EB]'
                  }`}
                  onClick={() => {
                    if (!isCoursePurchased) {
                      void Taro.showModal({
                        title: '提示',
                        content: '您尚未购买该课程，是否前往购买？',
                        confirmText: '去购买',
                        cancelText: '取消',
                        success: (res) => {
                          if (res.confirm) {
                            const s = getCourseDetailSession(courseIdParam)
                            openPurchase({
                              priceAmount: s?.salePrice,
                              courseId: courseIdParam,
                              contactInfo: s?.contactInfo,
                            })
                          }
                        },
                      })
                      return
                    }
                    setActiveLessonId(row.id)
                  }}
                >
                  <Text
                    className={`block text-[15px] font-normal leading-snug ${
                      active ? 'text-[#ff5730]' : 'text-[#2c2c3c]'
                    }`}
                    numberOfLines={2}
                  >
                    {row.catalogLine}
                  </Text>
                </View>
              )
            })}
          </View>
        </View>
      </ScrollView>
      {purchaseModal}
    </View>
  )
}

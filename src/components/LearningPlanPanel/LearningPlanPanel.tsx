import { Image, Text, View } from '@tarojs/components'
import type { ITouchEvent } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useDidShow } from '@tarojs/plugin-framework-react/dist/runtime'
import type { FC } from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'

import { CommonCover } from '@/components/CommonCover/CommonCover'
import {
  fetchStudyPlanDates,
  formatStudyPlanDateKey,
  getMonthDateRangeISO,
  parseStudyPlanDateKeys,
} from '@/services/studyPlanDates'
import {
  fetchUserStudyPlan,
  formatTodayPlanTime,
  formatWeekPlanStartLine,
  parseUserStudyPlanPayload,
  type UserStudyPlanRow,
} from '@/services/userStudyPlan'
import { INDEX_PAGE_IMAGES } from '@/constants/indexImages'
import { navigateToLessonPlay } from '@/utils/navigateLessonPlay'
import { navigateToPlanCourseDetail } from '@/utils/navigatePlanCourseDetail'
import { useCoursePurchaseModal } from '@/hooks/useCoursePurchaseModal'

const TODAY_ICON_SRC = INDEX_PAGE_IMAGES.today
const PLAN_DOWN_ICON_SRC = INDEX_PAGE_IMAGES.planDown
const PLAN_TODAY_COURSE_ICON_SRC = INDEX_PAGE_IMAGES.planTodayCourse
const PLAN_WEEK_ICON_SRC = INDEX_PAGE_IMAGES.planWeek
const PLAN_CLOCK_ICON_SRC = INDEX_PAGE_IMAGES.planClock

const WEEKDAY_HEADERS = ['日', '一', '二', '三', '四', '五', '六'] as const
const WEEKDAY_FULL = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'] as const

/** 日历格：含跨月的上下旬 */
type CalCell = { y: number; m: number; d: number }

function getWeeksInMonth(year: number, month1to12: number): CalCell[][] {
  const m0 = month1to12 - 1
  const firstDow = new Date(year, m0, 1).getDay()
  const dim = new Date(year, m0 + 1, 0).getDate()
  const cells: CalCell[] = []
  for (let i = 0; i < firstDow; i++) {
    const dt = new Date(year, m0, 1 - firstDow + i)
    cells.push({ y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() })
  }
  for (let d = 1; d <= dim; d++) cells.push({ y: year, m: month1to12, d })
  while (cells.length % 7 !== 0) {
    const last = cells[cells.length - 1]
    const dt = new Date(last.y, last.m - 1, last.d + 1)
    cells.push({ y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() })
  }
  const rows: CalCell[][] = []
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7))
  return rows
}

/** 包含指定「视图月」中某一天的那一周（用于收起态一行） */
function weekContainingDay(year: number, month1to12: number, dayInMonth: number): CalCell[] {
  const last = new Date(year, month1to12, 0).getDate()
  const d0 = Math.min(Math.max(1, dayInMonth), last)
  const ref = new Date(year, month1to12 - 1, d0)
  const start = new Date(ref)
  start.setDate(ref.getDate() - ref.getDay())
  const row: CalCell[] = []
  for (let i = 0; i < 7; i++) {
    const c = new Date(start)
    c.setDate(start.getDate() + i)
    row.push({ y: c.getFullYear(), m: c.getMonth() + 1, d: c.getDate() })
  }
  return row
}

function todayPlanPurchaseLabel(row: UserStudyPlanRow): string {
  return !!row.is_purchased ? '已购买' : '未购买'
}

/** 已购或免费课可直接进入播放 */
function todayPlanCanOpenLesson(row: UserStudyPlanRow): boolean {
  return !!row.is_purchased
}

type LearningPlanPanelProps = {
  coverSrc: string
  /** 首页下拉刷新「学习计划」Tab 时递增，触发重新拉取日历与当日计划 */
  pullRefreshTick?: number
}

function todayParts() {
  const n = new Date()
  return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate() }
}

/** 在视图月内钳制日（避免 3/31 → 2 月无效） */
function clampDayInMonth(y: number, m: number, day: number) {
  const dim = new Date(y, m, 0).getDate()
  return Math.min(Math.max(1, day), dim)
}

function shiftCalendarMonth(y: number, m: number, delta: -1 | 1) {
  const d = new Date(y, m - 1 + delta, 1)
  return { y: d.getFullYear(), m: d.getMonth() + 1 }
}

const SWIPE_MONTH_THRESHOLD_PX = 48

/** 首页「学习计划」未登录时不应 `navigateTo` 登录页，由底部条引导 */
const AUTH_ERR_NO_LOGIN_NAV = { authRedirectOnMissingToken: false as const }

export const LearningPlanPanel: FC<LearningPlanPanelProps> = ({ coverSrc, pullRefreshTick }) => {
  const { openPurchase, purchaseModal } = useCoursePurchaseModal()
  const [year, setYear] = useState(() => todayParts().y)
  const [month, setMonth] = useState(() => todayParts().m)
  const [selectedDay, setSelectedDay] = useState(() => todayParts().d)
  const [calendarExpanded, setCalendarExpanded] = useState(true)
  const calendarTouchStartRef = useRef<{ x: number; y: number } | null>(null)
  /** 识别为滑月后忽略紧随的 tap，避免误改选中日期 */
  const swallowNextCalendarTapRef = useRef(false)
  /** 避免快速换月时旧请求覆盖新数据 */
  const studyPlanFetchGenRef = useRef(0)
  const userStudyPlanFetchGenRef = useRef(0)

  const [studyPlanDateKeys, setStudyPlanDateKeys] = useState<Set<string>>(() => new Set())
  const [todayPlanList, setTodayPlanList] = useState<UserStudyPlanRow[]>([])
  const [weekPlanList, setWeekPlanList] = useState<UserStudyPlanRow[]>([])
  /** 从登录页返回等场景下重新拉数 */
  const [pageShowTick, setPageShowTick] = useState(0)

  useDidShow(() => {
    setPageShowTick((n) => n + 1)
  })

  const calendarRows = useMemo(() => {
    if (!calendarExpanded) return [weekContainingDay(year, month, selectedDay)]
    return getWeeksInMonth(year, month)
  }, [calendarExpanded, year, month, selectedDay])

  /** 当前日历「视图月」变化时拉取该月有课日期，用于日期格下划线标识 */
  useEffect(() => {
    const { start_date, end_date } = getMonthDateRangeISO(year, month)
    const gen = ++studyPlanFetchGenRef.current
    void (async () => {
      try {
        const res = await fetchStudyPlanDates({ start_date, end_date }, AUTH_ERR_NO_LOGIN_NAV)
        if (gen !== studyPlanFetchGenRef.current) return
        const keys = parseStudyPlanDateKeys(res.data)
        setStudyPlanDateKeys(keys)
      } catch (e) {
        if (gen !== studyPlanFetchGenRef.current) return
        setStudyPlanDateKeys(new Set())
      }
    })()
  }, [year, month, pageShowTick])

  /** 选中自然日（年/月/日）变化时拉取当日学习计划 */
  useEffect(() => {
    const gen = ++userStudyPlanFetchGenRef.current
    void (async () => {
      try {
        const res = await fetchUserStudyPlan(
          {
            page: 1,
            pageSize: 10,
            year,
            month,
            day: selectedDay,
          },
          AUTH_ERR_NO_LOGIN_NAV,
        )
        if (gen !== userStudyPlanFetchGenRef.current) return
        const parsed = parseUserStudyPlanPayload(res.data)
        setTodayPlanList(parsed.today_plan_result)
        setWeekPlanList(parsed.week_plan_result)
      } catch {
        if (gen !== userStudyPlanFetchGenRef.current) return
        setTodayPlanList([])
        setWeekPlanList([])
      }
    })()
  }, [year, month, selectedDay, pageShowTick])

  /** 首页「学习计划」Tab 下拉刷新 */
  useEffect(() => {
    if (pullRefreshTick === undefined || pullRefreshTick < 1) return
    let cancelled = false
    void (async () => {
      try {
        const { start_date, end_date } = getMonthDateRangeISO(year, month)
        const [datesRes, planRes] = await Promise.all([
          fetchStudyPlanDates({ start_date, end_date }, AUTH_ERR_NO_LOGIN_NAV),
          fetchUserStudyPlan(
            {
              page: 1,
              pageSize: 10,
              year,
              month,
              day: selectedDay,
            },
            AUTH_ERR_NO_LOGIN_NAV,
          ),
        ])
        if (cancelled) return
        const keys = parseStudyPlanDateKeys(datesRes.data)
        setStudyPlanDateKeys(keys)
        const parsed = parseUserStudyPlanPayload(planRes.data)
        setTodayPlanList(parsed.today_plan_result)
        setWeekPlanList(parsed.week_plan_result)
      } catch {
        if (!cancelled) {
          setStudyPlanDateKeys(new Set())
          setTodayPlanList([])
          setWeekPlanList([])
        }
      } finally {
        void Taro.hideNavigationBarLoading()
        void Taro.stopPullDownRefresh()
      }
    })()
    return () => {
      cancelled = true
    }
  }, [pullRefreshTick])

  const weekdayFull = useMemo(() => {
    const d = new Date(year, month - 1, selectedDay)
    return WEEKDAY_FULL[d.getDay()]
  }, [year, month, selectedDay])

  const headerDateStr = `${String(month).padStart(2, '0')}.${year}`

  const handleBackToday = () => {
    const now = new Date()
    setYear(now.getFullYear())
    setMonth(now.getMonth() + 1)
    setSelectedDay(now.getDate())
  }

  /**
   * 从右往左滑（手指向左、dx 为负）→ 下一月；从左往右滑 → 上一月。
   * 与常见「时间向前」手势一致；以水平位移为主，避免与纵向滚动抢手势。
   */
  const handleCalendarTouchStart = (e: ITouchEvent) => {
    swallowNextCalendarTapRef.current = false
    const t = e.touches?.[0]
    if (!t) return
    calendarTouchStartRef.current = { x: t.clientX, y: t.clientY }
  }

  const handleCalendarTouchEnd = (e: ITouchEvent) => {
    const start = calendarTouchStartRef.current
    calendarTouchStartRef.current = null
    const t = e.changedTouches?.[0]
    if (!start || !t) return
    const dx = t.clientX - start.x
    const dy = t.clientY - start.y
    if (Math.abs(dx) < SWIPE_MONTH_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) return
    swallowNextCalendarTapRef.current = true
    if (dx < 0) {
      const { y: ny, m: nm } = shiftCalendarMonth(year, month, 1)
      setYear(ny)
      setMonth(nm)
      setSelectedDay((d) => clampDayInMonth(ny, nm, d))
    } else {
      const { y: ny, m: nm } = shiftCalendarMonth(year, month, -1)
      setYear(ny)
      setMonth(nm)
      setSelectedDay((d) => clampDayInMonth(ny, nm, d))
    }
  }

  return (
    <View className='mt-[16px] box-border w-full pb-[8px]'>
      <View className='box-border flex w-full flex-row items-end gap-[10px]'>
        <Text className='shrink-0 text-[40px] font-bold leading-none text-[#2c2c3c]'>{selectedDay}</Text>
        <View className='box-border flex min-w-0 flex-1 flex-col items-start'>
          <Text className='text-[15px] font-medium leading-none text-[#2c2c3c]'>{weekdayFull}</Text>
          <View className='mt-[4px] box-border flex min-w-0 flex-row flex-wrap items-center gap-[12px]'>
            <Text className='text-[15px] font-normal leading-none text-[#2c2c3c]'>{headerDateStr}</Text>
            <View
              className='box-border flex shrink-0 flex-row items-center gap-[6px]'
              onClick={handleBackToday}
            >
              <Image
                className='shrink-0'
                src={TODAY_ICON_SRC}
                mode='widthFix'
                style={{ width: '18px', height: '18px' }}
              />
              <Text className='text-[15px] font-normal leading-none text-[#2c2c3c]'>回今日</Text>
            </View>
          </View>
        </View>
      </View>

      <View className='mt-[16px] box-border flex w-full flex-row items-center gap-[4px]'>
        <Text className='text-[15px] font-medium leading-none text-[#2c2c3c]'>
          {year}年{String(month).padStart(2, '0')}月
        </Text>
        <View
          className='box-border flex shrink-0 flex-row items-center p-[2px]'
          onClick={() => setCalendarExpanded((v) => !v)}
        >
          <Image
            className={`shrink-0 ${calendarExpanded ? '' : 'rotate-180'}`}
            src={PLAN_DOWN_ICON_SRC}
            mode='aspectFit'
            style={{ width: '16px', height: '16px' }}
          />
        </View>
      </View>

      <View
        className='mt-[12px] box-border w-full'
        onTouchStart={handleCalendarTouchStart}
        onTouchEnd={handleCalendarTouchEnd}
        onTouchCancel={() => {
          calendarTouchStartRef.current = null
        }}
      >
        <View className='box-border flex w-full flex-row'>
          {WEEKDAY_HEADERS.map((d) => (
            <View key={d} className='box-border flex min-w-0 flex-1 flex-col items-center py-[6px]'>
              <Text className='text-[15px] font-semibold leading-none text-[#2c2c3c]'>{d}</Text>
            </View>
          ))}
        </View>
        {calendarRows.map((row, ri) => (
          <View key={`r-${ri}`} className='box-border flex w-full flex-row'>
            {row.map((cell, ci) => {
              const inViewMonth = cell.y === year && cell.m === month
              const isSel = cell.y === year && cell.m === month && cell.d === selectedDay
              const dateKey = formatStudyPlanDateKey(cell.y, cell.m, cell.d)
              const hasStudy = studyPlanDateKeys.has(dateKey)
              const numCls = !inViewMonth
                ? 'text-[14px] font-normal leading-none text-[#a6a7af]'
                : isSel
                  ? 'text-[14px] font-medium leading-none text-[#ff5730]'
                  : 'text-[14px] font-normal leading-none text-[#2c2c3c]'
              return (
                <View
                  key={`c-${ri}-${ci}`}
                  className='box-border flex min-w-0 flex-1 flex-col items-center py-[8px]'
                  onClick={() => {
                    if (swallowNextCalendarTapRef.current) {
                      swallowNextCalendarTapRef.current = false
                      return
                    }
                    setYear(cell.y)
                    setMonth(cell.m)
                    setSelectedDay(cell.d)
                  }}
                >
                  <View className='box-border flex flex-col items-center'>
                    <Text className={numCls}>{cell.d}</Text>
                    {hasStudy ? (
                      <View
                        className='mt-[4px] h-[2px] w-[8px] shrink-0 rounded-[1px] bg-[#ff5730]'
                        style={{ minWidth: '12px' }}
                      />
                    ) : null}
                  </View>
                </View>
              )
            })}
          </View>
        ))}
      </View>

      <View className='mt-[24px] box-border w-full'>
        <Image
          className='block shrink-0'
          src={PLAN_TODAY_COURSE_ICON_SRC}
          mode='aspectFit'
          style={{ width: '60px', height: '23px' }}
        />
        <View className='mt-[16px] box-border flex w-full flex-col gap-[20px]'>
          {todayPlanList.length === 0 ? (
            <View className='box-border flex w-full flex-row items-center gap-[8px]'>
              <Image
                className='shrink-0'
                src={PLAN_CLOCK_ICON_SRC}
                mode='aspectFit'
                style={{ width: '16px', height: '16px' }}
              />
              <Text className='text-[13px] font-normal leading-normal text-[#2c2c3c]'>今日暂无课程安排</Text>
            </View>
          ) : (
            todayPlanList.map((row) => (
              <View
                key={row.id}
                className='box-border flex w-full min-w-0 flex-row items-stretch'
                onClick={() => {
                  if (!todayPlanCanOpenLesson(row)) {
                    void Taro.showModal({
                      title: '提示',
                      content: '您尚未购买该课程，是否前往购买？',
                      confirmText: '去购买',
                      cancelText: '取消',
                      success: (res) => {
                        if (res.confirm)
                          openPurchase({
                            courseId: row.course_id,
                            priceAmount: row.sale_price,
                            contactInfo: row.contact_info,
                          })
                      },
                    })
                    return
                  }
                  navigateToLessonPlay(String(row.type_id), String(row.course_id))
                }}
              >
                <View className='box-border flex w-[52px] shrink-0 flex-col items-center'>
                  <Text className='text-[15px] font-bold leading-none text-[#2c2c3c]'>
                    {formatTodayPlanTime(row)}
                  </Text>
                  <Text className='mt-[4px] text-[11px] font-normal leading-none text-[#a6a7af]'>
                    {todayPlanPurchaseLabel(row)}
                  </Text>
                </View>
                <View className='mx-[12px] w-px shrink-0 self-stretch bg-[#E4E8EB]' />
                <View className='box-border flex min-w-0 flex-1 flex-col justify-center'>
                  <Text className='text-[14px] font-normal leading-snug text-[#2c2c3c]' numberOfLines={2}>
                    {row.title}
                  </Text>
                  <Text className='mt-[4px] text-[12px] font-normal leading-normal text-[#a6a7af]' numberOfLines={1}>
                    {row.description?.trim() ? row.description : '\u00a0'}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>
      </View>

      <View className='mt-[28px] box-border w-full'>
        <Image
          className='block shrink-0'
          src={PLAN_WEEK_ICON_SRC}
          mode='aspectFit'
          style={{ width: '60px', height: '23px' }}
        />
        <View className='mt-[16px] box-border flex w-full flex-col gap-[12px]'>
          {weekPlanList.length === 0 ? (
            <View className='box-border flex w-full flex-row items-center gap-[8px]'>
              <Image
                className='shrink-0'
                src={PLAN_CLOCK_ICON_SRC}
                mode='aspectFit'
                style={{ width: '16px', height: '16px' }}
              />
              <Text className='text-[13px] font-normal leading-normal text-[#2c2c3c]'>本周暂无计划</Text>
            </View>
          ) : (
            weekPlanList.map((row) => (
              <View key={row.id} className='box-border w-full'>
                <CommonCover
                  coverSrc={row.cover?.trim() ? row.cover : coverSrc}
                  title={row.title}
                  startTime={formatWeekPlanStartLine(row)}
                  intro={row.description?.trim() ? row.description : ' '}
                  onClick={() => navigateToPlanCourseDetail(String(row.course_id))}
                />
              </View>
            ))
          )}
        </View>
      </View>
      {purchaseModal}
    </View>
  )
}

import { Image, View } from '@tarojs/components'
import { useCallback, useRef, useState } from 'react'

import {
  HOME_CAROUSEL,
  HOME_CAROUSEL_CENTER_STEP,
  HOME_CAROUSEL_ITEMS,
} from '@/constants/homeCarousel'

const { cardWidth, cardHeight, sideDrop, sideRotate } = HOME_CAROUSEL
const SWIPE_THRESHOLD = 40

function getRelativeIndex(index: number, current: number, total: number) {
  let diff = index - current
  if (diff > total / 2) diff -= total
  if (diff < -total / 2) diff += total
  return diff
}

function getSlideTransform(relativeIndex: number) {
  const translateX = relativeIndex * HOME_CAROUSEL_CENTER_STEP
  let translateY = 0
  let rotate = 0
  let zIndex = 1
  let opacity = 1

  if (relativeIndex === 0) {
    zIndex = 3
  } else if (relativeIndex === -1) {
    translateY = sideDrop
    rotate = -sideRotate
    zIndex = 2
  } else if (relativeIndex === 1) {
    translateY = sideDrop
    rotate = sideRotate
    zIndex = 2
  } else {
    opacity = 0
    zIndex = 0
  }

  return {
    transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg)`,
    zIndex,
    opacity,
  }
}

export function HomeCoverCarousel() {
  const [current, setCurrent] = useState(0)
  const touchStartX = useRef(0)
  const total = HOME_CAROUSEL_ITEMS.length

  const goTo = useCallback(
    (direction: 1 | -1) => {
      setCurrent((prev) => (prev + direction + total) % total)
    },
    [total],
  )

  const onTouchStart = (e: { touches: { clientX: number }[] }) => {
    touchStartX.current = e.touches[0]?.clientX ?? 0
  }

  const onTouchEnd = (e: { changedTouches: { clientX: number }[] }) => {
    const endX = e.changedTouches[0]?.clientX ?? 0
    const deltaX = endX - touchStartX.current
    if (deltaX <= -SWIPE_THRESHOLD) goTo(1)
    else if (deltaX >= SWIPE_THRESHOLD) goTo(-1)
  }

  return (
    <View
      className='relative box-border w-full'
      style={{ height: `${cardHeight + sideDrop}px` }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {HOME_CAROUSEL_ITEMS.map((item, index) => {
        const relativeIndex = getRelativeIndex(index, current, total)
        if (Math.abs(relativeIndex) > 1) return null

        const slideStyle = getSlideTransform(relativeIndex)

        return (
          <View
            key={item.id}
            className='absolute left-1/2 top-0 box-border origin-center overflow-hidden rounded-[16px] border-2 border-solid border-white bg-[lightgray] transition-[transform,opacity] duration-300 ease-out'
            style={{
              width: `${cardWidth}px`,
              height: `${cardHeight}px`,
              marginLeft: `-${cardWidth / 2}px`,
              ...slideStyle,
            }}
          >
            <Image className='block h-full w-full' src={item.cover} mode='aspectFill' />
          </View>
        )
      })}
    </View>
  )
}

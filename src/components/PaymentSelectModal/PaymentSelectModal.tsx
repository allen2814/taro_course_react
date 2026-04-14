import { Image, Text, View } from '@tarojs/components'
import type { FC } from 'react'
import { useEffect, useState } from 'react'

import { PAY_MODAL_IMAGES } from '@/constants/indexImages'

/** 置为 `true` 时展示下方「支付宝支付」整块 UI（代码保留，当前产品仅微信） */
const SHOW_ALIPAY_PAY_OPTION = false

export type PayMethod = 'alipay' | 'wechat'

type PaymentSelectModalProps = {
  visible: boolean
  onClose: () => void
  onConfirm: (method: PayMethod) => void
  /** 展示价数字部分，如 199 */
  priceAmount?: string
}

function formatCountdown(totalSec: number) {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export const PaymentSelectModal: FC<PaymentSelectModalProps> = ({
  visible,
  onClose,
  onConfirm,
  priceAmount = '199',
}) => {
  const [method, setMethod] = useState<PayMethod>('wechat')
  const [remainingSec, setRemainingSec] = useState(15 * 60)

  useEffect(() => {
    if (!visible) return
    setMethod('wechat')
    let sec = 15 * 60
    setRemainingSec(sec)
    const id = setInterval(() => {
      sec -= 1
      if (sec < 0) sec = 0
      setRemainingSec(sec)
      if (sec <= 0) clearInterval(id)
    }, 1000)
    return () => clearInterval(id)
  }, [visible])

  if (!visible) return null

  return (
    <View
      className='fixed inset-0 z-[100] box-border flex items-center justify-center bg-[rgba(0,0,0,0.45)] px-[27px]'
      catchMove
      onClick={onClose}
    >
      <View
        className='box-border flex h-[284px] w-[321px] flex-col rounded-[12px] bg-white p-[16px]'
        catchMove
        onClick={(e) => {
          e.stopPropagation?.()
        }}
      >
        <View className='box-border flex w-full flex-col items-center'>
          <Text className='text-center text-[17px] font-medium leading-none text-[#2c2c3c]'>选择支付方式</Text>
          <Text className='mt-[16px] text-center text-[13px] font-normal leading-none text-[#a6a7af]'>
            交易剩余时间 {formatCountdown(remainingSec)}
          </Text>
          <View className='mt-[16px] box-border flex flex-row items-baseline justify-center'>
            <Text className='text-[15px] font-medium leading-none text-[#2c2c3c]'>￥</Text>
            <Text className='text-[33px] font-medium leading-none text-[#2c2c3c]'>{priceAmount}</Text>
          </View>
        </View>

        <View className='mt-[12px] box-border flex w-full flex-col gap-[32px]'>
          {SHOW_ALIPAY_PAY_OPTION ? (
            <View
              className='box-border flex w-full flex-row items-center justify-between'
              onClick={() => setMethod('alipay')}
            >
              <View className='box-border flex min-w-0 flex-1 flex-row items-center gap-[5px]'>
                <Image
                  className='shrink-0'
                  src={PAY_MODAL_IMAGES.alipay}
                  mode='aspectFit'
                  style={{ width: '22px', height: '22px' }}
                />
                <Text className='truncate text-[13px] font-normal leading-none text-[#2c2c3c]'>支付宝支付</Text>
              </View>
              <Image
                className='shrink-0'
                src={method === 'alipay' ? PAY_MODAL_IMAGES.selected : PAY_MODAL_IMAGES.unselect}
                mode='aspectFit'
                style={{ width: '18px', height: '18px' }}
              />
            </View>
          ) : null}
          <View
            className='box-border flex w-full flex-row items-center justify-between my-5'
            onClick={() => setMethod('wechat')}
          >
            <View className='box-border flex min-w-0 flex-1 flex-row items-center gap-[5px]'>
              <Image
                className='shrink-0'
                src={PAY_MODAL_IMAGES.wechat}
                mode='aspectFit'
                style={{ width: '22px', height: '22px' }}
              />
              <Text className='truncate text-[13px] font-normal leading-none text-[#2c2c3c]'>微信支付</Text>
            </View>
            <Image
              className='shrink-0'
              src={method === 'wechat' ? PAY_MODAL_IMAGES.selected : PAY_MODAL_IMAGES.unselect}
              mode='aspectFit'
              style={{ width: '18px', height: '18px' }}
            />
          </View>
        </View>

        <View className='mt-[24px] box-border flex w-full flex-row justify-center'>
          <View
            className='box-border rounded-[6px] bg-[#FF5730] px-[28px] pb-[7px] pt-[8px]'
            onClick={() => onConfirm(method)}
          >
            <Text className='text-center text-[15px] font-medium leading-none text-white'>确认支付</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

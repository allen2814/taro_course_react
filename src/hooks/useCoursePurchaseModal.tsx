import Taro from '@tarojs/taro'
import { useCallback, useState } from 'react'

import { PaymentSelectModal, type PayMethod } from '@/components/PaymentSelectModal/PaymentSelectModal'
import { runCourseWechatMiniProgramPay } from '@/services/coursePay'
import { hasAuthToken } from '@/utils/authStorage'
import { HttpError } from '@/utils/httpClient'
import { navigateToWechatLogin } from '@/utils/navigateWechatLogin'

/** 支付弹窗展示用金额文案（元，非负） */
export function formatPriceForPayModal(amount: number | string | undefined): string {
  if (amount === '' || amount == null) return '0'
  const n =
    typeof amount === 'number'
      ? amount
      : Number(String(amount).replace(/[^\d.]/g, ''))
  if (!Number.isFinite(n) || n < 0) return '0'
  const rounded = Math.round(n * 100) / 100
  return Number.isInteger(rounded) ? String(rounded) : String(rounded)
}

export function useCoursePurchaseModal() {
  const [visible, setVisible] = useState(false)
  const [priceAmount, setPriceAmount] = useState('0')
  const [courseIdForPay, setCourseIdForPay] = useState<string | undefined>()

  const openPurchase = useCallback((opts?: { priceAmount?: number | string; courseId?: string | number }) => {
    if (!hasAuthToken()) {
      void navigateToWechatLogin()
      return
    }
    setPriceAmount(formatPriceForPayModal(opts?.priceAmount))
    setCourseIdForPay(opts?.courseId != null && String(opts.courseId).trim() !== '' ? String(opts.courseId) : undefined)
    setVisible(true)
  }, [])

  const closePurchase = useCallback(() => {
    setVisible(false)
  }, [])

  const onPayConfirm = useCallback(
    (method: PayMethod) => {
      void (async () => {
        if (method === 'alipay') {
          setVisible(false)
          void Taro.showToast({ title: '当前仅支持微信支付', icon: 'none' })
          return
        }
        const cid = courseIdForPay?.trim()
        if (!cid) {
          void Taro.showToast({ title: '缺少课程信息，无法发起支付', icon: 'none' })
          return
        }
        setVisible(false)
        void Taro.showLoading({ title: '发起支付...', mask: true })
        try {
          await runCourseWechatMiniProgramPay(cid)
          void Taro.showToast({ title: '支付成功', icon: 'success' })
        } catch (e) {
          const msg =
            e instanceof HttpError
              ? e.message
              : e instanceof Error
                ? e.message
                : '支付失败'
          void Taro.showToast({ title: msg, icon: 'none' })
        } finally {
          void Taro.hideLoading()
        }
      })()
    },
    [courseIdForPay],
  )

  const purchaseModal = (
    <PaymentSelectModal
      visible={visible}
      onClose={closePurchase}
      onConfirm={onPayConfirm}
      priceAmount={priceAmount}
    />
  )

  return { openPurchase, purchaseModal }
}

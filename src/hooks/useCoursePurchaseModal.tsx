import { Canvas, Image, Text, View } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useCallback, useRef, useState } from 'react'
import qrcode from 'qrcode-generator'

import { PaymentSelectModal, type PayMethod } from '@/components/PaymentSelectModal/PaymentSelectModal'
import { runCourseWechatMiniProgramPay } from '@/services/coursePay'
import { hasAuthToken } from '@/utils/authStorage'
import { HttpError } from '@/utils/httpClient'
import { navigateToWechatLogin } from '@/utils/navigateWechatLogin'

const CONTACT_WECHAT_LINK_FALLBACK = ''
const QR_IMAGE_SIZE = 320
const CONTACT_QR_CANVAS_ID = 'contactQrcodeCanvas'
const qrTempFileCache = new Map<string, string>()

function isRecord(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v)
}

function toNonEmptyString(v: unknown): string | undefined {
  if (typeof v !== 'string') return undefined
  const s = v.trim()
  return s ? s : undefined
}

function pickWechatLink(v: unknown): string | undefined {
  const direct = toNonEmptyString(v)
  if (direct) {
    if (direct.startsWith('{')) {
      try {
        return pickWechatLink(JSON.parse(direct) as unknown)
      } catch {
        return undefined
      }
    }
    return direct
  }
  if (!isRecord(v)) return undefined
  if (isRecord(v.contact_info)) return toNonEmptyString(v.contact_info.wechat_link)
  return toNonEmptyString(v.wechat_link)
}

function createQrcodeTempFile(link: string): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const qr = qrcode(0, 'M')
      qr.addData(link)
      qr.make()

      const moduleCount = qr.getModuleCount()
      if (!moduleCount) {
        reject(new Error('二维码生成失败'))
        return
      }

      const size = QR_IMAGE_SIZE
      const cell = size / moduleCount
      const ctx = Taro.createCanvasContext(CONTACT_QR_CANVAS_ID)
      ctx.setFillStyle('#ffffff')
      ctx.fillRect(0, 0, size, size)
      ctx.setFillStyle('#000000')

      for (let row = 0; row < moduleCount; row++) {
        for (let col = 0; col < moduleCount; col++) {
          if (!qr.isDark(row, col)) continue
          const x = Math.round(col * cell)
          const y = Math.round(row * cell)
          const w = Math.ceil((col + 1) * cell) - x
          const h = Math.ceil((row + 1) * cell) - y
          ctx.fillRect(x, y, w, h)
        }
      }

      ctx.draw(false, () => {
        Taro.canvasToTempFilePath({
          canvasId: CONTACT_QR_CANVAS_ID,
          width: size,
          height: size,
          destWidth: size,
          destHeight: size,
          fileType: 'png',
          quality: 1,
          success: (res) => resolve(res.tempFilePath),
          fail: reject,
        })
      })
    } catch (e) {
      reject(e)
    }
  })
}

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

/** 与弹窗逻辑一致：用于判断是否 0 元（不发起微信支付） */
export function parsePriceAmountNumber(amount: number | string | undefined): number {
  if (amount === '' || amount == null) return 0
  const n =
    typeof amount === 'number' ? amount : Number(String(amount).replace(/[^\d.]/g, ''))
  if (!Number.isFinite(n) || n < 0) return 0
  return Math.round(n * 100) / 100
}

export function useCoursePurchaseModal() {
  const [visible, setVisible] = useState(false)
  const [priceAmount, setPriceAmount] = useState('0')
  const [courseIdForPay, setCourseIdForPay] = useState<string | undefined>()
  const [wechatLinkForPay, setWechatLinkForPay] = useState<string | undefined>()
  const [contactVisible, setContactVisible] = useState(false)
  const [contactWechatLink, setContactWechatLink] = useState<string>(CONTACT_WECHAT_LINK_FALLBACK)
  const [contactQrcodeSrc, setContactQrcodeSrc] = useState('')
  const [qrcodeLoading, setQrcodeLoading] = useState(false)
  const contactLoadSeqRef = useRef(0)

  const getCachedQrcodeSrc = useCallback((link?: string) => {
    if (!link) return ''
    return qrTempFileCache.get(link) || ''
  }, [])

  const warmupQrcode = useCallback(async (link?: string) => {
    if (!link) return ''
    const cached = qrTempFileCache.get(link)
    if (cached) return cached
    const tempPath = await createQrcodeTempFile(link)
    if (tempPath) qrTempFileCache.set(link, tempPath)
    return tempPath
  }, [])

  const openContactModal = useCallback((source?: unknown) => {
    const link = pickWechatLink(source) || CONTACT_WECHAT_LINK_FALLBACK
    const seq = ++contactLoadSeqRef.current
    setContactWechatLink(link)
    setContactQrcodeSrc(getCachedQrcodeSrc(link))
    setQrcodeLoading(!!link)
    setContactVisible(true)
    if (!link) return
    Taro.nextTick(() => {
      void warmupQrcode(link)
        .then((src) => {
          if (contactLoadSeqRef.current !== seq || !src) return
          setContactQrcodeSrc(src)
        })
        .finally(() => {
          if (contactLoadSeqRef.current !== seq) return
          setQrcodeLoading(false)
        })
    })
  }, [getCachedQrcodeSrc, warmupQrcode])

  const openPurchase = useCallback(
    (opts?: { priceAmount?: number | string; courseId?: string | number; contactInfo?: unknown }) => {
      if (!hasAuthToken()) {
        void navigateToWechatLogin()
        return
      }
      const yuan = parsePriceAmountNumber(opts?.priceAmount)
      const wechatLink = pickWechatLink(opts?.contactInfo)

      if (yuan <= 0) {
        openContactModal(wechatLink)
        return
      }

      setPriceAmount(formatPriceForPayModal(opts?.priceAmount))
      setCourseIdForPay(
        opts?.courseId != null && String(opts.courseId).trim() !== '' ? String(opts.courseId) : undefined,
      )
      setWechatLinkForPay(wechatLink)
      setVisible(true)
    },
    [openContactModal, warmupQrcode],
  )

  const closePurchase = useCallback(() => {
    setVisible(false)
  }, [])
  const closeContactModal = useCallback(() => {
    setContactVisible(false)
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
          setTimeout(() => openContactModal(wechatLinkForPay), 400)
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
    [courseIdForPay, openContactModal, wechatLinkForPay],
  )

  const purchaseModal = (
    <>
      <PaymentSelectModal
        visible={visible}
        onClose={closePurchase}
        onConfirm={onPayConfirm}
        priceAmount={priceAmount}
      />
      {contactVisible ? (
        <View className='fixed inset-0 z-30000 box-border flex items-center justify-center bg-black/55 px-6'>
          <View className='box-border w-full max-w-[320px] rounded-[12px] bg-white px-5 pb-5 pt-4'>
            <View className='box-border flex w-full flex-row items-center justify-between'>
              <Text className='text-[16px] font-semibold leading-none text-[#2c2c3c]'>添加课程顾问</Text>
              <View className='box-border flex h-7 w-7 items-center justify-center' onClick={closeContactModal}>
                <Text className='text-[20px] font-light leading-none text-[#a6a7af]'>×</Text>
              </View>
            </View>
            <Text className='mt-3 block text-[13px] leading-normal text-[#74788a]'>
              长按二维码，在菜单中选择“识别图中二维码”或“保存图片”。
            </Text>
            <View className='mt-4 box-border flex w-full items-center justify-center rounded-[10px] bg-[#f7f8fa] py-4'>
              {contactWechatLink ? (
                <Image
                  className='h-[100px] w-[100px] rounded-[8px]'
                  src={contactQrcodeSrc}
                  mode='aspectFill'
                  showMenuByLongpress
                />
              ) : (
                <Text className='text-[13px] leading-normal text-[#a6a7af]'>暂无二维码，请联系管理员配置</Text>
              )}
            </View>
            {qrcodeLoading ? (
              <Text className='mt-2 block text-center text-[12px] leading-normal text-[#a6a7af]'>二维码加载中...</Text>
            ) : null}
          </View>
        </View>
      ) : null}
      <Canvas
        canvasId={CONTACT_QR_CANVAS_ID}
        className='pointer-events-none fixed left-[-9999px] top-[-9999px] h-[320px] w-[320px] opacity-0'
      />
    </>
  )

  return { openPurchase, purchaseModal }
}

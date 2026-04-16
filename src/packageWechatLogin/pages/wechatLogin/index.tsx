import { Button, Image, ScrollView, Text, View } from '@tarojs/components'
import { useDidShow } from '@tarojs/plugin-framework-react/dist/runtime'
import Taro from '@tarojs/taro'
import { useCallback, useMemo, useState } from 'react'

import { INDEX_PAGE_IMAGES } from '@/constants/indexImages'
import { navigateToAgreementWebView } from '@/utils/agreementWebView'
import { LoginSilentSkeleton } from '@/components/PageSkeleton/PageSkeleton'
import { isWechatMiniProgramRuntime } from '@/utils/loginEntryPath'
import { navigateBackAfterLoginOrFallbackHome, reLaunchToAppHome } from '@/utils/navigateHome'
import {
  completeWechatLoginWithOpenidAndPhoneFromEvent,
  runSilentWechatLoginOnLoginPageEnter,
  wechatMiniLoginConfig,
  type WechatGetPhoneNumberDetail,
  type WechatMiniProgramLoginOutcome,
} from '@/utils/wechatMiniProgramLoginFlow'

import './index.css'

const IMG_AGREE_CHECKED =
  'http://oss-api-audio.zuidie.net/h5/member/popup/ded578bff76cfb2f9d0ecf85d3a45442.png'

type Phase = 'loading' | 'has_token' | 'need_phone' | 'error'

type AgreementId = 'user' | 'privacy' | 'renew'

const AGREEMENT_LINKS: Record<AgreementId, string> = {
  user: 'https://d.zuidie.net/article/rabbit_u/service/index.html',
  privacy: 'https://d.zuidie.net/article/rabbit_u/policy/index.html',
  renew: 'https://d.zuidie.net/article/rabbit_u/renewal/index.html',
}

const AGREEMENT_TITLES: Record<AgreementId, string> = {
  user: '用户服务协议',
  privacy: '隐私政策',
  renew: '自动续费服务法则',
}

export default function WechatLoginPage() {
  const showWechatLoginButton = useMemo(() => isWechatMiniProgramRuntime(), [])
  const [phase, setPhase] = useState<Phase>(() => (showWechatLoginButton ? 'loading' : 'need_phone'))
  const [errorHint, setErrorHint] = useState('网络异常，请稍后重试')
  const [agreed, setAgreed] = useState(false)
  const [showAgreeConfirm, setShowAgreeConfirm] = useState(false)

  const applySilentResult = useCallback(() => {
    void runSilentWechatLoginOnLoginPageEnter().then((r) => {
      if (r.status === 'has_token') {
        setPhase('has_token')
      } else if (r.status === 'need_phone') {
        setPhase('need_phone')
        setAgreed(false)
      } else {
        setPhase('error')
        const map: Record<string, string> = {
          no_code: '获取微信凭证失败',
          unrecognized_response: '服务返回异常，请稍后重试',
          no_bind_token: '登录返回缺少绑定凭证，请稍后重试',
          token_parse_failed:
            '已返回登录凭证但缺少用户标识，请联系后端对齐 user_id/id 等字段或 JWT 声明',
          request_error: '网络异常，请稍后重试',
          not_weapp: '请在微信小程序中使用',
        }
        setErrorHint(map[r.reason] ?? '请稍后重试')
      }
    })
  }, [])

  useDidShow(() => {
    if (!isWechatMiniProgramRuntime()) return
    setPhase('loading')
    applySilentResult()
  })

  const retrySilent = useCallback(() => {
    setPhase('loading')
    applySilentResult()
  }, [applySilentResult])

  const goHome = useCallback(() => {
    navigateBackAfterLoginOrFallbackHome()
  }, [])

  const cancelLogin = useCallback(() => {
    const pages = Taro.getCurrentPages()
    if (pages.length > 1) {
      void Taro.navigateBack()
      return
    }
    reLaunchToAppHome()
  }, [])

  const toggleAgree = useCallback(() => {
    setAgreed((v) => !v)
  }, [])

  const onAgreementClick = useCallback((id: AgreementId, e?: { stopPropagation?: () => void }) => {
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation()
    const url = AGREEMENT_LINKS[id]
    const title = AGREEMENT_TITLES[id]
    if (Taro.getEnv() === Taro.ENV_TYPE.WEAPP) {
      navigateToAgreementWebView(url, title)
      return
    }
    if (Taro.getEnv() === Taro.ENV_TYPE.WEB && typeof window !== 'undefined') {
      window.open(url, '_self')
      return
    }
    void Taro.setClipboardData({ data: url })
    void Taro.showToast({ title: '链接已复制，请在浏览器打开', icon: 'none' })
  }, [])

  const onMainWxLoginButtonTap = useCallback(() => {
    if (agreed) return
    setShowAgreeConfirm(true)
    void Taro.showToast({ title: '请先阅读并同意协议', icon: 'none', duration: 1500 })
  }, [agreed])

  const onAgreeConfirmNo = useCallback(() => {
    setShowAgreeConfirm(false)
  }, [])

  const applyPhoneLoginResult = useCallback((r: WechatMiniProgramLoginOutcome) => {
    if (r.ok) setPhase('has_token')
  }, [])

  const onPopupAgreeGetPhoneNumber = useCallback((e: { detail?: WechatGetPhoneNumberDetail }) => {
    setAgreed(true)
    setShowAgreeConfirm(false)
    void completeWechatLoginWithOpenidAndPhoneFromEvent(e).then(applyPhoneLoginResult)
  }, [applyPhoneLoginResult])

  const onGetPhoneNumber = useCallback(
    (e: { detail?: WechatGetPhoneNumberDetail }) => {
      void completeWechatLoginWithOpenidAndPhoneFromEvent(e).then(applyPhoneLoginResult)
    },
    [applyPhoneLoginResult],
  )

  const onAgreePrivacyAuthorization = useCallback(() => {
    /* 与 Vue 项目一致：隐私授权回调占位 */
  }, [])

  return (
    <View className='wechat-login-page flex min-h-full flex-col'>
      <View className='flex min-h-0 flex-1 flex-col'>
        <ScrollView scrollY showScrollbar={false} className='login-scroll flex flex-1 flex-col'>
          <Image
            src={INDEX_PAGE_IMAGES.loginBanner}
            className='login-banner w-full shrink-0'
            style={{ height: '269px' }}
            mode='widthFix'
          />

          <View className='login-form login-form--page flex flex-col items-stretch px-4'>
            {showWechatLoginButton ? (
              <View className='wechat-login-actions flex min-h-[200px] flex-1 flex-col items-center justify-center'>
                {phase === 'loading' ? (
                  <View className='flex min-h-[120px] w-full flex-col items-center justify-center'>
                    <LoginSilentSkeleton />
                  </View>
                ) : null}

                {phase === 'has_token' ? (
                  <View className='flex flex-col items-center gap-3 px-6'>
                    <Text className='text-center text-[14px]' style={{ color: '#74788a' }}>
                      已登录
                    </Text>
                    {!wechatMiniLoginConfig.navigateHomeWhenSilentLoginHasToken ? (
                      <View
                        className='box-border flex h-[41px] w-[334px] items-center justify-center rounded-[20.5px] bg-[#FF5730]'
                        onClick={goHome}
                      >
                        <Text className='text-[17px] font-bold leading-none text-white'>进入首页</Text>
                      </View>
                    ) : null}
                  </View>
                ) : null}

                {phase === 'need_phone' ? (
                  <>
                    <Text
                      className='mb-3 px-6 text-center text-[12px] leading-[18px]'
                      style={{ color: '#A6A7AF' }}
                    >
                      请完成手机号授权以完成注册/登录
                    </Text>
                    <Button
                      type='default'
                      hoverClass='opacity-92'
                      className='wechat-login-wx-main-btn box-border flex h-[41px] w-[334px] shrink-0 items-center justify-center rounded-[20.5px]'
                      style={{ backgroundColor: '#FF5730' }}
                      openType={agreed ? wechatMiniLoginConfig.getPhoneNumberButtonOpenType : undefined}
                      onClick={onMainWxLoginButtonTap}
                      onGetPhoneNumber={onGetPhoneNumber}
                      onAgreePrivacyAuthorization={onAgreePrivacyAuthorization}
                    >
                      <Text className='text-[17px] font-bold leading-none text-white'>微信登录</Text>
                    </Button>
                    <View
                      className='mt-[12px] box-border flex h-[41px] w-[334px] shrink-0 items-center justify-center rounded-[20.5px] border border-solid border-[#E4E8EB] bg-white'
                      onClick={cancelLogin}
                    >
                      <Text className='text-[17px] font-medium leading-none text-[#2c2c3c]'>取消登录</Text>
                    </View>
                  </>
                ) : null}

                {phase === 'error' ? (
                  <View className='flex flex-col items-center gap-3 px-6'>
                    <Text className='text-center text-[14px]' style={{ color: '#A6A7AF' }}>
                      {errorHint}
                    </Text>
                    <View
                      className='box-border flex h-[41px] w-[334px] items-center justify-center rounded-[20.5px] bg-[#FF5730]'
                      onClick={retrySilent}
                    >
                      <Text className='text-[17px] font-bold leading-none text-white'>重新验证</Text>
                    </View>
                  </View>
                ) : null}
              </View>
            ) : (
              <View className='wechat-login-hint flex min-h-[200px] flex-1 flex-col items-center justify-center px-6'>
                <Text className='text-center text-[14px] leading-[22px]' style={{ color: '#A6A7AF' }}>
                  请在微信小程序内打开本页面
                </Text>
              </View>
            )}
          </View>

          {showWechatLoginButton && phase === 'need_phone' ? (
            <View
              className='login-agreement mt-auto flex flex-col items-center justify-center pt-5'
              style={{ paddingBottom: '20px' }}
            >
              <View
                className='login-agreement-row mx-8 flex flex-wrap items-center gap-x-0.5 gap-y-1'
                onClick={toggleAgree}
              >
                {agreed ? (
                  <Image
                    src={IMG_AGREE_CHECKED}
                    className='login-agreement-check h-[13px] w-[13px] shrink-0'
                    mode='aspectFit'
                  />
                ) : (
                  <View className='login-agreement-check h-2.5 w-2.5 shrink-0 rounded-full border border-solid border-[#a6a7af]' />
                )}
                <Text
                  className='login-agreement-label text-[13px] font-normal leading-[19.5px]'
                  style={{ color: '#a6a7af' }}
                >
                  我已阅读并同意
                </Text>
                <View onClick={(e) => onAgreementClick('user', e)}>
                  <Text
                    className='login-agreement-link shrink-0 text-[13px] font-normal leading-[19.5px]'
                    style={{ color: '#ff5730' }}
                  >
                    《用户服务协议》
                  </Text>
                </View>
                <View onClick={(e) => onAgreementClick('privacy', e)}>
                  <Text
                    className='login-agreement-link shrink-0 text-[13px] font-normal leading-[19.5px]'
                    style={{ color: '#ff5730' }}
                  >
                    《隐私政策》
                  </Text>
                </View>
                <View className='login-agreement-last inline-flex flex-wrap items-center gap-x-0.5 gap-y-1'>
                  <View onClick={(e) => onAgreementClick('renew', e)}>
                    <Text
                      className='login-agreement-link shrink-0 text-[13px] font-normal leading-[19.5px]'
                      style={{ color: '#ff5730' }}
                    >
                      《自动续费服务法则》
                    </Text>
                  </View>
                  <Text
                    className='login-agreement-label text-[13px] font-normal leading-[19.5px]'
                    style={{ color: '#A6A7AF' }}
                  >
                    未注册手机号登录后将自动创建兔U账号
                  </Text>
                </View>
              </View>
            </View>
          ) : null}

          {showWechatLoginButton && phase !== 'need_phone' ? (
            <View
              className='login-agreement mt-auto flex flex-col items-center justify-center pt-5'
              style={{ paddingBottom: '20px' }}
            >
              <View className='login-agreement-row mx-8 flex flex-wrap items-center gap-x-0.5 gap-y-1'>
                <Text
                  className='login-agreement-label text-[13px] font-normal leading-[19.5px]'
                  style={{ color: '#a6a7af' }}
                >
                  使用微信登录即表示您知悉相关用户协议与隐私政策
                </Text>
              </View>
            </View>
          ) : null}
        </ScrollView>
      </View>

      {showAgreeConfirm ? (
        <View
          className='fixed inset-0 z-100 flex items-center justify-center bg-black/45'
          onClick={onAgreeConfirmNo}
        >
          <View
            className='agree-popup-inner min-w-[280px] rounded-xl bg-white px-6 py-5 text-center'
            onClick={(e) => e.stopPropagation()}
          >
            <Text className='mb-5 block text-center text-[16px] font-medium text-[#333]'>是否同意协议？</Text>
            <View className='flex items-center justify-center gap-3'>
              <View className='relative shrink-0'>
                <View className='agree-popup-ok-face pointer-events-none box-border rounded-lg bg-[#fe9480] px-4 py-2'>
                  <Text className='text-center text-[14px] font-normal leading-none text-white'>同意</Text>
                </View>
                <Button
                  type='default'
                  className='agree-popup-ok-hit'
                  openType={wechatMiniLoginConfig.getPhoneNumberButtonOpenType}
                  onGetPhoneNumber={onPopupAgreeGetPhoneNumber}
                  onAgreePrivacyAuthorization={onAgreePrivacyAuthorization}
                />
              </View>
              <View
                className='agree-popup-cancel-face box-border shrink-0 rounded-lg border border-solid border-[#e4e8eb] bg-white px-4 py-2 active:opacity-80'
                onClick={(e) => {
                  e.stopPropagation()
                  onAgreeConfirmNo()
                }}
              >
                <Text className='text-center text-[14px] font-normal leading-none' style={{ color: '#666' }}>
                  不同意
                </Text>
              </View>
            </View>
          </View>
        </View>
      ) : null}
    </View>
  )
}

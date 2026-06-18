import { useDidShow } from '@tarojs/taro'
import { useCallback, useState } from 'react'

import { hasAuthToken } from '@/utils/authStorage'

export function useAuthState() {
  const readLoggedIn = useCallback(() => hasAuthToken(), [])
  const [loggedIn, setLoggedIn] = useState(readLoggedIn)

  const refresh = useCallback(() => {
    setLoggedIn(readLoggedIn())
  }, [readLoggedIn])

  useDidShow(() => {
    refresh()
  })

  return { loggedIn, refresh }
}

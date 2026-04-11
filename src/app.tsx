import { PropsWithChildren } from 'react'
import { useLaunch } from '@tarojs/taro'
import { ConfigProvider } from '@nutui/nutui-react-taro'

import '@nutui/nutui-react-taro/dist/style.css'
import './app.css'

function App({ children }: PropsWithChildren) {
  useLaunch(() => {
    console.log('App launched.')
  })

  return <ConfigProvider>{children}</ConfigProvider>
}

export default App

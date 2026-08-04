import type { UserConfigExport } from '@tarojs/cli'

const TUNNEL_HOST = 'rap3hi.easyipx.zuidie.net'
const TUNNEL_API = `https://${TUNNEL_HOST}`

export default {
  logger: {
    quiet: false,
    stats: true,
  },
  mini: {},
  h5: {
    /** H5 开发代理到内网穿透，避免本地 CORS */
    devServer: {
      host: '0.0.0.0',
      allowedHosts: [TUNNEL_HOST, '.easyipx.zuidie.net', 'localhost', '.localhost'],
      proxy: {
        '/api': {
          target: TUNNEL_API,
          changeOrigin: true,
          secure: false,
          rewrite: (path: string) => path.replace(/^\/api/, ''),
        },
      },
    },
  },
} satisfies UserConfigExport<'vite'>

import path from 'path'
import tailwindcss from '@tailwindcss/postcss'
import { defineConfig, type UserConfigExport } from '@tarojs/cli'
import { UnifiedViteWeappTailwindcssPlugin } from 'weapp-tailwindcss/vite'

import devConfig from './dev'
import prodConfig from './prod'

// https://taro-docs.jd.com/docs/next/config#defineconfig-辅助函数
export default defineConfig<'vite'>(async (merge) => {
  const baseConfig: UserConfigExport<'vite'> = {
    projectName: 'taro_course_react',
    date: '2026-4-11',
    /** 与视觉稿一致：375 宽 */
    designWidth: 375,
    deviceRatio: {
      375: 2,
      640: 2.34 / 2,
      750: 1,
      828: 1.81 / 2,
    },
    sourceRoot: 'src',
    outputRoot: 'dist',
    alias: {
      '@': path.resolve(__dirname, '..', 'src'),
    },
    /** 小程序 Vite 链路读取的是根级 postcss，而非 postcss.config.cjs */
    postcss: {
      autoprefixer: {
        enable: true,
        config: {},
      },
      pxtransform: {
        enable: false,
        config: {},
      },
      'postcss-px-to-viewport': {
        enable: true,
        config: {
          unitToConvert: 'px',
          viewportWidth: 375,
          viewportHeight: 812,
          unitPrecision: 5,
          propList: ['*'],
          selectorBlackList: [],
          minPixelValue: 1,
          mediaQuery: false,
          replace: true,
          landscape: false,
        },
      },
    },
    plugins: ['@tarojs/plugin-generator'],
    /** 避免多份 react 导致 hooks dispatcher 与 reconciler 不一致 */
    modifyViteConfig(viteConfig) {
      viteConfig.resolve ??= {}
      viteConfig.resolve.dedupe = ['react', 'react-dom']
      /** 大图走独立资源路径，避免 import 被内联成 data URL（小程序 <image> 易异常） */
      viteConfig.build ??= {}
      viteConfig.build.assetsInlineLimit = 0
    },
    defineConstants: {},
    copy: {
      patterns: [{ from: 'src/assets/index/', to: 'assets/index/' }],
      options: {},
    },
    framework: 'react',
    compiler: {
      type: 'vite',
      vitePlugins: [
        {
          name: 'postcss-inject-tailwind',
          config(config) {
            const postcss = config.css?.postcss
            if (postcss && typeof postcss === 'object' && Array.isArray(postcss.plugins)) {
              postcss.plugins.unshift(tailwindcss())
            }
          },
        },
        UnifiedViteWeappTailwindcssPlugin({
          rem2rpx: false,
          /** Taro Vite 下建议开启，避免 CSS 变量被错误剥离 */
          injectAdditionalCssVarScope: true,
          cssEntries: [path.resolve(__dirname, '../src/app.css')],
        }),
      ],
    },
    mini: {
      postcss: {
        cssModules: {
          enable: false,
          config: {
            namingPattern: 'module',
            generateScopedName: '[name]__[local]___[hash:base64:5]',
          },
        },
      },
    },
    h5: {
      publicPath: '/',
      staticDirectory: 'static',
      miniCssExtractPluginOption: {
        ignoreOrder: true,
        filename: 'css/[name].[hash].css',
        chunkFilename: 'css/[name].[chunkhash].css',
      },
      postcss: {
        autoprefixer: {
          enable: true,
          config: {},
        },
        cssModules: {
          enable: false,
          config: {
            namingPattern: 'module',
            generateScopedName: '[name]__[local]___[hash:base64:5]',
          },
        },
      },
    },
    rn: {
      appName: 'taroDemo',
      postcss: {
        cssModules: {
          enable: false,
        },
      },
    },
  }

  if (process.env.NODE_ENV === 'development') {
    return merge({}, baseConfig, devConfig)
  }
  return merge({}, baseConfig, prodConfig)
})

import 'normalize.css/normalize.css' // A modern alternative to CSS resets
import '@/styles/element-variables.scss'

import '@/assets/font/icomoon/style.css' // 字体图标
import '@/styles/index.scss' // global css
import '@/styles/prints.scss' // 报关单打印

import { loadThemes } from '@/utils/themeUtils' // 主题工具

// 主题
const themes = {
  zc: () => import('@/styles/dart/theme-zc.scss'),
  pb: () => import('@/styles/dart/theme-pb.scss')
}

loadThemes(themes)

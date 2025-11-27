import configs from '@/api/configs'

const CONFIGS = { data: null }
const BASE_URL = process.env.BASE_URL

/**
 * 获取配置JSON
 * @return {Promise<unknown>}
 */
function getConfigs () {
  return new Promise(resolve => {
    if (CONFIGS.data) {
      resolve(CONFIGS.data)
    } else {
      configs().then(res => {
        CONFIGS.data = res.data || {}
        resolve(CONFIGS.data)
      })
    }
  })
}

/**
 * 页面增加CSS
 * @param css
 */
function appendStyle (css) {
  if (document.all) {
    window.style = css
    document.createStyleSheet('javascript:style')
  } else {
    const style = document.createElement('style')
    style.type = 'text/css'
    style.innerHTML = css
    document.getElementsByTagName('HEAD').item(0).appendChild(style)
  }
}

/**
 * 设置页面标题
 * @param pageTitle
 */
export function setPageTitle (pageTitle) {
  getConfigs().then(res => {
    document.title = (pageTitle ? `${pageTitle} - ` : '') + `${res.title}`
  })
}

/**
 * 载入主题CSS列表
 * @param themeList
 */
export function loadThemes (themeList) {
  getConfigs().then(res => {
    const theme = res.theme || 'zc'
    themeList[theme]().then(res => {
      appendStyle(res.default[0][1])
    })
    document.querySelector('link[rel="icon"]').setAttribute('href', `${BASE_URL}favicons/favicon-${theme}.ico`)
  })
}

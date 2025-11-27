import Cookies from 'js-cookie'
import APPCONFIG from '@/AppConfig'

// const TokenKey = APPCONFIG.name + '_userToken'
const BtnFlagKey = APPCONFIG.name + '_BtnFlag'
const MenuKey = 'menuKey'
const accessKey = 'Opt-Access-Token'
const refreshKey = 'Opt-Refresh-Token'
const userId = 'Opt-userId'
const errorCount = 'errorCount'

export function getToken () {
  return Cookies.get(accessKey)
}

export function getErrorCount () {
  return Cookies.get(errorCount)
}
export function setErrorCount (count, params) {
  Cookies.set(errorCount, count, params)
}

export function getRefreshToken () {
  return Cookies.get(refreshKey)
}

export function getUserId () {
  return Cookies.get(userId)
}

export function setToken (acc, ref, id) {
  Cookies.set(accessKey, acc)
  Cookies.set(refreshKey, ref)
  Cookies.set(userId, id)
}

export function removeToken () {
  Cookies.remove(accessKey)
  Cookies.remove(refreshKey)
  Cookies.remove(userId)
}

export function getMenuKey () {
  return Cookies.get(MenuKey)
}

export function setMenuKey (val) {
  return Cookies.set(MenuKey, val)
}

export function setSystemType (val) {
  return Cookies.set('sysType', val)
}

export function getCopEnt () {
  return Cookies.get('copEnt')
}

export function setBtnFlag (val) {
  return Cookies.set(BtnFlagKey, val)
}

export function getBtnFlag () {
  return Cookies.get('copEnt')
}

// usreInfo
export function getUserInfo () {
  return Cookies.get('User-Info')
}

/**
 * 根据路由配置生成不用登录可访问的白名单
 * @param {Array} routerMap 常用的路由配置
 * @returns {Array} - - ['/path']
 */
export function getWhiteList (routerMap) {
  const list = []

  function routerPath (routerMap, parentPath = '') {
    routerMap.forEach((route) => {
      const cur = route.path
      const path = cur.indexOf('/') === 0 ? cur : parentPath + '/' + cur
      if (!['/', '*', '/*', '/404'].includes(cur)) {
        list.push(path)
      }
      if (route.children && route.children.length) {
        routerPath(route.children, path)
      }
    })
  }

  routerPath(routerMap)
  return list
}

/**
 * #=根据地址获取异步页面组件
 * @param {Array} routerMap - 常用的路由配置
 * @return {Object} - {'/path': 'componentName'}
 */
export function getAuthPageName (routerMap) {
  const list = flatRoutes(routerMap)
  const component = {}
  list.forEach(el => {
    component[el.path] = el.component
  })
  return component
}

/**
 * 扁平化路由，提取路由地址与页面组件名称
 * @param {Array} routerMap 常用的路由配置
 * @returns {Array} - [{component:'componentName', path: '/path'}]
 */
export function flatRoutes (routerMap) {
  const list = []

  function routerPath (routerMap, parentPath = '') {
    routerMap.forEach((route) => {
      const cur = route.path
      const path = cur.indexOf('/') === 0 ? cur : parentPath + (parentPath === '/' ? '' : '/') + cur
      if (!['/', '*', '/*', '/404'].includes(cur)) {
        list.push({
          component: typeof route.component === 'string' ? route.component : route.name,
          meta: route.meta,
          name: route.name,
          path,
        })
      }
      if (route.children && route.children.length) {
        routerPath(route.children, path)
      }
    })
  }

  routerPath(routerMap)
  return list
}

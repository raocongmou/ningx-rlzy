/**
 * #=获取左侧菜单树
 * #=格式化旧项目菜单url
 * #=删除地址重复的路由
 * #=通过route获取旧项目的页面地址
 */
import { getQueryObject } from '@/utils'
import { routerAuthList, authRouteNames } from '@/router'
import { getUrlParams } from '@/utils/commonFn'
import { getToken } from '@/utils/auth'
import store from '@/store'
import AppConfig from '@/AppConfig'

/**
 * #=获取左侧菜单树
 * @param routerJson
 * @param parent
 * @return {*[]}
 */
export function getSideMenus (routerJson, parent) {
  const list = []
  routerJson.forEach(el => {
    if (!el.hidden) {
      el.component = null
      const cur = { ...el }
      if (cur.children && cur.children.length > 0) {
        cur.children = getSideMenus(cur.children, cur)
      }
      list.push(cur)
    }
  })
  return list
}

/**
 * #=格式化旧项目菜单url
 * @param menuList
 * @return {*[]}
 */
export function formatMenus (menuList) {
  const routeList = []
  // alert('formatMenus')
  // console.log('formatMenus')
  // console.log(menuList)
  menuList.forEach(item => {
    const itemPath = (item.pageUrl || '').split('?')[0]
    const route = {
      path: itemPath,
      name: 'IFRAME-' + item.groupNo + item.id,
      code: item.id,
      // component: '',
      // redirect: '',
      // hidden: '',
      // alwaysShow: '',
      meta: {
        title: item.title,
        icon: item.icon || 'icon-form',
        noCache: false,
        groupNo: item.groupNo,
        code: item.id,
        flag: '',
        query: (item.pageUrl || '').indexOf('?') > 0 ? getQueryObject(item.pageUrl) : '',
      },
    }

    // 一级菜单
    if (itemPath === '') {
      route.path = '/' + item.id
      route.component = item.parentId === '0' ? 'Layout' : 'EmptyPage'
      route.alwaysShow = item.parentId === '0'
    } else if (routerAuthList.includes(route.path)) {
      // vue页面
      // alert(route.path)
      route.name = authRouteNames[route.path]
      route.component = route.name
    } else if (route.path.indexOf('http') === 0) {
      // iframe页面（绝对地址）
      route.path = item.id
      route.component = 'IframePage'
      route.meta.query = item.pageUrl
    } else {
      // iframe页面
      const url = item.pageUrl || ''
      route.path = `/${item.id}/${route.path.replace(/^\//, '')}`
      route.component = 'IframePage'
      route.meta.query = url.replace(/^\//, '')
    }

    if (item.children && item.children.length) {
      // let btnFlags = []
      // if (item.children[0].menuType === 'B') { // 按钮权限
      //   item.children.map(it => {
      //     if (it.menuType === 'B' && it.flag) {
      //       btnFlags.push(it.flag)
      //     }
      //   })
      //   route.meta.flag = btnFlags.join(',')
      // } else {
      route.children = formatMenus(item.children)
      // 如果菜单地址为空，则跳转到第一个子菜单
      const childPath = (route.children[0] || {}).path
      if (itemPath === '' && childPath) {
        route.redirect = (/^\/.+/).test(childPath) ? childPath : route.path + '/' + childPath
      }
      // }
    }
    routeList.push(route)
  })
  return routeList
}

/**
 * #=删除地址重复的路由
 * @param routes
 * @returns {Array}
 */
export function deleteRepetitiveRoutes (routes) {
  const hasList = []
  routes = JSON.parse(JSON.stringify(routes))

  function repeat (routes, parentPath = '') {
    const routeList = []
    // alert('deleteRepetitiveRoutes')
    routes.forEach((route) => {
      const cur = route.path
      const path = cur.indexOf('/') === 0 ? cur : parentPath + '/' + cur

      if (!hasList.includes(path) && (route.children || []).length === 0) {
        routeList.push(route)
      }

      if (!['/', '*', '/*', '/404'].includes(cur) && (route.children || []).length === 0) {
        hasList.push(path)
      }

      if (route.children && route.children.length) {
        route.children = repeat(route.children, path)
        if (route.children.length > 0) {
          routeList.push(route)
        }
      }
    })
    return routeList
  }

  return repeat(routes)
}

/**
 * #=通过route获取旧项目与外部的页面地址
 * @param route
 * @return {string}
 */
export function getIframeUrlByRoute (route) {
  const userInfo = store.getters.userInfo
  const menuKey = store.getters.menuKey
  const sysType = { sysType: AppConfig.name }
  const indexPage = {
    'BLS-NEMS': 'blsNemsIndex.html',
    'BLS-NPTS': 'blsNptsIndex.html',
    'BLS-TEMS': 'blsTemsIndex.html',
  }[menuKey] || 'index.html'

  let url = ''
  if (route.meta.query !== undefined) {
    const params = Object.assign({}, sysType, getUrlParams(route.meta.query), route.query || {})
    const search = Object.entries(params).map(el => `${el[0]}=${el[1]}`).join('&')
    const path = route.meta.query.split('?')[0] + (search ? '?' + search : '')

    if (route.meta.query.indexOf('entry') === 0) {
      // 报关单公共服务
      // const authParam = `&userId=${userInfo.userId}&copGbCode=${userInfo.copGbCode}&inputCopNo=${userInfo.inputCopNo}&userToken=${getToken()}`
      const authParam = `&userId=${userInfo.userId}&copGbCode=${userInfo.copGbCode}&inputCopNo=${userInfo.inputCopNo}`
      url = AppConfig.entryHost + path + authParam
    } else if (route.meta.query === 'views/admin/main/index.html') {
      // bls首页
      url = AppConfig.iframeHost + 'views/admin/main/' + indexPage + '?sysType=' + AppConfig.name
    } else if (route.meta.query.indexOf('http') === 0) {
      // 外部网页
      url = path + '&userToken=' + getToken()
    } else if (path) {
      // bls页面
      url = AppConfig.iframeHost + path
    }
  }
  return url
}

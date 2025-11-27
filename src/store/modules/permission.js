import { constantRouteMap } from '@/router'
import authPages from '@/router/authPages'
import publicAuthRoutesMap from '@/router/publicAuthRoutesMap'
import { getMenus } from '@/api/login'
import { getSideMenus, deleteRepetitiveRoutes } from '@/utils/routerMenu'
import { getMenuKey, setMenuKey, setBtnFlag } from '@/utils/auth'

const constantRoutes = getSideMenus(JSON.parse(JSON.stringify(constantRouteMap)))

/**
 * 根据远程路由表，接入页面对应的异步组件
 * @param routes
 */
function accessAsyncRoutes (routes) {
  routes.forEach((route) => {
    const page = authPages[route.component] || null
    route.component = page
    if (!page && !route.redirect) {
      route.component = authPages.page404
    }
    if (route.children && route.children.length) {
      route.children = accessAsyncRoutes(route.children)
    }
  })
  return routes
}

function getAddRoutes (projects, menuKey = '') {
  let routes = []
  if (menuKey) {
    projects.forEach(it => {
      if (it.projectCode === menuKey) {
        routes = it.data
      }
    })
  } else {
    // projects.forEach(it => {
    //   routes = routes.concat(it.data)
    // })
  }
  return routes
}

export default {
  namespaced: true,
  state: {
    menuKey: getMenuKey(),
    routes: constantRoutes,
    btnFlags: '',
    projects: [],
  },
  mutations: {
    SET_PROJECTS: (state, projects) => {
      state.projects = projects
    },
    SET_MENU_KEY: (state, code) => {
      state.menuKey = code
      setMenuKey(code)
    },
    SET_BTN_FLAGS: (state, flagStr) => {
      state.btnFlags = flagStr
      setBtnFlag(flagStr)
    },
  },
  actions: {
    generateRoutes ({ state, commit }) {
      return getMenus().then(res => {
        // console.log('generateRoutes')
        // console.log(res)
        commit('SET_PROJECTS', res.data)
        if (!res.data.find(el => el.projectCode === state.menuKey)) {
          commit('SET_MENU_KEY', res.data.length ? res.data[0].projectCode : '')
        }
        const addRoutes = getAddRoutes(res.data)
        addRoutes.unshift(...publicAuthRoutesMap)
        // return accessAsyncRoutes(JSON.parse(JSON.stringify(addRoutes)))
        return accessAsyncRoutes(deleteRepetitiveRoutes(addRoutes))
      })
    },
    getTargetRoutes ({ state, commit }) {
      const menuKey = state.menuKey || getMenuKey()
      const addRoutes = getAddRoutes(state.projects, menuKey)
      // alert('test')
      // console.log(menuKey)
      // console.log(state.projects)
      addRoutes.unshift(...publicAuthRoutesMap)
      return accessAsyncRoutes(deleteRepetitiveRoutes(addRoutes))
    }
  }
}

import router, { routerWhiteList, resetRouter } from './router'
import store from './store'
import NProgress from 'nprogress' // 进度条
import 'nprogress/nprogress.css' // 进度条样式
import { Message } from 'element-ui'
import { getToken, setBtnFlag, getMenuKey } from '@/utils/auth' // 验权
import { setPageTitle } from '@/utils/themeUtils'

NProgress.configure({ showSpinner: false }) // 进度条配置

const whiteList = routerWhiteList // ['/login'] // 不重定向白名单

router.beforeEach(async (to, from, next) => {
  // 解决多级菜单不缓存的问题 20210402
  if (to.matched && to.matched.length > 2) {
    for (let i = 0; i < to.matched.length; i++) {
      const element = to.matched[i]
      if (element.components.default.name === 'EmptyPage') {
        to.matched.splice(i, 1)
      }
    }
  }

  // start progress bar
  NProgress.start()

  // set page title
  setPageTitle(to.meta.title)

  if (getToken()) {
    if (to.path === '/login') {
      // if is logged in, redirect to the home page
      next({ path: '/' })
      NProgress.done()
    } else {
      if (store.getters.userId) {
        next()
      } else {
        try {
          // 拉取用户信息
          await store.dispatch('user/getUserInfo')
          await store.dispatch('user/getMenuInfo')
          // await store.dispatch('user/getInfo')
          const accessRoutes = await store.dispatch('permission/generateRoutes')
          // 获取权限菜单生成可访问的路由表
          // 动态添加可访问路由表
          if (store.getters.menuKey !== 'ECIS' && getMenuKey()) {
            store.dispatch('permission/getTargetRoutes').then(res => {
              if (res) {
                resetRouter()
                router.addRoutes(res)
                next({ ...to, path: to.redirectedFrom, replace: true })
              }
            })
          } else {
            router.addRoutes(accessRoutes)
            if (to.path === '/404' && to.redirectedFrom) {
              // 解决F5刷新问题
              next({ ...to, path: to.redirectedFrom, replace: true })
            } else {
              // hack方法 确保addRoutes已完成 ,设置replace: true，这样导航就不会留下历史记录
              next({ ...to, replace: true })
            }
          }
        } catch (error) {
          await store.dispatch('user/resetToken')
          Message.error(error || '验证失败，请重新登录')
          next(`/login?redirect=${to.path}`)
        }
      }
    }
  } else {
    /* has no token */
    if (whiteList.includes(to.path)) { // 在免登录白名单中，直接进入
      next()
    } else {
      next(`/login?redirect=${to.path === '/404' && to.redirectedFrom ? to.redirectedFrom : to.path}`) // 否则全部重定向到登录页
      NProgress.done() // if current page is login will not trigger afterEach hook, so manually handle it
    }
  }
})

router.afterEach((to, from) => {
  if (to.meta) {
    store.commit('permission/SET_BTN_FLAGS', to.meta.flag || '')
  } else {
    setBtnFlag('')
  }
  NProgress.done() // 结束Progress
})

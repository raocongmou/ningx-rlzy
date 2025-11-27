import request from '@/utils/request'
import authRouterMap from '@/router/authRouterMap'
import { formatMenus } from '@/utils/routerMenu'
import axios from 'axios'

// 根据环境变量设置是否使用本地路由菜单
const useLocalAuthMenu = process.env.VUE_APP_USE_LOCAL_AUTH_MENU
let PROJECTS = null

// export function login (userName, password) {
//   return request({
//     url: '/system/login',
//     method: 'post',
//     headers: {
//       sys: 'ECIS',
//       userName,
//       password
//     }
//   })
//   return axios.get('login.json').then(res => {
//     const result = res.data
//     return result
//   })
// }
export function login (data) {
  data.clientId = '2DE239C109891D060606E794F195F612'
  return request({
    url: '/tscp-operating/login',
    method: 'post',
    data
  })
}

export function logout () {
  // return request({
  //   url: `/system/logout`,
  //   method: 'get'
  // })
  return axios.get('logout.json').then(res => {
    const result = res.data
    return result
  })
}

export function getInfo (data) {
  // return request({
  //   url: '/system/getMenus',
  //   method: 'post',
  //   headers: {
  //     'Content-Type': 'multipart/form-data'
  //   },
  //   data
  // }).then(res => {
  //   PROJECTS = []
  //   alert('abc')
  //   console.log(res)
  //   res.data.systemProject.forEach(project => {
  //     if (project.data.length > 0) {
  //       project.data = formatMenus(project.data)
  //       PROJECTS.push(project)
  //     }
  //   })
  //   return res
  // })
  return axios.get('user.json').then(res => {
    // PROJECTS = []
    const result = res.data
    result.data.systemProject.forEach(project => {
      if (project.data.length > 0) {
        project.data = formatMenus(project.data)
        PROJECTS.push(project)
      }
    })
    return result
  })
}
/**
 * 获取用户信息
 */
export function userInfo () {
  return request({
    // url: '/tscp-operating/login/getUserInfo',
    url: '/tscp-operating/optUser/getUserInfo',
    method: 'get'
  })
}
/**
 * 获取用户菜单信息
 */
export function menuInfo () {
  return request({
    url: '/tscp-operating/menu/getCurrentUserMenus',
    method: 'get',
  }).then(res => {
    PROJECTS = []
    let project =
      {
        'projectCode': 'BLS-TEMS',
        'projectName': '人力资源考核系统',
        'data': formatMenus(res.data)
      }
    PROJECTS.push(project)
    return res
  })
}
/**
 * 获取权限菜单
 * @returns {Promise<any>}
 */
export function getMenus () {
  // if (useLocalAuthMenu === 'true') {
  // PROJECTS.push({
  //   'projectCode': 'DEV',
  //   'projectName': '开发菜单',
  //   'data': authRouterMap
  // })
  // // }
  let xx = JSON.parse(JSON.stringify(PROJECTS))
  return new Promise(resolve => {
    resolve({
      data: JSON.parse(JSON.stringify(PROJECTS))
    })
  })
}

export function getPublicKey () {
  // return request({
  //   url: '/system/getPublicKey',
  //   method: 'post'
  // })
  return axios.get('publicKey.json').then(res => {
    const result = res.data
    return result
  })
}

export function editPwd (oldPwd, newPwd) {
  return request({
    url: '/homepage/editPwd',
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    params: {
      oldPwd,
      newPwd
    }
  })
}

export function changePassword (oldPassword, newPassword) {
  return request({
    url: '/system/changePassword',
    method: 'post',
    headers: {
      'oldPassword': oldPassword,
      'newPassword': newPassword
    },
    data: {
      oldPassword,
      newPassword
    }
  })
}

/**
 * 个人中心-修改密码
 *
 confirmPwd 确认密码

 newPwd 新密码

 oldPwd 原密码
 */
export function updatePwd (data) {
  return request({
    url: '/ccp-uaa/personal/updatePwd',
    method: 'post',
    data
  })
}

/**
 * 直接获取密码校验规则
 */
export function getRegex () {
  return request({
    url: `/cop/ssolink/getRegex`,
    method: 'post'
  })
}

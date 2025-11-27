import request from '@/utils/request'
import axios from 'axios'

/* #=====版本信息api===== */

/**
 * #=根据项目简称查询版本
 * @param key
 */
export function getAppVersion () {
  // return request({
  //   url: '/cop/systemConfig/list/view',
  //   method: 'get',
  //   params: {
  //     key: 'ECIS',
  //   },
  // })
  return axios.get('ecis.json').then(res => {
    const result = res.data
    return result
  })
}

/**
 * #=查阅密码策略
 * @param pwd
 */
export function ssoPwConfigView (pwd) {
  // return request({
  //   url: '/cop/ssolink/ssoPwConfigView',
  //   method: 'get',
  //   params: {
  //     pwd,
  //   },
  // })
  return axios.get('config.json').then(res => {
    const result = res.data
    return result
  })
}

/**
 * #=获取密码校验规则
 * @param pwd
 */
export function getRegex (pwd) {
  return request({
    url: '/cop/ssolink/getRegex',
    method: 'post',
    data: {
      pwd,
    },
  })
}

/**
 * #=用户密码校验
 * @param pwd
 */
export function checkOutPwd (pwd) {
  return request({
    url: '/cop/checkOutPwd',
    method: 'post',
    params: {
      pwd,
    },
  })
}

/**
 * #=密码校验修改
 * @param ssoPwConfig
 */
export function ssoPwConfigUpdate (ssoPwConfig) {
  return request({
    url: '/cop/ssolink/ssoPwConfigUpdate',
    method: 'post',
    data: {
      ssoPwConfig,
    },
  })
}

/**
 * #=xxx
 * @param ssoPwConfig
 */
export function getSsoUser (userName) {
  // return request({
  //   url: '/sso/ssoUser/getUserByName',
  //   method: 'get',
  //   params: {
  //     userName,
  //   },
  // })
  return axios.get('username.json').then(res => {
    const result = res.data
    return result
  })
}

export function getWarningSetting () {
  // return request({
  //   url: '/sas/sasSpl/warningSetting/redirectWarnning',
  //   method: 'get',
  // })
  return axios.get('warn.json').then(res => {
    const result = res.data
    return result
  })
}

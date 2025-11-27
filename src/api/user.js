import request from '@/utils/request'
// import axios from 'axios'

/**
 * 权限控制
 */

/** 
 * 获取token
 */
export function getAuthToken (params) {
  return request({
    url: '/tscp-operating/getToken',
    method: 'get',
    params
  })
}

/**
 * 刷新token
 */
export function refreshAuthToken (params) {
  return request({
    url: '/tscp-operating/refreshToken',
    method: 'get',
    params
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
 * getERPCompanyAccess
 */
export function getERPCompanyAccess (unifiedCreditCode) {
  return request({
    url: `/tscp-operating/queryERP/companyAccess/${unifiedCreditCode}`,
    method: 'get',
  })
}

/**
 * 注销登录
 */
export function logut () {
  return request({
    url: '/ccp-uaa/logout',
    method: 'get'
  })
}

export function login (data) {
  data.clientId = '2DE239C109891D060606E794F195F612'
  return request({
    url: '/tscp-operating/login',
    method: 'post',
    data
  })
}

export function register (data) {
  data.clientId = '2DE239C109891D060606E794F195F612'
  return request({
    url: '/ccp-uaa/pub/signUp',
    method: 'post',
    data
  })
}

export function loginSms (data) {
  data.clientId = '2DE239C109891D060606E794F195F612'
  return request({
    url: '/tscp-operating/loginByPasswordAndSmsCode',
    method: 'post',
    data
  })
}

export function sendLoginCode (params) {
  return request({
    url: '/ccp-uaa/pub/sendCodeWithImageValidCode',
    method: 'get',
    params
  })
}

export function findPwdByPhone (phone, pwd, validCode, imageValidCode, imageValidCodeKey) {
  return request({
    url: '/ccp-uaa/pub/findPwdByPhone',
    method: 'post',
    data: {
      phone,
      pwd,
      validCode,
      imageValidCode,
      imageValidCodeKey
    }
  })
}

export function imageValidCode () {
  return request({
    url: '/ccp-uaa/pub/imageValidCode',
    method: 'get',
    responseType: 'arraybuffer'
  })
}

export function smsSend (params) {
  return request({
    url: '/ccp-uaa/sms/send',
    method: 'get',
    params
  })
}

export function userRegister (params) {
  return request({
    url: '/ccp-uaa/register/create',
    method: 'post',
    data: params
  })
}

export function registerList (params) {
  return request({
    url: '/ccp-uaa/register/list',
    method: 'post',
    data: params
  })
}

export function registerCheck (params) {
  return request({
    url: '/ccp-uaa/register/check',
    method: 'post',
    data: params
  })
}

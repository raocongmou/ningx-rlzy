import request from '@/utils/request'

/**
 * #=重置密码
 * @param params
 */
export function modifyPassword (params) {
  return request({
    url: '/pts-web/auth/modifyPassword',
    method: 'post',
    params: {
      userType: params.userType,
      phoneNumber: params.phoneNumber,
      verifyCode: params.verifyCode,
      psw: params.password,
      pswc: params.passwordConfirm,
    }
  })
}

/**
 * #=注册
 * @param params
 */
export function register (params) {
  return request({
    url: '/pts-web/auth/register',
    method: 'post',
    params
  })
}

/**
 * #=判断用户是否已注册，在用户输入手机号时触发检查
 * @param {String} phoneNumber 手机号
 * @param {String} userType 用户类型:1：报关行；2：企业
 */
export function isReg (phoneNumber, userType) {
  return request({
    showErrorMsg: false,
    url: '/pts-web/auth/isReg',
    method: 'post',
    params: {
      phoneNumber,
      userType
    }
  })
}

/**
 * #=获取重手机验证码
 * @param {String} phoneNumber
 */
export function getVerifyingCode (phoneNumber) {
  return request({
    url: '/pts-web/auth/getVerifyingCode',
    method: 'post',
    params: {
      phoneNumber
    }
  })
}

/**
 * #=海关/企业编号检查
 * @param userType
 * @param customsCode
 */
export function checkCustomsCode (userType, customsCode) {
  return request({
    showErrorMsg: false,
    url: '/pts-web/auth/checkCustomsCode',
    method: 'post',
    params: {
      userType,
      customsCode
    }
  })
}

import Storage from './storage'

// 单一窗口登录表单
const SINGLE_WINDOW_LOGIN_FORM_KEY = 'Single-Window-Login-Form'

/**
 * #=获取-单一窗口登录表单
 */
export function getSingleWindowLoginForm () {
  const data = Storage.get(SINGLE_WINDOW_LOGIN_FORM_KEY)
  if (data && data.expires > (new Date()).getTime()) {
    return data.data
  } else {
    removeSingleWindowLoginForm()
    return null
  }
}

/**
 * #=保存-单一窗口登录表单
 */
export function setSingleWindowLoginForm (data) {
  return Storage.set(SINGLE_WINDOW_LOGIN_FORM_KEY, { data, expires: (new Date()).getTime() + (60 * 1000 * 30) })
}

/**
 * #=删除-单一窗口登录表单
 */
export function removeSingleWindowLoginForm () {
  return Storage.remove(SINGLE_WINDOW_LOGIN_FORM_KEY)
}

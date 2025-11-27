// import request from '@/utils/request'
import { JsonSerialize } from '@/utils/commonFn'
import store from '../../store'
// const base = process.env.NODE_ENV === 'development' ? process.env.VUE_APP_IFRAME_BASE : `http://${window.location.hostname}:9000`
const base = window['IFRAME_BASE'] || process.env.VUE_APP_IFRAME_BASE
const sysBaseParams = function () {
  return JsonSerialize({
    username: store.getters.userId,
    password: 'PB!@shift3$100^PTS',
  })
}

/**
 * #=委托页面
 */
export function getUrlEntrustNew (seqNo) {
  const url = encodeURIComponent(`/publicPage/entrustNew?btnSubmit=false&seqNo=${seqNo}`)
  return `${base}/#/autoLogin?${sysBaseParams()}&redirect=${url}`
}

/**
 * #=聊天页面
 */
export function getUrlChatBox ({ taskCode, groupNo }) {
  const url = encodeURIComponent(`/publicPage/chatBox/0/${taskCode || 0}/${groupNo || 0}`)
  return `${base}/#/autoLogin?${sysBaseParams()}&redirect=${url}`
}

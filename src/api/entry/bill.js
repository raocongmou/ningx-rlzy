import request from '@/utils/request'
import { loginSingleWindow } from '@/api/entry/singleWindowLogin'
import { removeSingleWindowLoginForm } from '@/utils/storageKeys'
import { GetQueryString } from '@/utils'

const server = '/pts-web'

/**
 * #=报关单列表
 * @param params
 */
export function getBillList (params) {
  return request({
    url: `${server}/entry/entryQuery/list/billList`,
    method: 'get',
    params
  })
}

/**
 * #=同步报关单
 */
export async function synEntryFromSingleWindow (synDataMonth) {
  const icCard = await loginSingleWindow()
  return request({
    url: `/entry/singlewin/v2/synBill`,
    method: 'post',
    data: {
      userId: GetQueryString('userId'),
      sysType: GetQueryString('sysType'),
      icCardInfo: icCard.data,
      // synDataMonth: synDataMonth,
      ...synDataMonth
    }
  }).catch(e => {
    removeSingleWindowLoginForm()
    return Promise.reject(e)
  })
}

// 查询同步日记
export function sysDiary (params) {
  return request({
    url: `/entry/entrySynRecord/list`,
    method: 'get',
    params
  })
}

// 查询同步设置
export function sysConfig () {
  return request({
    url: `/entry/synconf/list`,
    method: 'get',
  })
}

// 保存记录表
export function upDataTime (type, data) {
  return request({
    url: `/entry/synconf/list/${type}`,
    method: type === 'add' ? 'post' : 'put',
    data
  })
}

import request from '@/utils/request'
import { JsonSerialize } from '@/utils/commonFn'
import { getUserInfo, getToken } from '@/utils/auth'
import APPCONFIG from '@/AppConfig'

const base = APPCONFIG.entryHost
const sysBaseParams = function () {
  const userInfo = getUserInfo() || {}
  return `sysType=PTS&userId=${userInfo.userAccount}&inputCopNo=${userInfo.inputCopNo}&userToken=${getToken()}`
}

/* #=====关联表=====# */
/**
 * #=新增不作价设备
 * @param params
 */
export function editSasAssociativeTable (data) {
  return request({
    url: `/sas/sasAssociativeTable/list/edit`,
    method: 'post',
    data
  })
}

/**
 * 通过seqNo 查询关联表信息
 * @param {SEQ_NO} seqNo
 */
export function viewSasAssociativeTable (seqNo) {
  return request({
    url: `/sas/sasAssociativeTable/list/${seqNo}/view`,
    method: 'get',
  })
}

/**
 * #=报关单
 * { seqNo, ieFlag, taskCode, groupNo }
 * http://172.16.0.208:9096/#/entryForBls?seqNo=201808301736070001&ieFlag=E
 */
export function getUrlEntry ({ seqNo, ieFlag, taskCode, groupNo }) {
  const params = JsonSerialize({ seqNo, ieFlag, taskCode, groupNo })
  return `${base}entryForBls?copGbCode=${(getUserInfo() || {}).copGbCode}&${params}&${sysBaseParams()}`
}

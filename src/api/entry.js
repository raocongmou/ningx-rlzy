import request from '@/utils/request'
import qs from 'qs'

const server = '/entry'

/**
 * #=上传到单一窗口
 * @param seqNo
 */
export function entrySubmit (seqNo) {
  return request({
    url: `${server}/entry/entryHead/list/submit`,
    method: 'post',
    params: {
      seqNo
    }
  })
}

export function getBodyList (seqNo) {
  return request({
    url: `${server}/entry/entryList/selectEntryList`,
    method: 'get',
    params: {
      seqNo
    }
  })
}

/**
 * #=获取报关单预录入列表
 * @params
 */
export function getPreEntryList (params) {
  params.iEFlag = params.ieFlag
  return request({
    // url: `/sas/sasReviewFlow/list/findEntryHeadList`,
    url: `${server}/entry/entryHead/list`,
    method: 'get',
    params
  })
}

/**
 * #=导出预录入
 * @param params
 */
export function exportExcel (params) {
  return request({
    url: `/sas/sasReviewFlow/exportExcelFile`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
 * #=整单导出
 * @param params
 */
export function exportExcelAll (params) {
  return request({
    url: `/entry/entry/entryHead/exportExcel`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
 * #=导出正式
 * @param params
 */
export function exportCusExcel (params) {
  return request({
    url: `/sas/sasReviewFlow/exportCusExcelFile`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
 * #=批量导出pdf
 * @param params
 */
export function exportPDFByList (seqNos) {
  return request({
    url: `/entry/customs/cb/entryExportBatch`,
    method: 'post',
    responseType: 'blob',
    data: {
      seqNo: seqNos
    }
  })
}

/**
 * #=批量导出pdf压缩包
 * @param params
 */
export function exportPDFZipByList (seqNos) {
  return request({
    url: `/entry/customs/cb/entryExportBatchZip`,
    method: 'post',
    responseType: 'blob',
    data: {
      seqNo: seqNos
    }
  })
}

/**
 * #=获取报关单详细
 * @seqNo
 */
export function getEntryInfo (seqNo) {
  return request({
    url: `/entry/customs/cb/querycusdeclare`,
    method: 'get',
    params: {
      seqNo
    }
  })
}

/**
 * #=获取报关单正式列表
 * @params
 */
export function getEntryList (params) {
  params.iEFlag = params.ieFlag
  return request({
    // url: `/sas/sasAssociativeTable/list/findEntryHeadCusList`,
    url: `${server}/entry/entryHeadCus/list`,
    method: 'get',
    params: {
      ...params,
      sort: undefined,
      sortOrder: undefined
    }
  })
}

/**
 * #=获取报关员信息
 * @params
 */
export function getEntrySignDetail (params) {
  return request({
    url: `${server}/entry/entrysign/selectByUserId`,
    method: 'get',
    params: {
      ...params
    }
  })
}

/**
 * #=修改报关员信息
 * @data
 */

export function insertORUpdateEntrySign (data) {
  return request({
    url: `${server}/entry/entrysign/insertORUpdateEntrySign`,
    method: 'post',
    data
  })
}

/**
 * 根据海关编码查询相关数据
 * @param {String} regCoCgac
 */
export function getCusent (regCoCgac) {
  return request({
    url: `${server}/entry/entrycusent/getcusent`,
    method: 'get',
    params: {
      regCoCgac
    }
  })
}

/**
 * 根据社会信用代码查询相关数据
 * @param {String} copGbCode
 */
export function getRegCoCgacAndName (copGbCode) {
  return request({
    url: `${server}/entry/entrycusent/getRegCoCgacAndName`,
    method: 'get',
    params: {
      copGbCode
    }
  })
}

/**
 * 根据机构中文名称查询相关数据
 * @param {String} entName
 */
export function getEntByName (entName) {
  return request({
    url: `${server}/entry/entrycusent/getEntByName`,
    method: 'get',
    params: {
      entName
    }
  })
}

/**
 * 查看回执列表
 * @params
 */
export function getEdiMessageLogList (params) {
  return request({
    url: `/entryRec/entryEdi/ediMessageLog/list`,
    method: 'post',
    params
  })
}

/**
 * 查看回执详细信息
 * @params
 */
export function getEdiMessageLogInfo (params) {
  return request({
    url: `/entryRec/entryEdi/ediMessageLog/list/view`,
    method: 'get',
    params
  })
}

/**
 * 查看报文详细信息
 * @params
 */
export function getEdiMessageData (params) {
  return request({
    url: `/entryRec/entryEdi/ediMessageData/list/view`,
    method: 'get',
    params
  })
}

/**
 * 一键生成随附单证
 * @params
 */
export function generateEdocRealation (params) {
  return request({
    url: `${server}/entry/entryEdocRealation/generate`,
    method: 'get',
    params
  })
}

/**
 * 获取系统参数
 * @param {string} setupCode
 */
export function getCodCusSystemParameter (setupCode) {
  return request({
    url: `/cod_cus/codCusSystemParameter/getValueByCode`,
    method: 'get',
    params: {
      setupCode
    }
  })
}

/**
 * 手工审核
 * @param {string} seqNo
 * @param {string} realSeqNo
 * @param {string} entryId
 * @param {string} dclTime
 */
export function entryExamine ({ seqNo, realSeqNo, entryId, dclTime }) {
  return request({
    url: `${server}/entry/entryHead/examine`,
    method: 'get',
    params: {
      seqNo,
      realSeqNo,
      entryId,
      dclTime
    }
  })
}

/**
 * #=获取自定义查询列表
 */
export function getUserDefinedList () {
  return request({
    url: `${server}/entry/query/condition`,
    method: 'get'
  })
}

/**
 * #=保存自定义查询列表
 * @param data
 */
export function setUserDefinedList ({ conType, conKeyArray }) {
  return request({
    url: `${server}/entry/query/condition/save`,
    method: 'post',
    data: {
      conType,
      conKeyArray
    }
  })
}

/**
 * #=取消审核
 */
export function cancelApply (oid) {
  return request({
    url: `${server}/entry/entryHeadCus/cancelApply`,
    method: 'post',
    params: {
      oid
    }
  })
}

/**
 * #=修改entryHead审阅信息
 * @param idList
 */
export function updateEntryHeadApprove (idList) {
  return request({
    url: `${server}/entry/entryHead/list/updateApprove`,
    method: 'post',
    params: {
      idList
    }
  })
}

/**
 * #=修改entryDocHead审阅信息
 * @param data
 */
export function entryHeadApprove (data) {
  return request({
    url: `${server}/entry/entryHead/list/approve`,
    method: 'post',
    data: qs.stringify(data)
  })
}

/**
 * #=查询EntryHead详情数据
 * @param data
 */
export function entryFillBackDecInfo (data) {
  return request({
    url: `${server}/entry/entryHead/fillBackDecInfo`,
    method: 'post',
    data: data
  })
}

/**
 * #=同步到货通知
 * @param data
 */
export function synNoticeArrival (oid) {
  return request({
    url: `${server}/entry/entryHead/synNoticeArrival?oid=${oid}`,
    method: 'post'
  })
}

/**
 * #=HS编码涉证预警
 * @param data
 */
export function checkHSCode (data) {
  return request({
    url: `${server}/entry/entryHead/list/checkHSCode`,
    method: 'post',
    data: data
  })
}

/**
 * #=申报单价预警
 * @param data
 */
export function checkDeclPrice (data) {
  return request({
    url: `${server}/entry/entryHead/checkDeclPrice`,
    method: 'post',
    data: data
  })
}

/**
 * #=报关状态查询
 * @params
 */
export function entryHeadStatusList (data) {
  return request({
    url: `${server}/entry/entryHeadStatus/list`,
    method: 'post',
    data
  })
}

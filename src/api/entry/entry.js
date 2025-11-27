import request from '@/utils/request'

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
      seqNo,
    },
  })
}

export function getBodyList (seqNo) {
  return request({
    url: `${server}/entry/entryList/selectEntryList`,
    method: 'get',
    params: {
      seqNo,
    },
  })
}

/**
 * #=获取报关单预录入列表
 * @params
 */
export function getPreEntryList (params) {
  return request({
    url: `${server}/entry/entryHead/list`,
    method: 'get',
    params,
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
  return request({
    url: `${server}/entry/entryHeadCus/list`,
    method: 'get',
    params: {
      ...params,
      sort: undefined,
      sortOrder: undefined,
    },
  })
}
/**
 * #=导出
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
    url: `/entry/entryHead/exportExcel`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
 * #=保存自定义查询列表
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
 * #=获取报关员信息
 * @params
 */
export function getEntrySignDetail (params) {
  return request({
    url: `${server}/entry/entrysign/selectByUserId`,
    method: 'get',
    params: {
      ...params,
    },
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
    data,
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
      regCoCgac,
    },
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
      copGbCode,
    },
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
      entName,
    },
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
    params,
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
    params,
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
    params,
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
    params,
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
      setupCode,
    },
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
      dclTime,
    },
  })
}

/**
 * #=获取自定义查询列表
 */
export function getUserDefinedList () {
  return request({
    url: `${server}/entry/query/condition`,
    method: 'get',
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
      conKeyArray,
    },
  })
}

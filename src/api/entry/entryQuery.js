/**
 * #=报关单查询
 * #=导入(Excel导入)
 * #=存为模板
 * #=模版列表
 * #=模版引入
 * #=获取报关单数据状态
 * #=报关单状态修改（内部审单，企业复核）
 * #=报关单数据状态修改（转报关员）
 */
import request from '@/utils/request'

const baseApi = process.env.VUE_APP_BASE_API
const service = '/entry'

/**
 * #=报关单查询
 * @param params
 */
export function getList (params) {
  return request({
    url: `${service}/entry/query/list`,
    method: 'get',
    params,
  })
}

/**
 * #=导入(Excel导入)
 * @param seqNo
 */

/*
export function entryImportExcel (seqNo) {
  return request({
    url: `${service}/entry/import/import`,
    method: 'get',
    seqNo
  })
}
*/

/**
 * #=存为模板
 * @param seqNo
 * @param tmplTitle
 */
export function entrytmplAdd ({ seqNo, type, tmplTitle }) {
  return request({
    url: `${service}/entrytmpl/list/add`,
    method: 'post',
    data: {
      seqNo,
      type,
      tmplTitle
    },
  })
}

/**
 * #=模版列表
 * @param entCode
 * @param ieFlag
 */
export function entrytmplList ({ entCode, ieFlag }) {
  return request({
    url: `${service}/entrytmpl/list`,
    method: 'get',
    params: {
      entCode,
      ieFlag,
    },
  })
}

/**
 * #=模版引入
 * @param id
 * @param seqNo
 */
export function entrytmplImport ({ id, seqNo, ieFlag }) {
  return request({
    url: `${service}/entrytmpl/list/${id}/import`,
    method: 'get',
    params: {
      seqNo,
      ieFlag,
    },
  })
}

/**
 *  #=获取报关单数据状态
 * @param {string} seqNo  报关单单据编号
 */
export function entryStatusView (seqNo) {
  return request({
    url: `${service}/entry/status/${seqNo}/view`,
    method: 'get',
  })
}

/**
 * #=报关单状态修改（内部审单，企业复核）
 * @param seqNo           报关单单据编号
 * @param chkStatus       报关单状态（IN:内部审批，ER:企业复审）
 * @param statusContent   复核信息
 * @param isEntryExamine  是否为审单人
 */
export function entryStatusUpdate ({ seqNo, chkStatus, statusContent, isEntryExamine }) {
  return request({
    url: `${service}/entry/status/update`,
    method: 'put',
    params: {
      seqNo,
      chkStatus,
      statusContent,
      isEntryExamine: isEntryExamine ? 'TRUE' : 'FALSE',
    },
  })
}

/**
 *  #=报关单数据状态修改（转报关员）
 * @param {string} seqNo  报关单单据编号
 */
export function entryStatusUpdateBySeqNo (seqNo) {
  return request({
    url: `${service}/entry/status/updateBySeqNo`,
    method: 'put',
    params: {
      seqNo,
    },
  })
}

/**
 *  #=报关单Excel导入地址
 */
export function entryImportExcelPath () {
  return `${baseApi + service}/entry/import/import`
}

/**
 *  #=报关单Excel导入地址
 */
export function entryImportExcelPath2 () {
  return `${baseApi + service}/entry/entryHeadI/excelImport`
}

/**
 *  #=报关单Ai导入
 */
export function entryImportAi (data) {
  return request({
    url: `${service}/entry/import/importAI`,
    method: 'post',
    data,
  })
}

import request from '@/utils/request'
import { downloadFile } from '@/utils/download'
import qs from 'qs'

/* #=====进出口资料表头api===== */

const baseUrl = '/sas/sasDocHead'
const copUrl = '/zc/copExpDecDclBsc'
const copDtUrl = '/zc/copExpDecDclDt'
const service = process.env.VUE_APP_BASE_API

/**
 * #=分页查询sasDocHead
 * @param params
 */
export function getSasDocHeadList (data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data
  })
}
/**
 * #=分页查询sasDocExecution
 * @param params
 */
export function getExecution (params) {
  return request({
    url: `${baseUrl}/list/getExecution`,
    method: 'get',
    params
  })
}
/**
 * 归并后商品导出
 * @param params
 */
export function exportExecutionExcel (params) {
  const url = `${service + baseUrl}/list/exportExecutionExcel`
  downloadFile({
    url,
    params
  })
}
/**
 * #=根据id删除sasDocHead
 * @param id
 */
export function deleteSasDocHead (id) {
  return request({
    url: `${baseUrl}/list/${id}/delete`,
    method: 'delete',
  })
}

/**
 * #=批量删除
 * @param params
 */
export function deleteSasDocHeadByList (params) {
  return request({
    url: `${baseUrl}/list/deleteByList?idList=${params}`,
    method: 'delete',
  })
}

/**
 * #=新增sasDocHead
 * @param data
 */
export function addSasDocHead (data) {
  return request({
    url: `${baseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=修改sasDocHead
 * @param data
 */
export function updateSasDocHead (data) {
  return request({
    url: `${baseUrl}/list/update?updateType`,
    method: 'put',
    data
  })
}

/**
 * #=修改sasDocHead指派人员
 * @param data
 */
export function updateSasDocHeadAssign (data) {
  return request({
    url: `${baseUrl}/list/updateAssign`,
    method: 'post',
    data: qs.stringify(data)
  })
}

/**
 * #=修改sasDocHead审阅信息
 * @param data
 */
export function updateSasDocHeadApprove (data) {
  return request({
    url: `${baseUrl}/list/updateApprove`,
    method: 'post',
    data: qs.stringify(data)
  })
}

/**
 * #=修改sasDocHead退回贷代
 * @param data
 */
export function updateSasDocHeadReturnForwarder (data) {
  return request({
    url: `${baseUrl}/list/returnForwarder`,
    method: 'post',
    data: qs.stringify(data)
  })
}

/**
 * #=修改sasDocHead审阅信息
 * @param data
 */
export function sasDocHeadApprove (data) {
  return request({
    url: `${baseUrl}/list/approve`,
    method: 'post',
    data: qs.stringify(data)
  })
}

/**
 * #=修改sasDocHead退回
 * @param data
 */
export function sasDocHeadBack (data) {
  return request({
    url: `${baseUrl}/list/breakCopDecDcl`,
    method: 'post',
    data: qs.stringify(data)
  })
}

/**
 * #=获取发货人下拉
 */
export function getPullDown (params) {
  return request({
    url: `${baseUrl}/getPullDown`,
    method: 'get',
    params
  })
}

/**
 * #=根据id查询sasDocHead
 * @param params
 */
export function viewSasDocHead (id) {
  return request({
    url: `${baseUrl}/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=表头复制功能
 * @param params
 */
export function copySasDocHead (params) {
  return request({
    url: `${baseUrl}/copyData`,
    method: 'get',
    params
  })
}

/**
 * #=大清单数据接口
 * @param data
 */
export function getSasDocInvList (data) {
  return request({
    url: `/sas/sasDocInvList/list`,
    method: 'post',
    data
  })
}

/**
 * #=大清单数据导出
 * @param params
 */
export function exportSasDocInvList (params) {
  return request({
    url: `/sas/sasDocInvList/list/outputExcel`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
 * #=进出口资料新增初始化
 * @param params
 */
export function templateJumpAdd (params) {
  return request({
    url: `${baseUrl}/list/jumpAdd`,
    method: 'get',
    params
  })
}

/**
 * #=根据进出口标志和监管方式查找核算数据
 * @param params
 */
export function getCodDeducCalc (params) {
  return request({
    url: `/cod/codDeducCalc/getCodDeducCalc`,
    method: 'get',
    params
  })
}

/**
 * #=模板数据下拉
 * @param params
 */
export function getTemplatePullDown (params) {
  return request({
    url: `/sas/sasDocConfig/list/getPullDown`,
    method: 'get',
    params
  })
}

/**
 * #=获取资料编号下拉
 * @param params
 */
export function getDecDocNoPullDown (params) {
  return request({
    url: `${baseUrl}/getDecDocNoPullDown`,
    method: 'get',
    params
  })
}

/**
 * #=复核功能
 * @seqNos {string}
 */
export function setReview (seqNos) {
  return request({
    url: `${baseUrl}/review`,
    method: 'get',
    params: {
      seqNos
    }
  })
}

/**
 * #=撤销复核功能
 * @seqNos {string}
 */
export function setRevokeReview (seqNos) {
  return request({
    url: `${baseUrl}/revokeReview`,
    method: 'get',
    params: {
      seqNos
    }
  })
}

/**
 * #=通过进出口标志过滤监管方式
 * @iEFlag {string}
 */
export function getCodCusTradeList (iEFlag) {
  return request({
    url: `/redis/getCodCusTradeList?iEFlag=${iEFlag}`,
    method: 'get',
  })
}

/**
 * #=企业数据下拉(申报单位)
 */
export function getCopEntInfoList () {
  return request({
    url: `/cop/copEntInfo/getPullDown`,
    method: 'get',
  })
}

/**
 * #=打印料件进出情况
 * @param params
 */
export function getPrintDataByMarkcd (params) {
  return request({
    url: `${baseUrl}/list/printExecution`,
    method: 'get',
    params
  })
}

/**
 * #=获取一般贸易监管方式字符串拼接
*/
export function getGeneralTradeStr () {
  return request({
    url: `/sas/sasDocGeneralTrade/getGeneralTradeStr`,
    method: 'get'
  })
}

/**
 * #=获取一般贸易监管方式下拉
*/
export function getGeneralTradePullDown () {
  return request({
    url: `/sas/sasDocGeneralTrade/getPullDown`,
    method: 'get'
  })
}

/**
 * #=根据seqNo查询CopExpDecDclBsc
 * @param params
 */
export function viewCopExpDecDclBsc (params) {
  return request({
    url: `${copUrl}/list/selectCopDecDclBscBySeqNo`,
    method: 'get',
    params
  })
}

/**
 * #=根据seqNo查询viewCopExpDecDclDt
 * @param params
 */
export function selectCopExpDecDclDt (params) {
  return request({
    url: `${copDtUrl}/list/selectBySeqNo`,
    method: 'get',
    params
  })
}

/**
 * #=校验数据
 * @seqNos {string}
 */
export function checkData (seqNos) {
  return request({
    url: `${baseUrl}/checkData`,
    method: 'get',
    params: {
      seqNos
    }
  })
}

/**
 * #=修改sasDocHead撤销通过
 * @param params
 */
export function revokeApprove (params) {
  return request({
    url: `${baseUrl}/list/revokeApprove`,
    method: 'post',
    params
  })
}

/**
 * #=知识产权预警
 * @seqNo {string}
 */
export function checkKnowledge (seqNo) {
  return request({
    url: `${baseUrl}/checkKnowledge`,
    method: 'get',
    params: {
      seqNo
    }
  })
}

/**
 * #=补充备案信息
 * @param seqNo
 */
export function supplementRecordInfo (seqNo) {
  return request({
    url: `${baseUrl}/list/supplementRecordInfo`,
    method: 'put',
    params: {
      seqNo: seqNo
    }
  })
}

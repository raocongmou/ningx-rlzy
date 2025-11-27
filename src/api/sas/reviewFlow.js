import request from '@/utils/request'

/* #=====复核流程表 api===== */

// const baseUrl = '/sas/sasReviewFlow'

/**
 * #=分页查询sasReviewFlow
 * @param params
 */
export function getList (params) {
  return request({
    url: `/sas/sasReviewFlow/list`,
    method: 'get',
    params
  })
}

/**
 * #=单证复核(审核))
 * @param data
 */
export function documentReview (data) {
  return request({
    url: `/sas/sasReviewFlow/documentReview`,
    method: 'post',
    data
  })
}

/**
 * #=单证退单(退审核)
 * @param data
 */
export function retreatDocumentReview (data) {
  return request({
    url: `/sas/sasReviewFlow/retreatDocumentReview`,
    method: 'post',
    data
  })
}

export function selectSasReviewLogList (data) {
  return request({
    url: `/sas/sasReviewLog/list?billOid=${data.billOid}`,
    method: 'get',
  })
}

/**
 * #=查询单证复核流程高阶主管
 * @param oid
 */
export function selectMaxReviewrLevel (oid) {
  return request({
    url: `/sas/sasReviewSettingPerson/list/selectMaxReviewrLevel`,
    method: 'get',
    params: {
      oid
    }
  })
}

/**
 * #=查询单证复核流程节点
 * @param params
 */
export function selectReviewrLevelNode (params) {
  return request({
    url: `/sas/sasReviewSettingPerson/list/selectReviewrLevelNode`,
    method: 'get',
    params
  })
}

/**
 * #=查询单证复核存在未(最终审批或退单) data:true 是 false 否
 * @param oid 单证复核流程设定OID
 */
export function selectReviewrTypeIsExis (oid) {
  return request({
    url: `/sas/sasReviewFlow/list/selectReviewrTypeIsExis`,
    method: 'get',
    params: {
      oid
    }
  })
}

/**
 * #=单据流程日志表
 * @param params
 */
export function getReviewLog (params) {
  return request({
    url: `/sas/sasReviewrStatusLog/getListByBillNo`,
    method: 'get',
    params
  })
}

/**
 * #=复核日志表
 * @param params
 */
export function getReviewProcessLog (params) {
  return request({
    url: `/sas/sasReviewLog/list`,
    method: 'get',
    params
  })
}

/**
 * #=提转复核
 * @param data
 */
export function referralReview (data) {
  return request({
    url: `/sas/sasReviewFlow/referralReview`,
    method: 'post',
    data: {
      ...data,
      decDate: data.decDate && data.decDate + ' 00:00:00',
    }
  })
}

/**
 * #=获取当前单据类型的复核流程
 * @param {string} reviewrType 复核类型
 * @param {string} status 启用状态
 */
export function selectSasReviewSettingStartList (params) {
  return request({
    url: `/sas/sasReviewSetting/list/selectSasReviewSettingStartList`,
    method: 'get',
    params,
  })
}

/**
 * 单证复核导出
 * @param params
 */
export function exportTenExcel (params) {
  return request({
    url: `/sas/sasReviewFlow/list/exportReviewFlowExcel`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
 * #=根据billOid查询
 * @param billOid
 */
export function getSasReviewFlowByBillOid (billOid) {
  return request({
    url: `/sas/sasReviewFlow/list/${billOid}/viewByBillOid`,
    method: 'get',
  })
}

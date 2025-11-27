import request from '@/utils/request'

/* #=====商业发票 api===== */

/**
 * #=发票分页查询commercialInvoice
 */
export function getCommercialInvoiceList (params) {
  return request({
    url: '/sas/sasCommercialInvoice/list',
    method: 'post',
    params
  })
}

/**
 * #=发票
 */
export function getCommercialInvoiceByID (id) {
  return request({
    url: `/sas/sasCommercialInvoice/list/${id}/view`,
    method: 'get',
    id
  })
}

/**
 * #=发票商品分页查询commercialInvoiceDt
 */
export function getCommercialInvoiceDtList (params) {
  return request({
    url: '/sas/sasCommercialInvoiceDt/list',
    method: 'post',
    params
  })
}

/**
 * #=新增发票详情
 * @param params
 */
export function addCommercialInvoice (data) {
  return request({
    url: '/sas/sasCommercialInvoice/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改发票详情
 * @param params
 */
export function updateCommercialInvoice (data) {
  return request({
    url: '/sas/sasCommercialInvoice/list/update',
    method: 'put',
    data
  })
}

/**
 * #=修改发片关联的报关单号
 * @param params
 */
export function updateEntryNo (data) {
  return request({
    url: '/sas/sasCommercialInvoice/list/updateEntryNo',
    method: 'put',
    data
  })
}

/**
 * #=批量删除
 * @param params
 */
export function deleteCommercialInvoiceBy (idList) {
  return request({
    url: `/sas/sasCommercialInvoice/list/deleteByList?idList=${idList}`,
    method: 'post'
  })
}

/**
 * #=新增商业发票表体
 * @param params
 */
export function addCommercialInvoiceBody (data) {
  return request({
    url: '/sas/sasCommercialInvoiceDt/list/add',
    method: 'post',
    data
  })
}

/**
 * #=更新表体数据
 * @param data
 */
export function updateCommercialInvoiceBody (data) {
  return request({
    url: '/sas/sasCommercialInvoiceDt/list/update',
    method: 'put',
    data
  })
}

/**
 * #=根据id删除表体
 * @param id
 */
export function deleteCommercialInvoiceBody (data) {
  return request({
    url: `/sas/sasCommercialInvoiceDt/list/${data}/delete`,
    method: 'post',
  })
}

/**
 * #=根据id，获取表头表体信息，打印使用
 * @param id
 */
export function printInvoiceData (oid) {
  return request({
    url: `/sas/sasCommercialInvoice/${oid}/printCommercialInvoice`,
    method: 'get',
  })
}

/**
 * #=查询商品下一个序号
 * @param seqNo
 */
export function getNextSerialNo (seqNo) {
  return request({
    url: `/sas/sasCommercialInvoiceDt/list/getNextSerialNo?seqNo=${seqNo}`,
    method: 'post'
  })
}

/**
 * #=查询可关联生成发票的信息
 * @param params
 */
export function getRelationList (params) {
  return request({
    url: `/sas/sasCommercialInvoice/list/getRelationList`,
    method: 'post',
    params
  })
}

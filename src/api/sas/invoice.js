import request from '@/utils/request'
import { formExport } from '@/utils/index'

const BASE_API = process.env.VUE_APP_BASE_API

/* #=====外发加工收发货单api===== */

const baseBscUrl = '/sas/sasInvoiceBsc/list' // 预录入表基础url
const baseCusUrl = '/sas/sasInvoiceCusBsc/list' // 正式表基础url
const baseHisUrl = '/sas/sasInvoiceHisBsc/list' // 历史表基础url
const baseBodyUrl = '/sas/sasInvoiceDt/list' // 表体基础url

/**
 * #=预录入列表
 * @param params
 */
export function getInvoiceBscList (params) {
  return request({
    url: `${baseBscUrl}`,
    method: 'get',
    params
  })
}

/**
 * #=正式数据列表
 * @param params
 */
export function getInvoiceCusList (params) {
  return request({
    url: `${baseCusUrl}`,
    method: 'get',
    params
  })
}

/**
 * #=历史数据列表
 * @param params
 */
export function getInvoiceHisList (params) {
  return request({
    url: `${baseHisUrl}`,
    method: 'get',
    params
  })
}

/**
 * #=预录入列表-删除
 * @param id
 */
export function deleteInvoiceBscList (id) {
  return request({
    url: `${baseBscUrl}/${id}/delete`,
    method: 'delete',
  })
}

/**
 * #=预录入列表-新增
 * @param {object} data
 */
export function addInvoiceBscList (data) {
  return request({
    url: `${baseBscUrl}/add`,
    method: 'post',
    data
  })
}

/**
 * #=预录入列表-修改
 * @param {object} data
 */
export function updateInvoiceBscList (data) {
  return request({
    url: `${baseBscUrl}/update`,
    method: 'put',
    data
  })
}

/**
 * #=-查阅
 * @param {string} id
 * @param {string} tabType tab标记 预录入、正式、历史
 */
export function viewInvoiceBscList (id, tabType) {
  return request({
    url: `/sas/sasInvoice${tabType}/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=-收货单申报前检查
 * @param {string} billNo 申请编号
 */
export function declareCheck (billNo) {
  return request({
    url: `${baseBscUrl}/declareCheck`,
    method: 'get',
    params: {
      billNo
    }
  })
}

/**
 * #=-申报
 * @param {object} data
 */
export function declare (data) {
  return request({
    url: `${baseBscUrl}/declare`,
    method: 'post',
    data
  })
}

/**
 * #=打印
 * @param {string} oid 主键
 * @param {string} type 是否为预录入表，默认为预录入表，1-预录入表，2-正式表，非1&非2&不为空-历史表
 */
export function exportInvoiceList (oid, type) {
  let params = {
    oid,
    type
  }
  const url = `${BASE_API}/sas/sasInvoiceBsc/export`
  formExport(url, true, 'get', params)
}

/**
 * #=按企业编号查询收发货单编号
 * @param {string} docType 业务类型
 * @param {string} optype 列表类型预录入，正式，历史（Bsc,CusBsc,HisBsc）
 */
export function getSelectSasInvoiceBscByBillNoList (docType, optype) {
  return request({
    url: `/sas/sasInvoice${optype}/list/selectSasInvoiceBscByBillNoList`,
    method: 'get',
    params: {
      docType
    }
  })
}

/* #=====外发加工收发货单表体api===== */

/**
 * #=表体列表
 * @param params
 */
export function getInvoiceDtList (params) {
  const tabType = params.tabType.replace('Bsc', '')
  delete params.tabType
  return request({
    url: `/sas/sasInvoice${tabType}Dt/list`,
    method: 'get',
    params
  })
}

/**
 * #=表体-删除
 * @param id
 */
export function deleteInvoiceDtList (id) {
  return request({
    url: `${baseBodyUrl}/${id}/delete`,
    method: 'delete',
  })
}

/**
 * #=表体-新增
 * @param {object} data
 */
export function addInvoiceDtList (data) {
  return request({
    url: `${baseBodyUrl}/add`,
    method: 'post',
    data
  })
}

/**
 * #=表体-修改
 * @param {object} data
 */
export function updateInvoiceDtList (data) {
  return request({
    url: `${baseBodyUrl}/update`,
    method: 'put',
    data
  })
}

/**
 * #=表体-查阅
 * @param id
 */
export function viewInvoiceDtList (id, tabType) {
  return request({
    url: `/sas/sasInvoice${tabType}Dt/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=根据seq查询最大商品序号
 * @param {string} seqNO
 */
export function getMaxGdsSeqno (seqNO) {
  return request({
    url: `${baseBodyUrl}/${seqNO}/getMaxGdsSeqno`,
    method: 'get',
  })
}

/**
 * #=根据手册编号和序号查询手册正式料件
 * @param {string} emlNo
 * @param {string} gdsSeqno
 */
export function getSelectByEmlNoAndGdsSeqno (emlNo, gdsSeqno) {
  return request({
    url: `/npts/nptsEmlCusImg/list/selectByEmlNoAndGdsSeqno`,
    method: 'get',
    params: {
      emlNo,
      gdsSeqno
    }
  })
}

/**
 * #=根据料件标志和归并后序号(备案序号)查询归并商品
 * @param {string} gdsSeqno
 */
export function getSelectByGMarkAndGdsSeqno (gdsSeqno) {
  return request({
    url: `/erp/erpGoodsTen/list/selectByGMarkAndGdsSeqno`,
    method: 'get',
    params: {
      gMark: 'I',
      gdsSeqno
    }
  })
}

/**
 * #=查询可申报数量(仅支持手册)
 * @param {string} emlNo 手册编号 || 申请表编号
 * @param {string} gdsSeqno 备案序号
 * @param {string} seqNo 收发货单据编号
 * @param {string} billTypecd 收发货标志（收货：S,发货：F）
 * @param {string} oid 表体OID(修改操作时需要传)
 */
export function getSelectSasInvoiceBscDclQty (emlNo, gdsSeqno, seqNo, billTypecd, oid) {
  let apiName = billTypecd === 'S' ? 'selectSasInvoiceBscDclQtyS' : 'selectSasInvoiceBscDclQty'
  let extraParams = billTypecd === 'S' ? { gcdNo: emlNo } : { emlNo: emlNo }
  return request({
    url: `/sas/sasInvoiceCusBsc/list/${apiName}`,
    method: 'get',
    params: {
      ...extraParams,
      gdsSeqno,
      seqNo,
      oid
    }
  })
}
/**
 * #=按备案编号查询发货单料件序号列表（收货使用）
 * @param {string} gcdNo 备案编号
 */
export function geSelectSasInvoiceCusBscByOriactGdsSeqnoList (gcdNo) {
  return request({
    url: `/sas/sasInvoiceCusDt/list/selectSasInvoiceCusBscByOriactGdsSeqnoList`,
    method: 'get',
    params: {
      gcdNo
    }
  })
}

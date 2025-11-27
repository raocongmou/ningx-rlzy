import request from '@/utils/request'
const baseURL = process.env.VUE_APP_BASE_API

/**
 * #=查询减免税【成品入库】列表
 */
export function getZcJmsProduceInList (params) {
  return request({
    url: '/zc/zcJmsPduinsheet/list',
    method: 'get',
    params
  })
}
/**
 * #=减免税【成品入库】-获取EAS数据
 */
export function getZcJmsProduceInDatasFromEAS () {
  return request({
    url: '/zc/zcJmsPduinsheet/list',
    method: 'get'
  })
}
/**
 * #=导出减免税【成品入库】信息
 */
export function exportZcJmsProduceInList (data) {
  return request({
    url: '/zc/zcJmsPduinsheet/export',
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=减免税【成品入库】-导入API
 */
export function getZcJmsProduceInUploadUrl () {
  return `${baseURL}/zc/zcJmsPduinsheet/import`
}

/** ********************成品出库API***************************/
/**
 * #=查询减免税【成品出库】列表
 */
export function getZcJmsProduceOutList (params) {
  return request({
    url: '/zc/zcJmsPduoutsheet/list',
    method: 'get',
    params
  })
}
/**
 * #=减免税【成品出库】-获取EAS数据
 */
export function getZcJmsProduceOutDatasFromEAS () {
  return request({
    url: '/zc/zcJmsPduoutsheet/list',
    method: 'get'
  })
}
/**
 * #=导出减免税【成品出库】信息
 */
export function exportZcJmsProduceOutList (data) {
  return request({
    url: '/zc/zcJmsPduoutsheet/export',
    method: 'post',
    responseType: 'blob',
    data
  })
}
/**
 * #=减免税【成品出库】-导入API
 */
export function getZcJmsProduceOutUploadUrl () {
  return `${baseURL}/zc/zcJmsPduoutsheet/import`
}

/** ********************成品库存情况API***************************/
/**
 * #=查询减免税【成品库存情况】列表
 */
export function getZcJmsProduceStockList (params) {
  return request({
    url: '/zc/zcJmsPduinsheet/stockList',
    method: 'get',
    params
  })
}
/**
 * #=导出减免税【成品库存情况】列表信息
 */
export function exportZcJmsProduceStockList (data) {
  return request({
    url: '/zc/zcJmsPduinsheet/exportStock',
    method: 'post',
    responseType: 'blob',
    data
  })
}

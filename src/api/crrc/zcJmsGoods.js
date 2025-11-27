import request from '@/utils/request'
const baseURL = process.env.VUE_APP_BASE_API

/**
 * #=查询减免税【货物入库】列表
 */
export function getZcJmsGoodsInList (params) {
  return request({
    url: '/zc/zcJmsGdsinsheet/list',
    method: 'get',
    params
  })
}

/**
 * #=导出减免税【货物入库】信息
 */
export function exportZcJmsGoodsInList (data) {
  return request({
    url: '/zc/zcJmsGdsinsheet/export',
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=减免税【货物入库】-获取EAS数据
 */
export function getZcJmsGoodsInDatasFromEAS () {
  return request({
    url: '/zc/zcJmsGdsinsheet/list',
    method: 'get'
  })
}

/**
 * #=减免税【货物入库】-导入API
 */
export function getZcJmsGoodsInUploadUrl () {
  return `${baseURL}/zc/zcJmsGdsinsheet/import`
}

/** ***************************货物领料（出库）API***********************************/
/**
 * #=查询减免税【货物出库】列表
 */
export function getZcJmsGoodsOutList (params) {
  return request({
    url: '/zc/zcJmsGdsoutsheet/list',
    method: 'get',
    params
  })
}

/**
 * #=导出减免税【货物出库】信息
 */
export function exportZcJmsGoodsOutList (data) {
  return request({
    url: '/zc/zcJmsGdsoutsheet/export',
    method: 'post',
    responseType: 'blob',
    data
  })
}

/**
 * #=减免税【货物出库】-获取EAS数据
 */
export function getZcJmsGoodsOutDatasFromEAS () {
  return request({
    url: '/zc/zcJmsGdsoutsheet/list',
    method: 'get'
  })
}

/**
 * #=减免税【货物出库】-导入API
 */
export function getZcJmsGoodsOutUploadUrl () {
  return `${baseURL}/zc/zcJmsGdsoutsheet/import`
}

/** ***************************货物库存情况API***********************************/
/**
 * #=查询减免税【货物库存情况】列表
 */
export function getZcJmsGoodsStockList (params) {
  return request({
    url: '/zc/zcJmsGdsinsheet/stockList',
    method: 'get',
    params
  })
}
/**
* #=导出减免税【货物库存情况】列表信息
*/
export function exportZcJmsGoodsStockList (data) {
  return request({
    url: '/zc/zcJmsGdsinsheet/exportStock',
    method: 'post',
    responseType: 'blob',
    data
  })
}

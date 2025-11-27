/** 预出口数量计算情况
 * #=显示预出口数量的列表
 * #=删除选中的预出口单据
 * #=预出口商品导入
 */
import request from '@/utils/request'
import { JsonSerialize } from '@/utils/commonFn'

const BASE_API = process.env.VUE_APP_BASE_API
// const service = '/temp'
const service = ''

/**
 * #=显示预出口数量的列表
 */
export function repPreExportDtList (params) {
  return request({
    url: `${service}/rep/repPreExportDt/list`,
    method: 'post',
    params
  })
}

/**
 * #=删除选中的预出口单据
 */
export function deleteByList (idList) {
  return request({
    url: `${service}/rep/repPreExportDt/deleteByList`,
    method: 'post',
    params: {
      idList
    }
  })
}

/**
 * #=预出口商品导入
 */
export function repPreExportDtImport (params) {
  return `${BASE_API + service}/rep/repPreExportDt/import?${JsonSerialize(params) || ''}`
}

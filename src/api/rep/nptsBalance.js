/** 手册实际账平衡功能
 * #=获取手册账平衡料件库存情况
 */
import request from '@/utils/request'
import { JsonSerialize } from '@/utils/commonFn'
import { formExport } from '@/utils/index'

const BASE_API = process.env.VUE_APP_BASE_API
const service = ''

/**
 * #=获取手册账平衡料件库存情况
 */
export function getImgStock (params) {
  return request({
    url: `${service}/rep/nptsBalance/getImgStock`,
    method: 'get',
    params
  })
}

/**
 * #=获取手册账平衡成品情况
 */
export function getNptsBalanceExg (params) {
  return request({
    url: `${service}/rep/nptsBalance/getNptsBalanceExg`,
    method: 'get',
    params
  })
}

/**
 * #=获取手册账平衡料件情况
 */
export function getNptsBalanceImg (params) {
  return request({
    url: `${service}/rep/nptsBalance/getNptsBalanceImg`,
    method: 'get',
    params
  })
}

/**
 * #=导入手册账平衡料件库存情况
 */
export function nptsBalanceImport (params = {}) {
  return `${BASE_API + service}/rep/nptsBalance/import?${JsonSerialize(params) || ''}`
}

/**
 * #=导出手册账平衡料件情况
 */
export function nptsBalanceReport (params = {}) {
  const url = `${service}/rep/nptsBalance/report`
  formExport(`${BASE_API + url}?${JsonSerialize(params) || ''}`, true)
}

/**
 * #=手册平衡表预出口数量 导入
 */
export function nptsBalancePreoutImport (params = {}) {
  return `${BASE_API}/rep/repNptsBalancePreout/importExcel?${JsonSerialize(params) || ''}`
}

/**
 * #=根据id查询手册平衡表预出口数量
 */
export function getNptsBalancePreout (data) {
  return request({
    url: `/rep/repNptsBalancePreout/list`,
    method: 'post',
    data
  })
}

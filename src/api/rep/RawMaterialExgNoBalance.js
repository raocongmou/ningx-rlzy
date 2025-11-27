import request from '@/utils/request'

/* #=====原料件货号级平衡===== */

const baseUrl = '/rep/repRawMaterialExgNoBalance'
// const service = process.env.BASE_API

/**
 * #=分页查询sasDocExecution
 * @param params
 */
export function getExecution (params) {
  return request({
    url: `${baseUrl}/getExecution`,
    method: 'get',
    params
  })
}
/**
 * #=打印原料件货号级平衡
 * @param params
 */
export function getPrintDataByMarkcd (params) {
  return request({
    url: `${baseUrl}/print`,
    method: 'get',
    params
  })
}

/**
 * 根据录入企业编码查找所有的加贸账册编号
 */
export function emsNoImgList (params) {
  return request({
    url: `/rep/imgExecution/emsNoList?showType=${params}`,
    method: 'get'
  })
}
/**
 * #=导出原料件货号级平衡
 * @param params
 */
export function exportExcel (params) {
  return request({
    url: `${baseUrl}/exportExcel`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
   * 根据加贸账册编号查询盘点日期
   */
export function selectErpInventoryHeadList (params) {
  return request({
    url: `/erp/erpInventoryHead/list/selectEinventoryTimeList?emsNo=${params}`,
    method: 'get',
  })
}

// import request from '@/utils/request'

// const baseApi = process.env.VUE_APP_BASE_API
import request from '@/utils/request'

/**
 * #=船信息查询
 * @param params
 */
export function getShipInformation (params) {
  return request({
    url: `/sas/sasLading/queryBoxInformation`,
    method: 'get',
    params
  })
}

/**
 * #=船公司查询
 * @param params
 */
export function queryShipCompany () {
  return request({
    url: `/sas/sasLading/queryShipCompany`,
    method: 'get',
  })
}

/**
 * #=船期查询
 * @param params
 */
export function queryDecl (params) {
  return request({
    url: `/sas/sasLading/queryDecl`,
    method: 'get',
    params
  })
}

/**
 * #=舱单录入
 * @param params
 */
export function declareSasLading (params) {
  return request({
    url: `/sas/sasLading/declareSasLading`,
    method: 'get',
    params
  })
}

/**
 * #=舱单查询
 * @param params
 */
export function querySasLading (params) {
  return request({
    url: `/sas/sasLading/querySasLading`,
    method: 'get',
    params
  })
}

/**
 * #=舱单删除
 * @param params
 */
export function deleteSasLading (params) {
  return request({
    url: `/sas/sasLading/deleteSasLading`,
    method: 'DELETE',
    params
  })
}

/**
 * #=申报
 * @param data
 */
export function addSasLading (data) {
  return request({
    url: `/sas/sasLading/addSasLading`,
    method: 'post',
    data
  })
}

/**
 * #=修改
 * @param data
 */
export function updateSasLading (data) {
  return request({
    url: `/sas/sasLading/updateSasLading`,
    method: 'post',
    data
  })
}

/**
 * #=海运舱单列表
 * @param params
 */
export function listSasLading (params) {
  return request({
    url: `/sas/sasLading/listSasLading`,
    method: 'get',
    params
  })
}

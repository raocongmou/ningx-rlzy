import request from '@/utils/request'

const BaseUrl = '/erp/erpEntCurr'

/**
 * 查询列表
 * @param {*} params
 */
export function getErpEntCurrList (params) {
  return request({
    url: `${BaseUrl}/list`,
    method: 'get',
    params
  })
}

/**
 * 查阅数据
 * @param {*} id
 */
export function viewErpEntCurr (id) {
  return request({
    url: `${BaseUrl}/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=批量删除
 * @param params
 */
export function deleteErpEntCurr (idList) {
  return request({
    url: `${BaseUrl}/list/deleteByList`,
    method: 'delete',
    params: {
      idList
    },
  })
}

/**
 * 新增
 * @param {*} data
 */
export function addErpEntCurr (data) {
  return request({
    url: `${BaseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * 修改
 * @param {*} data
 */
export function updateErpEntCurr (data) {
  return request({
    url: `${BaseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * 导入
 */
export function importErpEntCurr () {
  return `/api${BaseUrl}/import`
}

/**
 * #=导出
 * @param data
 */
export function exportCollectCount (data) {
  return request({
    url: `${BaseUrl}/export`,
    method: 'post',
    responseType: 'blob',
    data,
  })
}

/**
 * 查询下拉
 * @param {*} params
 */
export function entCurrList (params) {
  return request({
    url: `${BaseUrl}/entCurrList`,
    method: 'get',
    params
  })
}

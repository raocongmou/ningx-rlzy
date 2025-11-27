import request from '@/utils/request'

const BaseUrl = '/erp/erpEntUnit'

/**
 * 查询列表
 * @param {*} params
 */
export function getErpEntUnitList (params) {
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
export function viewErpEntUnit (id) {
  return request({
    url: `${BaseUrl}/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=批量删除
 * @param params
 */
export function deleteErpEntUnit (idList) {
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
export function addErpEntUnit (data) {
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
export function updateErpEntUnit (data) {
  return request({
    url: `${BaseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * 导入
 */
export function importErpEntUnit () {
  return `/api${BaseUrl}/list/import`
}

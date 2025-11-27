import request from '@/utils/request'

/**
 * #=分页查询发票数据表(表头)
 */
export function selectSasInvHeadList (params) {
  return request({
    url: '/sas/sasInvHead/list',
    method: 'get',
    params,
  })
}

/**
 * #=根据id查询发票数据表(表头)
 */
export function selectSasInvHeadById (id) {
  return request({
    url: `/sas/sasInvHead/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=新增发票数据表(表头)
 */
export function addSasInvHead (data) {
  return request({
    url: '/sas/sasInvHead/list/add',
    method: 'post',
    data,
  })
}

/**
 * #=修改发票数据表(表头)
 */
export function updateSasInvHead (data) {
  return request({
    url: '/sas/sasInvHead/list/update',
    method: 'put',
    data,
  })
}

/**
 * #=批量删除发票数据表(表头)
 */
export function deleteSasInvHeadByList (idList) {
  return request({
    url: '/sas/sasInvHead/list/deleteByList',
    method: 'delete',
    params: {
      idList,
    },
  })
}

/**
 * #=导出发票
 */
export function exportExcel (params) {
  return request({
    url: '/sas/sasInvHead/list/exportExcel',
    method: 'get',
    responseType: 'blob',
    params,
  })
}

/**
 * #=导入发票
 */
export function getImportUrl () {
  return process.env.VUE_APP_BASE_API + '/sas/sasInvHead/list/importExcel'
}

export default {
  query: selectSasInvHeadList,
  queryById: selectSasInvHeadById,
  delete: deleteSasInvHeadByList,
  insert: addSasInvHead,
  update: updateSasInvHead,
}

import request from '@/utils/request'

/**
 * #=分页查询发票数据表(表体)
 */
export function selectSasInvDtList (params) {
  return request({
    url: '/sas/sasInvDt/list',
    method: 'get',
    params,
  })
}

/**
 * #=根据id查询发票数据表(表体)
 */
export function selectSasInvDtById (id) {
  return request({
    url: `/sas/sasInvDt/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=新增发票数据表(表体)
 */
export function addSasInvDt (data) {
  return request({
    url: '/sas/sasInvDt/list/add',
    method: 'post',
    data,
  })
}

/**
 * #=修改发票数据表(表体)
 */
export function updateSasInvDt (data) {
  return request({
    url: '/sas/sasInvDt/list/update',
    method: 'put',
    data,
  })
}

/**
 * #=批量删除发票数据表(表体)
 */
export function deleteSasInvDtByList (idList) {
  return request({
    url: '/sas/sasInvDt/list/deleteByList',
    method: 'delete',
    params: {
      idList,
    },
  })
}

/**
 * #=修改汇率(表体)
 */
export function updateSasInvDtCurrRate ({ seqNo, exchangeDate }) {
  return request({
    url: '/sas/sasInvDt/list/updateSasInvDtCurrRate',
    method: 'put',
    params: {
      seqNo,
      exchangeDate,
    },
  })
}

/**
 * #=导出表体
 */
export function exportExcel (params) {
  return request({
    url: '/sas/sasInvDt/list/exportExcel',
    method: 'get',
    responseType: 'blob',
    params,
  })
}

/**
 * #=进境单证册备案申请表货物信息导入
 */
export function getImportUrl () {
  return process.env.VUE_APP_BASE_API + '/zc/zcAtaComelist/import'
}

export default {
  query: selectSasInvDtList,
  queryById: selectSasInvDtById,
  delete: deleteSasInvDtByList,
  insert: addSasInvDt,
  update: updateSasInvDt,
}

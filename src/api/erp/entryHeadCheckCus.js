import request from '@/utils/request'

/**
 * 分页查询货代报关行查验查获原因
 */
export function selectEntryHeadCheckCusList (data) {
  return request({
    url: '/rep/entryHeadCheckCus/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询货代报关行查验查获原因
 */
export function selectEntryHeadCheckCusById (id) {
  return request({
    url: `rep/entryHeadCheckCus/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增货代报关行查验查获原因
 */
export function addEntryHeadCheckCus (data) {
  return request({
    url: '/rep/entryHeadCheckCus/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改货代报关行查验查获原因
 */
export function updateEntryHeadCheckCus (data) {
  return request({
    url: '/rep/entryHeadCheckCus/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除货代报关行查验查获原因
 */
export function deleteEntryHeadCheckCusByList (idList) {
  return request({
    url: '/rep/entryHeadCheckCus/list/deleteByList',
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * 导出查询货代报关行查验查获原因
 */
export function exportEntryHeadCheckCusList (params) {
  return request({
    url: '/rep/entryHeadCheckCus/exportEntryHeadCheckCusList',
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
 * 查询报关单数量占比列表
 */
export function selectEntryNumsInfo (params) {
  return request({
    url: '/rep/entryHeadCheckCus/selectEntrtNumsInfo',
    method: 'get',
    params
  })
}

/**
 * 查询报关单申报时间
 */
export function selectDclTimeByentryId (entryId) {
  return request({
    url: '/rep/entryHeadCheckCus/selectDclTimeByentryId',
    method: 'get',
    params: {
      entryId
    }
  })
}

/**
 * 批量新增货代报关行查验查获原因
 */
export function addBatch (data) {
  return request({
    url: '/rep/entryHeadCheckCus/list/addBatch',
    method: 'post',
    data
  })
}

/**
 * 引入
 */
export function selectEntryHead (params) {
  return request({
    url: '/rep/entryHeadCheckCus/selectEntryHead',
    method: 'get',
    params
  })
}

export default {
  query: selectEntryHeadCheckCusList,
  queryById: selectEntryHeadCheckCusById,
  delete: deleteEntryHeadCheckCusByList,
  insert: addEntryHeadCheckCus,
  update: updateEntryHeadCheckCus
}

import request from '@/utils/request'

/**
 * #=分页查询出境单证册保函开具申请主表
 */
export function selectZcAtaLetheadList (params) {
  return request({
    url: '/zc/zcAtaLethead/list',
    method: 'get',
    params
  })
}

/**
 * #=根据id查询出境单证册保函开具申请主表
 */
export function selectZcAtaLetheadById (id) {
  return request({
    url: `/zc/zcAtaLethead/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增出境单证册保函开具申请主表
 */
export function addZcAtaLethead (data) {
  return request({
    url: '/zc/zcAtaLethead/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改出境单证册保函开具申请主表
 */
export function updateZcAtaLethead (data) {
  return request({
    url: '/zc/zcAtaLethead/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除出境单证册保函开具申请主表
 */
export function deleteZcAtaLetheadByList (idList) {
  return request({
    url: '/zc/zcAtaLethead/list/deleteByList',
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #=查询【出境单证册保函台账】列表
 */
export function getLetterAccountList (params) {
  return request({
    url: '/zc/zcAtaLethead/list',
    method: 'get',
    params
  })
}

/**
 * #=导出【出境单证册保函台账】列表数据
 */
export function exportLetterAccountList (data) {
  return request({
    url: '/zc/zcAtaLethead/export',
    method: 'post',
    responseType: 'blob',
    data
  })
}

export default {
  query: selectZcAtaLetheadList,
  queryById: selectZcAtaLetheadById,
  delete: deleteZcAtaLetheadByList,
  insert: addZcAtaLethead,
  update: updateZcAtaLethead
}

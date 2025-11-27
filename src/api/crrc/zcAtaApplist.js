import request from '@/utils/request'

/**
 * #=分页查询出境单证册申请表货物子表
 */
export function selectZcAtaApplistList (data) {
  return request({
    url: '/zc/zcAtaApplist/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询出境单证册申请表货物子表
 * @param id
 */
export function selectZcAtaApplistById (id) {
  return request({
    url: `/zc/zcAtaApplist/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增（复制）出境单证册申请表货物子表
 */
export function addZcAtaApplist (data) {
  return request({
    url: '/zc/zcAtaApplist/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改出境单证册申请表货物子表
 */
export function updateZcAtaApplist (data) {
  return request({
    url: '/zc/zcAtaApplist/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除出境单证册申请表货物子表
 */
export function deleteZcAtaApplistByList (idList) {
  return request({
    url: '/zc/zcAtaApplist/list/deleteByList',
    method: 'delete',
    params: { idList }
  })
}

/**
 * #=导出
 */
export function exportExcel (oid) {
  return request({
    url: '/zc/zcAtaApplist/export',
    method: 'get',
    responseType: 'blob',
    params: {
      oid
    }
  })
}

/**
 * #=导出
 */
export function getImportUrl () {
  return process.env.VUE_APP_BASE_API + '/zc/zcAtaApplist/import'
}

export default {
  query: selectZcAtaApplistList,
  queryById: selectZcAtaApplistById,
  delete: deleteZcAtaApplistByList,
  insert: addZcAtaApplist,
  update: updateZcAtaApplist
}

import request from '@/utils/request'

/**
 * #=分页查询进境单证册备案申请主表
 */
export function selectZcAtaComeheadList (data) {
  return request({
    url: '/zc/zcAtaComehead/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询出境单证册保函开具申请主表
 */
export function selectZcAtaComeheadById (id) {
  return request({
    url: `/zc/zcAtaComehead/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增进境单证册备案申请主表
 */
export function addZcAtaComehead (data) {
  return request({
    url: '/zc/zcAtaComehead/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改进境单证册备案申请主表
 */
export function updateZcAtaComehead (data) {
  return request({
    url: '/zc/zcAtaComehead/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除进境单证册备案申请主表
 */
export function deleteZcAtaComeheadByList (idList) {
  return request({
    url: '/zc/zcAtaComehead/list/deleteByList',
    method: 'delete',
    params: {
      idList
    }
  })
}

export default {
  query: selectZcAtaComeheadList,
  queryById: selectZcAtaComeheadById,
  delete: deleteZcAtaComeheadByList,
  insert: addZcAtaComehead,
  update: updateZcAtaComehead
}

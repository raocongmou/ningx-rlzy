import request from '@/utils/request'

/**
 * #=分页查询进境单证册备案申请货物子表
 */
export function selectZcAtaComelistList (data) {
  return request({
    url: '/zc/zcAtaComelist/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询进境单证册备案申请货物子表
 */
export function selectZcAtaComelistById (id) {
  return request({
    url: `/zc/zcAtaComelist/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增进境单证册备案申请主表
 */
export function addZcAtaComelist (data) {
  return request({
    url: '/zc/zcAtaComelist/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改进境单证册备案申请主表
 */
export function updateZcAtaComelist (data) {
  return request({
    url: '/zc/zcAtaComelist/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除进境单证册备案申请主表
 */
export function deleteZcAtaComelistByList (idList) {
  return request({
    url: '/zc/zcAtaComelist/list/deleteByList',
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #=进境单证册备案申请表货物信息导入
 */
export function getImportUrl () {
  return process.env.VUE_APP_BASE_API + '/zc/zcAtaComelist/import'
}

export default {
  query: selectZcAtaComelistList,
  queryById: selectZcAtaComelistById,
  delete: deleteZcAtaComelistByList,
  insert: addZcAtaComelist,
  update: updateZcAtaComelist
}

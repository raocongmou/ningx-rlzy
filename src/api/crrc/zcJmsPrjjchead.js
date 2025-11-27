import request from '@/utils/request'

/**
 * #=分页查询减免税货物解除监管主表
 * @param data
 */
export function selectZcJmsPrjjcheadList (data) {
  return request({
    url: '/zc/zcJmsPrjjchead/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询减免税货物解除监管主表
 * @param id
 */
export function selectZcJmsPrjjcheadById (id) {
  return request({
    url: `/zc/zcJmsPrjjchead/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增减免税货物解除监管主表
 * @param data
 */
export function addZcJmsPrjjchead (data) {
  return request({
    url: '/zc/zcJmsPrjjchead/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改减免税货物解除监管主表
 * @param data
 */
export function updateZcJmsPrjjchead (data) {
  return request({
    url: '/zc/zcJmsPrjjchead/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除减免税货物解除监管主表
 * @param idList
 */
export function deleteZcJmsPrjjcheadByList (idList) {
  return request({
    url: '/zc/zcJmsPrjjchead/list/deleteByList',
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #=根据id删除减免税货物解除监管主表
 * @param id
 */
export function deleteZcJmsPrjjcheadById (id) {
  return request({
    url: `/zc/zcJmsPrjjchead/list/${id}/delete`,
    method: 'delete'
  })
}

export default {
  query: selectZcJmsPrjjcheadList,
  queryById: selectZcJmsPrjjcheadById,
  insert: addZcJmsPrjjchead,
  update: updateZcJmsPrjjchead,
  delete: deleteZcJmsPrjjcheadByList,
  deleteById: deleteZcJmsPrjjcheadById
}

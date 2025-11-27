import request from '@/utils/request'

/**
 * #=分页查询减免税货物异地监管主表
 * @param data
 */
export function selectZcJmsPrjydheadList (data) {
  return request({
    url: '/zc/zcJmsPrjydhead/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询减免税货物异地监管主表
 * @param id
 */
export function selectZcJmsPrjydheadById (id) {
  return request({
    url: `/zc/zcJmsPrjydhead/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增减免税货物异地监管主表
 * @param data
 */
export function addZcJmsPrjydhead (data) {
  return request({
    url: '/zc/zcJmsPrjydhead/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改减免税货物异地监管主表
 * @param data
 */
export function updateZcJmsPrjydhead (data) {
  return request({
    url: '/zc/zcJmsPrjydhead/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除减免税货物异地监管主表
 * @param idList
 */
export function deleteZcJmsPrjydheadByList (idList) {
  return request({
    url: '/zc/zcJmsPrjydhead/list/deleteByList',
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #=根据id删除减免税货物异地监管主表
 * @param id
 */
export function deleteZcJmsPrjydheadById (id) {
  return request({
    url: `/zc/zcJmsPrjydhead/list/${id}/delete`,
    method: 'delete'
  })
}

export default {
  query: selectZcJmsPrjydheadList,
  queryById: selectZcJmsPrjydheadById,
  insert: addZcJmsPrjydhead,
  update: updateZcJmsPrjydhead,
  delete: deleteZcJmsPrjydheadByList,
  deleteById: deleteZcJmsPrjydheadById
}

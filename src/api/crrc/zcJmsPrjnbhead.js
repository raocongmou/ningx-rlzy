import request from '@/utils/request'

/**
 * #=分页查询减免税货物年报上报表
 * @param data
 */
export function selectZcJmsPrjnbheadList (data) {
  return request({
    url: '/zc/zcJmsPrjnbhead/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询减免税货物年报上报表
 * @param id
 */
export function selectZcJmsPrjnbheadById (id) {
  return request({
    url: `/zc/zcJmsPrjnbhead/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增减免税货物年报上报表
 * @param data
 */
export function addZcJmsPrjnbhead (data) {
  return request({
    url: '/zc/zcJmsPrjnbhead/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改减免税货物年报上报表
 * @param data
 */
export function updateZcJmsPrjnbhead (data) {
  return request({
    url: '/zc/zcJmsPrjnbhead/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除减免税货物年报上报表
 * @param idList
 */
export function deleteZcJmsPrjnbheadByList (idList) {
  return request({
    url: '/zc/zcJmsPrjnbhead/list/deleteByList',
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #=根据id删除减免税货物年报上报表
 * @param id
 */
export function deleteZcJmsPrjnbheadById (id) {
  return request({
    url: `/zc/zcJmsPrjnbhead/list/${id}/delete`,
    method: 'delete'
  })
}

export default {
  query: selectZcJmsPrjnbheadList,
  queryById: selectZcJmsPrjnbheadById,
  insert: addZcJmsPrjnbhead,
  update: updateZcJmsPrjnbhead,
  delete: deleteZcJmsPrjnbheadByList,
  deleteById: deleteZcJmsPrjnbheadById
}

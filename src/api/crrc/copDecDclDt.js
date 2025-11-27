import request from '@/utils/request'

/**
 * #=分页查询进出口报关申请单表体
 * @param params
 */
export function selectCopDecDclDtList (params) {
  return request({
    url: '/zc/copExpDecDclDt/list',
    method: 'get',
    params,
  })
}

/**
 * #=根据id查询进出口报关申请单表体
 * @param id
 */
export function selectCopDecDclDtById (id) {
  return request({
    url: `/zc/copExpDecDclDt/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=新增进出口报关申请单表体
 * @param data
 */
export function addCopDecDclDt (data) {
  return request({
    url: '/zc/copExpDecDclDt/list/add',
    method: 'post',
    data,
  })
}

/**
 * #=修改进出口报关申请单表体
 * @param data
 */
export function updateCopDecDclDt (data) {
  return request({
    url: '/zc/copExpDecDclDt/list/update',
    method: 'put',
    data,
  })
}

/**
 * #=批量删除进出口报关申请单表体
 * @param idList
 */
export function deleteCopDecDclDtByList (idList) {
  return request({
    url: '/zc/copExpDecDclDt/list/deleteByList',
    method: 'delete',
    params: {
      idList,
    },
  })
}

/**
 * #=根据id删除进出口报关申请单表体
 * @param id
 */
export function deleteCopDecDclDtById (id) {
  return request({
    url: `/zc/copExpDecDclDt/list/${id}/delete`,
    method: 'delete',
  })
}

export default {
  query: selectCopDecDclDtList,
  queryById: selectCopDecDclDtById,
  delete: deleteCopDecDclDtByList,
  deleteById: deleteCopDecDclDtById,
  insert: addCopDecDclDt,
  update: updateCopDecDclDt,
}

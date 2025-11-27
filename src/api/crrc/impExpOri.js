import request from '@/utils/request'

/**
 * #=进出口产品原产地分页查询
 * @param params
 */
export function selectImpExpOriHeadList (params) {
  return request({
    url: '/zc/impExpOri/list',
    method: 'get',
    params,
  })
}

/**
 *  #=进出口产品原产地详细数据
 * @param id
 */
export function selectImpExpOriHeadById (id) {
  return request({
    url: `/zc/impExpOri/viewHead/${id}`,
    method: 'get',
  })
}

/**
 *  #=进出口产品原产地新增
 * @param data
 */
export function addImpExpOriHead (data) {
  return request({
    url: '/zc/impExpOri/list/add',
    method: 'post',
    data,
  })
}

/**
 *  #=进出口产品原产地保存/提交
 * @param data
 */
export function updateImpExpOriHead (data) {
  return request({
    url: '/zc/impExpOri/update',
    method: 'put',
    data,
  })
}

/**
 *  #=根据单据编号删除进出口产品原产地表头
 * @param id
 */
export function deleteImpExpOriHeadById (id) {
  return request({
    url: `/zc/impExpOri/deleteImpExpOriHead/${id}`,
    method: 'delete',
  })
}

/**
 *  #=归并后商品选择分页查询
 * @param params
 */
export function selectErpGoodsTenList (params) {
  return request({
    url: '/zc/impExpOri/erpGoodsTenList',
    method: 'get',
    params,
  })
}

/**
 *  #=归并前商品选择分页查询
 * @param params
 */
export function selectErpPreDtImgList (params) {
  return request({
    url: '/zc/impExpOri/erpPreDtImgList',
    method: 'get',
    params,
  })
}

/**
 * 进出口产品原产地子表查询列表
 * @param dataNo
 */
export function selectZcImpOricList ({ dataNo }) {
  return request({
    url: '/zc/impExpOri/zcImpOricList',
    method: 'get',
    params: {
      dataNo,
    },
  })
}

/**
 * 进出口产品原产地子表新增
 * @param data
 */
export function addZcImpOric (data) {
  return request({
    url: '/zc/impExpOri/addZcImpOric',
    method: 'post',
    data,
  })
}

/**
 * 进出口产品原产地子表删除根据oid删除
 * @param id
 */
export function deleteZcImpOricById (id) {
  return request({
    url: `/zc/impExpOri/deleteZcImpOric/${id}`,
    method: 'delete',
  })
}

export default {
  query: selectImpExpOriHeadList,
  queryById: selectImpExpOriHeadById,
  insert: addImpExpOriHead,
  update: updateImpExpOriHead,
  // delete: deleteImpExpOriHeadByList,
  deleteById: deleteImpExpOriHeadById,
}

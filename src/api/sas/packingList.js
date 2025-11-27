import request from '@/utils/request'

/* #=====装箱单api===== */

/**
 * #=装箱单列表查询
 * @param params
 */
export function packingListHead (params) {
  return request({
    url: '/sas/sasPackingList/list',
    method: 'post',
    params
  })
}

/**
 * #=装箱单商品列表查询
 * @param params
 */
export function packingListDtBody (params) {
  return request({
    url: '/sas/sasPackingListDt/list',
    method: 'post',
    params
  })
}

/**
 * #=新增装箱单
 * @param data
 */
export function addPackingList (data) {
  return request({
    url: '/sas/sasPackingList/list/add',
    method: 'post',
    data
  })
}

/**
 * #=新增装箱单商品
 * @param data
 */
export function addPackingListDt (data) {
  return request({
    url: '/sas/sasPackingListDt/list/add',
    method: 'post',
    data
  })
}

/**
 * #=更新装箱单数据
 * @param data
 */
export function updatePackingList (data) {
  return request({
    url: '/sas/sasPackingList/list/update',
    method: 'put',
    data
  })
}

/**
 * #=更新装箱单商品数据
 * @param data
 */
export function updatePackingListDt (data) {
  return request({
    url: '/sas/sasPackingListDt/list/update',
    method: 'put',
    data
  })
}

/**
 * #=根据idList删除装箱单
 * @param idList
 */
export function deletePackingList (idList) {
  return request({
    url: `/sas/sasPackingList/list/deleteByList?idList=${idList}`,
    method: 'post',
  })
}

/**
 * #=根据id删除装箱单商品
 * @param id
 */
export function deletePackingListDt (id) {
  return request({
    url: `/sas/sasPackingListDt/list/${id}/delete`,
    method: 'post',
  })
}

/**
 * #=打印装箱单
 * @param id
 */
export function printSasPackingList (id) {
  return request({
    url: `/sas/sasPackingList/${id}/printSasPackingList`,
    method: 'get',
  })
}

/**
 * #=查询商品下一个序号
 * @param seqNo
 */
export function getNextSerialNo (seqNo) {
  return request({
    url: `/sas/sasPackingListDt/list/getNextSerialNo?seqNo=${seqNo}`,
    method: 'post'
  })
}

/**
 * #=查询可关联生成装箱单的信息
 * @param params
 */
export function getRelationList (params) {
  return request({
    url: `/sas/sasPackingList/list/getRelationList`,
    method: 'post',
    params
  })
}

/**
 * #=根据id查询装箱单信息
 * @param id 主键id
 */
export function selectSasPackingListById (id) {
  return request({
    url: `/sas/sasPackingList/list/${id}/view`,
    method: 'get'
  })
}

import request from '@/utils/request'
import Qs from 'qs'
/* #=====单证复核流程设定api===== */

const baseUrl = '/cop/copHlErpStk'
const baseUrl2 = '/cop/copInvHeadModel'

/**
 * #=分页查询企业出库资料表
 * @param params
 */
export function getCopHlErpStkList (params) {
  return request({
    url: `${baseUrl}/list`,
    method: 'get',
    params
  })
}

/**
 * #=分页查询企业出库资料表小计
 * @param params
 */
export function getCopHlErpStkTotal (params) {
  return request({
    url: `${baseUrl}/selectTotal`,
    method: 'get',
    params
  })
}

/**
 * #=新增sasReviewFlow
 * @param data
 */
export function addCopHlErpStkList (data) {
  return request({
    url: `${baseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=批量删除
 * @param {string} idList 删除数据的主键逗号分隔（此处默认单选）
 */
export function deleteCopHlErpStk (idList) {
  return request({
    url: `${baseUrl}/list/deleteByList?idList=${idList}`,
    method: 'delete',
  })
}

export function getEmsBscOptions () {
  return request({
    url: `/ems/emsCusBsc/list/emsNoList?emsTypecd=1,5&isCustomsBroker=1&t=0.657063907416368`
  })
}

/**
 * #=修改
 * @param data
 */
export function updateCopHlErpStk (data) {
  return request({
    url: `${baseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=根据id复制
 * @param id
 */
export function copyCopHlErpStkList (params) {
  return request({
    url: `${baseUrl}/list/copy`,
    params
  })
}

/**
 * 获取清单列表
 */
export function getInvCusBsc (params) {
  params.docType = 'A0602'
  return request({
    url: '/inv/cus/invCusBsc/list',
    params
  })
}

/**
 * 获取模板
 */
export function invHeadModelPullDown () {
  return request({
    url: `${baseUrl2}/getPullDown`
  })
}
/**
 *  新增模板
 */
export function invHeadModelAdd (data) {
  return request({
    url: `${baseUrl2}/add`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    method: 'post',
    data: Qs.stringify(data)
  })
}

/**
 *  覆盖模板
 */
export function invHeadModelCover (data) {
  return request({
    url: `${baseUrl2}/cover`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    method: 'post',
    data: Qs.stringify(data)
  })
}

/**
 *  生成核注清单
 */
export function generateInv (params) {
  return request({
    url: `${baseUrl}/generateInv`,
    params
  })
}

/**
 *  预览核注清单
 */
export function jmInvExport (params) {
  return request({
    url: `${baseUrl}/jmInvExport`,
    params
  })
}

/**
 *  同步企业数据列表
 */
export function syncSelectList (params) {
  return request({
    url: `${baseUrl}/selectList`,
    params
  })
}

/**
 *  清空同步企业数据查询缓存
 */
export function syncClose (params) {
  return request({
    url: `${baseUrl}/syncClose`,
    params
  })
}

/**
 *  同步企业数据
 */
export function syncData (params) {
  return request({
    url: `${baseUrl}/sync`,
    params
  })
}

/**
 *  批量修改界面列表数据
 */
export function batchUpdateList (params) {
  return request({
    url: `${baseUrl}/batchUpdateList`,
    params
  })
}

/**
 *  批量修改数据
 */
export function batchUpdate (data) {
  return request({
    url: `${baseUrl}/batchUpdate`,
    method: 'put',
    data
  })
}

/**
 *  根据清单企业内部编号查找清单数据
 */
export function getInvData (params) {
  return request({
    url: `/inv/getInvDataByEtpsInnerInvtNo`,
    params
  })
}

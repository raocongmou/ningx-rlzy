import request from '@/utils/request'

/**
 * #=分页查询进出口报关申请表头
 * @param params
 */
export function selectCopDecDclBscList (params) {
  return request({
    url: '/zc/copExpDecDclBsc/list',
    method: 'get',
    params,
  })
}

/**
 * #=根据id查询进出口报关申请表头
 * @param id
 */
export function selectCopDecDclBscById (id) {
  return request({
    url: `/zc/copExpDecDclBsc/list/${id}/view`,
    method: 'post',
  })
}

/**
 * #=根据seqNo查询进出口报关申请表头
 * @param seqNo
 */
export function selectCopDecDclBscBySeqNo (seqNo) {
  return request({
    url: '/zc/copExpDecDclBsc/list/selectCopDecDclBscBySeqNo',
    method: 'get',
    params: {
      seqNo
    }
  })
}

/**
 * #=新增进出口报关申请表头
 * @param data
 */
export function addCopDecDclBsc (data) {
  return request({
    url: '/zc/copExpDecDclBsc/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改进出口报关申请表头
 * @param data
 */
export function updateCopDecDclBsc (data) {
  return request({
    url: '/zc/copExpDecDclBsc/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除进出口报关申请表头
 * @param idList
 */
export function deleteCopDecDclBscByList (idList) {
  return request({
    url: '/zc/copExpDecDclBsc/list/deleteByList',
    method: 'delete',
    params: {
      idList,
    },
  })
}

/**
 * #=根据id删除进出口报关申请表头
 * @param id
 */
export function deleteCopDecDclBscById (id) {
  return request({
    url: `/zc/copExpDecDclBsc/list/${id}/delete`,
    method: 'delete',
  })
}

/**
 * #=推送报关
 */
export function pushToDcl (oid) {
  return request({
    url: '/zc/copExpDecDclBsc/pushToDcl',
    method: 'post',
    params: {
      oid
    }
  })
}

/**
 * #=导出
 */
export function exportExcel (oid) {
  return request({
    url: '/zc/copExpDecDclBsc/export',
    method: 'get',
    responseType: 'blob',
    params: {
      oid
    }
  })
}

/**
 * #=导入
 */
export function getImportUrl () {
  return process.env.VUE_APP_BASE_API + '/zc/copExpDecDclBsc/importExcel'
}

/**
 * #=取关联企业联系人员
 * @param params
 */
export function getEntInfoPerson (params) {
  return request({
    url: '/zc/copDecDclBsc/getPushDownReviewr',
    method: 'get',
    params,
  })
}

/**
 * #=取关联企业联系人员明细
 * @param params
 */
export function getRefEntInfoLinkman (params) {
  return request({
    url: '/zc/copDecDclBsc/list/getRefEntInfoLinkman',
    method: 'get',
    params,
  })
}

export default {
  query: selectCopDecDclBscList,
  queryById: selectCopDecDclBscById,
  delete: deleteCopDecDclBscByList,
  deleteById: deleteCopDecDclBscById,
  insert: addCopDecDclBsc,
  update: updateCopDecDclBsc,
}

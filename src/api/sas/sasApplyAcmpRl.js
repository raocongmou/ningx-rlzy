import request from '@/utils/request'

/* #=====外发加工申请表 随附单证api===== */

const baseUrlObj = {
  'Bsc': '/sas/sasApplyAcmpRl', // 预录入
  'CusBsc': '/sas/sasApplyCusAcmpRl', // 正式
  'HisBsc': '/sas/sasApplyHisAcmpRl' // 历史
}

/**
 * #=随附单证-列表
 * @param params
 */
export function getList (params) {
  const url = `${baseUrlObj[params.tabKey]}/list`
  delete params.tabKey
  return request({
    url,
    method: 'get',
    params
  })
}

/**
 * #=随附单证-新增
 * @param data
 */
export function addFlie (data) {
  const url = `${baseUrlObj['Bsc']}/list/add`
  return request({
    url,
    method: 'post',
    data
  })
}

/**
 * #=随附单证-查阅
 * @param params
 */
export function getInfo (tabKey, id) {
  return request({
    url: `${baseUrlObj[tabKey]}/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=随附单证-删除
 * @param params
 */
export function deleteByList (idList) {
  return request({
    url: `${baseUrlObj['Bsc']}/list/delete/byIds?idList=${idList}`,
    method: 'get'
  })
}

/**
 * #=随附单证-修改
 * @param data
 */
export function updateItem (data) {
  return request({
    url: `${baseUrlObj['Bsc']}/list/update`,
    method: 'post',
    data
  })
}

/**
 * #=随附单证-下载
 * @param data
 */
export function downloadFile (idList) {
  return request({
    url: `${baseUrlObj['Bsc']}/list/download?idList=${idList}`,
    method: 'get',
    responseType: 'blob'
  })
}

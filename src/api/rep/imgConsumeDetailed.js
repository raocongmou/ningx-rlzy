import request from '@/utils/request'

/* #=====料件耗用明细表接口=====# */

/**
 * 列表查询
 */
export function getList (params) {
  params.vrfdedMarkcd = params.vrfdedMarkcd.join(',')
  return request({
    url: `/rep/imgConsumeDetailed/list/selectImgConsumeList`,
    method: 'get',
    params
  })
}

/**
 * 导出excel
 */
export function exportList (params) {
  params.vrfdedMarkcd = params.vrfdedMarkcd.join(',')
  return request({
    url: `/rep/imgConsumeDetailed/list/exportImgConsumeExcel`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

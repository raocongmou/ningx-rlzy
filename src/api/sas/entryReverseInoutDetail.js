import request from '@/utils/request'

/**
 * #=分页查询进出报关冲销明细表
 * @param params
 */
export function getList (params) {
  return request({
    url: `/entry/entry/entryReverseInoutDetail/list`,
    method: 'get',
    params
  })
}

/**
 * #=导出excel
 * @param params
 */
export function exportExcel (params) {
  return request({
    url: `/entry/entry/entryReverseInoutDetail/export`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

import request from '@/utils/request'

const baseUrl = '/zc/copDecDclBsc'

export function getCopDecDclKPIList (data) {
  return request({
    url: `${baseUrl}/list/copDecDclKPI`,
    method: 'post',
    data
  })
}

export function getCopDecDclKPIDList (data) {
  return request({
    url: `${baseUrl}/list/copDecDclKPID`,
    method: 'post',
    data
  })
}

/**
 * 导出统计报表
 */
export function exportExcel (data) {
  return request({
    url: `${baseUrl}/list/exportCopDecDclKPIExcel?pageSize=2147483647`,
    method: 'post',
    responseType: 'blob',
    data,
  })
}

/**
 * #=获取部门名称列表
 */
export function getOrgDeptOption (inputCopNo) {
  return request({
    url: `${baseUrl}/pullDown/orgDept`,
    method: 'get',
    params: {
      inputCopNo
    }
  })
}

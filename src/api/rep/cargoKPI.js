import request from '@/utils/request'

const baseUrl = '/sas/sasDocHead'

export function getCargoKPIList (data) {
  return request({
    url: `${baseUrl}/list/cargoKPI`,
    method: 'post',
    data
  })
}

export function getCargoKPIDList (data) {
  return request({
    url: `${baseUrl}/list/cargoKPID`,
    method: 'post',
    data
  })
}

/**
 * 导出统计报表
 */
export function exportExcel (data) {
  return request({
    url: `${baseUrl}/list/exportCargoKPIExcel?pageSize=2147483647`,
    method: 'post',
    responseType: 'blob',
    data,
  })
}

/**
 * #=获取货代企业名称列表
 */
export function getCargoNameOption () {
  return request({
    url: `/cop/copEntInfo/getPullDown1`,
    method: 'get'
  })
}

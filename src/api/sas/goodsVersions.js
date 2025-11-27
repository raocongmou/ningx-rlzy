import request from '@/utils/request'
// import { formExport } from '@/utils/index'
import { downloadFile } from '@/utils/download'

const BASE_API = process.env.VUE_APP_BASE_API
const baseUrl = '/sas/sasGoodsVersionSet/list' // 分页查询出货版本设定基础url

/**
 * #=分页查询出货版本设定
 * @param params
 */
export function getGoodsVersionList (params) {
  return request({
    url: `${baseUrl}`,
    method: 'get',
    params
  })
}

/**
 * #=查阅出货版本设定
 * @param id
 */
export function getGoodsVersionInfo (id) {
  return request({
    url: `${baseUrl}/${id}/view`,
    method: 'get',
  })
}

/**
 * #=修改出货版本设定
 * @param data
 */
export function updateGoodsVersionItem (data) {
  return request({
    url: `${baseUrl}/update`,
    method: 'put',
    data
  })
}

/**
 * #=删除出货版本设定
 * @param idList
 */
export function deleteGoodsVersionByList (idList) {
  return request({
    url: `${baseUrl}/deleteByList`,
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #=出货版本设定-导出excel
 * @param params
 */
export function exportExcelGoodsVersion (params) {
  let options = {
    url: `${BASE_API}/${baseUrl}/exportExcel`,
    params,
  }
  downloadFile(options)
}

/**
 * #=出货版本设定-导出excel
 */
export function getImportUrl () {
  return `${BASE_API}${baseUrl}/import`
}

import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

const BASE_API = process.env.VUE_APP_BASE_API

// 获取箱单数据
export function getBoxList (params) {
  return request({
    url: `/entry/entryBoxListInfo/list/view`,
    method: 'get',
    params
  })
}

/**
 * #=箱单保存
 * @param data
 */
export function boxListSave (data) {
  return request({
    url: `/entry/entryBoxListInfo/list/save`,
    method: 'post',
    data
  })
}

/**
 * #=导出excel
 * @param params
 */
export function exportBoxListExcel (params) {
  const url = `${BASE_API}/entry/entryBoxListInfo/export`
  downloadFile({ url: url, params: params, method: 'get' })
}

/**
 * #=分页查询装箱单/合同/发票模板
 * @param data
 */
export function getBoxTemplateList (data) {
  return request({
    url: `/entry/entry/entryBoxListTemplate/list`,
    method: 'post',
    data
  })
}

/**
 * #=新增装箱单/合同/发票模板
 * @param data
 */
export function addBoxTemplate (data) {
  return request({
    url: `/entry/entry/entryBoxListTemplate/list/add`,
    method: 'post',
    data
  })
}
/**
 * #=根据id查询装箱单/合同/发票模板
 * @param id
 */
export function getBoxTemplateInfo (id) {
  return request({
    url: `/entry/entry/entryBoxListTemplate/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=修改装箱单/合同/发票模板
 * @param data
 */
export function updateBoxTemplate (data) {
  return request({
    url: `/entry/entry/entryBoxListTemplate/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=删除装箱单/合同/发票模板
 * @param data
 */
export function deleteBoxTemplateItem (id) {
  return request({
    url: `/entry/entry/entryBoxListTemplate/list/${id}/delete`,
    method: 'delete',
  })
}

/**
 * #=获取箱单详细打印数据
 * @param seqNo
 */
export function selectExportData (seqNo, docType) {
  return request({
    url: `/entry/entryBoxListInfo/selectExportData`,
    method: 'get',
    params: {
      seqNo,
      docType
    }
  })
}

import request from '@/utils/request'
import { JsonSerialize } from '@/utils/commonFn'
import { downloadFile } from '@/utils/download'

const BASE_API = process.env.VUE_APP_BASE_API

// 获取账(手)册编号下拉
// export function selectEmsNoList (params) {
//   return request({
//     url: '/rep/rbgExecution/selectEmsNoList',
//     method: 'get',
//     params
//   })
// }

/**
 * 根据录入企业编码查找所有的加贸手册编号
 */
export function selectEmsNoList (type, showType) {
  let url
  if (type === 1) {
    url = `/rep/nptsImgExecution/emlNoList?showType=${showType}`
  } else {
    url = `/rep/imgExecution/emsNoList?showType=${showType}`
  }
  return request({
    url,
    method: 'get'
  })
}

// 获取账(手)册申报开始日期
export function selectDclTimeStart (params) {
  return request({
    url: '/rep/rbgExecution/selectDclTimeStart',
    method: 'get',
    params
  })
}

// 边角料料号列表查询
export function chooseGdsMtno (params) {
  return request({
    url: '/rep/rbgExecution/chooseGdsMtno',
    method: 'get',
    params
  })
}

// 边角料账（手）汇总列表查询
export function repGbsCountList (params) {
  return request({
    url: '/rep/rbgExecution/repGbsCountList',
    method: 'get',
    params
  })
}

// 边角料账（手）明细列表查询
export function repGbsDetailList (params) {
  return request({
    url: '/rep/rbgExecution/repGbsDetailList',
    method: 'get',
    params
  })
}

// 边角料账（手）汇总自定义列表查询
export function viewRepGbsCountConfig (params) {
  return request({
    url: '/rep/rbgExecution/viewRepGbsCountConfig',
    method: 'get',
    params
  })
}

// 边角料账（手）明细自定义列表查询
export function viewRepGbsDetailConfig (params) {
  return request({
    url: '/rep/rbgExecution/viewRepGbsDetailConfig',
    method: 'get',
    params
  })
}

// 边角料账（手）汇总自定义列表保存
export function updateRepGbsCountConfig (params) {
  return request({
    url: '/rep/rbgExecution/updateRepGbsCountConfig',
    method: 'PUT',
    params
  })
}

// 边角料账（手）明细自定义列表保存
export function updateRepGbsDetailConfig (params) {
  return request({
    url: '/rep/rbgExecution/updateRepGbsDetailConfig',
    method: 'PUT',
    params
  })
}

// 边角料账（手）汇总导出
export function countExportExcel (params) {
  let url = '/rep/rbgExecution/countExportExcel'
  downloadFile(`${BASE_API + url}?${JsonSerialize(params)}`)
}

// 边角料账（手）汇总导出
export function detailExportExcel (params) {
  let url = '/rep/rbgExecution/detailExportExcel'
  downloadFile(`${BASE_API + url}?${JsonSerialize(params)}`)
}

// 报核次数下拉
export function selectChgTmsCntList (params) {
  return request({
    url: '/rep/rbgExecution/selectChgTmsCntList',
    method: 'get',
    params
  })
}

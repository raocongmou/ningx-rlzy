import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

/* #=====内部通知数据api===== */

/**
 * #=数据检查
 * @param params
 */
export function checkPackageData (params) {
  return request({
    url: '/sas/sasDocPackageList/checkData',
    method: 'get',
    params
  })
}

/**
 * #=获取项号
 * @param params
 */
export function getItemNo (params) {
  return request({
    url: '/sas/sasDocPackageList/getItemNo',
    method: 'get',
    params
  })
}

/**
 * #=分页查询sasDocPackageList
 * @param data
 */
export function getPackageList (data) {
  return request({
    url: '/sas/sasDocPackageList/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id删除sasDocPackageList
 * @param id
 */
export function deletePackageItem (id) {
  return request({
    url: `/sas/sasDocPackageList/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=根据id查询sasDocPackageList
 * @param id
 */
export function viewPackageItem (id) {
  return request({
    url: `/sas/sasDocPackageList/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增sasDocPackageList
 * @param data
 */
export function addPackageList (data) {
  return request({
    url: '/sas/sasDocPackageList/list/add',
    method: 'post',
    data
  })
}

/**
 * #=修改sasDocPackageList
 * @param data
 */
export function updatePackageList (data) {
  return request({
    url: '/sas/sasDocPackageList/list/update',
    method: 'put',
    data
  })
}

/**
 * #=归并拆分检查
 * @param params
 */
export function checkMergeSplitData (params) {
  return request({
    url: '/sas/sasDocPackageList/checkMergeSplitData',
    method: 'get',
    params
  })
}

/**
 * #=归并拆分
 * @param params
 */
export function mergeSplitData (params) {
  return request({
    url: '/sas/sasDocPackageList/mergeSplitData',
    method: 'get',
    params
  })
}

/**
 * #=获取指定对象的后台校验规则
 * @param params
 */
export function uniteVerifyRule (params) {
  return request({
    url: '/sas/sasDocPackageList/uniteVerifyRule',
    method: 'get',
    params
  })
}

/**
 * #=到货通知单导入Excel
 * @param data
 */
export function importExcelPackageList (data) {
  return request({
    url: '/sas/sasDocPackageList/list/importExcel',
    method: 'post',
    data
  })
}

/**
 * #=到货通知单导出Excel
 * @param params
 */
export function outputExcelPackageList (params) {
  return request({
    url: '/sas/sasDocPackageList/list/outputExcel',
    method: 'get',
    params
  })
}

/**
 * #=手册账册料件
 * @param params
 */
export function getDataErpDictImgExg (mark, params) {
  let url = ''
  if (mark === 'I') {
    url = '/erp/erpPreDtImg/getDataErpDictImgExg' // 账册料件
  } else if (mark === 'E') {
    url = '/erp/erpPreDtExg/getDataErpDictImgExg' // 账册成品
  }
  if (url !== '') {
    return request({
      url: url,
      method: 'get',
      params
    })
  }
}

/**
 * #=获取备案序号
 * @param params
 */
export function selectByEmsNoAndGNo (docTypecd, mark, params) {
  let url = ''
  if (docTypecd === '1') {
    if (mark === 'I') {
      url = '/ems/emsCusImg/list/selectByEmsNoAndGNo' // 账册料件
    } else if (mark === 'E') {
      url = '/ems/emsCusExg/list/selectByEmsNoAndGNo' // 账册成品
    }
  } else if (docTypecd === '2') {
    if (mark === 'I') {
      url = '/npts/nptsEmlCusImg/list/selectByEmlNoAndGNo' // 手册料件
    } else if (mark === 'E') {
      url = '/npts/nptsEmlCusExg/list/selectByEmlNoAndGNo' // 手册成品
    }
  }
  if (url !== '') {
    return request({
      url: url,
      method: 'get',
      params
    })
  }
}

/**
 * #=统计内部通知单总数
 * @seqNo {string}
 */
export function selectTotalSasDocPackageList (params) {
  return request({
    url: `/sas/sasDocPackageList/selectTotalSasDocPackageList`,
    method: 'get',
    params
  })
}

/**
 * #=通过商品编码过滤检验检疫名
 * @param code
 */
export function getCodCusCodeByCode (code) {
  return request({
    url: `/redis/getCodCusCode?code=${code}`,
    method: 'get'
  })
}

/**
 * #=通过原产国代码过滤原产地区
 * @param code
 */
export function getCodCusWorldFirstDistrictList (code) {
  return request({
    url: `/redis/getCodCusWorldFirstDistrictList?itemcode=${code}`,
    method: 'get'
  })
}

/**
 * #=料号汇总情况查询接口
 * @params params
 */
export function getImgCollect (params) {
  return request({
    url: `/sas/sasDocPackageList/selectTotal`,
    method: 'get',
    params
  })
}

/**
 * #=料号汇总情况导出Excel
 * @params params
 */
export function outputTotalExcel (params) {
  const url = process.env.VUE_APP_BASE_API + `/sas/sasDocPackageList/list/outputTotalExcel`
  let options = {
    url,
    params
  }
  downloadFile(options)
}

/**
 * #=内部通知单默认初始化数据
 * @params params
 */
export function getInitData (params) {
  return request({
    url: `/sas/sasDocPackageList/list/initData`,
    method: 'post',
    params
  })
}

/**
 * #=内部通知列表-顺序重排
 * @param {string} seqNo 单据编号
 * @param {string} orderByType 顺序重排 1:按备案序号排序 2:按商检顺序排序 3:按原顺序排序(项号)
 * @param {string} iEFlag 进出口类型
 */
export function resetSasDocPackageList (seqNo, orderByType, iEFlag) {
  return request({
    url: `/sas/sasDocPackageList/resetSasDocPackageList`,
    method: 'post',
    params: {
      seqNo,
      orderByType,
      iEFlag
    }
  })
}

/**
 * #=内部通知-清单生成逻辑校验
 * @param {string} id 主键
 */
export function checkNptsAndSumInvCusDtDclQty (id) {
  return request({
    url: `/sas/sasDocPackageList/checkNptsAndSumInvCusDtDclQty`,
    method: 'get',
    params: {
      id
    }
  })
}

/**
 * #=内部通知-发票号复制
 * @param itemNos
 * @param overseasCode
 * @param seqNo
 */
export function batchUpdateOverseasCode ({ itemNos, overseasCode, seqNo }) {
  return request({
    url: `/sas/sasDocPackageList/list/batchUpdateOverseasCode`,
    method: 'put',
    params: {
      itemNos: itemNos,
      overseasCode: overseasCode,
      seqNo: seqNo
    }
  })
}

/**
 * #=分页查询selectSasDocManagementList
 * @param params
 */
export function selectSasDocManagementList (params) {
  return request({
    url: '/sas/sasDocManagement/list',
    method: 'get',
    params
  })
}

/**
 * #=分页查询selectSasDocManagementList -- new
 * @param params
 */
export function selectSasDocManagementListDoc (data) {
  return request({
    url: '/sas/sasDocManagement/listDoc',
    method: 'post',
    data
  })
}

export function selectSasDocManagementListDocTab (data) {
  return request({
    url: '/sas/sasDocManagement/listDoc/tab',
    method: 'post',
    data
  })
}

/**
 * #=根据id查询viewSasDocManagement
 * @param id
 */
export function viewSasDocManagement (id) {
  return request({
    url: `/sas/sasDocManagement/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=根据id删除deleteSasDocManagement
 * @param id
 */
export function deleteSasDocManagement (id) {
  return request({
    url: `/sas/sasDocManagement/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=根据id删除deleteSasDocManagement
 * @param id
 */
export function deleteSasDocManagementDeclare (id) {
  return request({
    url: `/sas/sasDocManagement/list/${id}/delete/declare`,
    method: 'delete'
  })
}

/**
 * #=根据id删除上传单证表
 * @param id
 */
export function deleteSasDocManagementById (id) {
  return request({
    url: `/sas/sasDocManagement/list/${id}/deleteById`,
    method: 'delete'
  })
}

/**
 * #=根据id删除上传其他单证表
 * @param id
 */
export function deleteSasDocManagementByIdDeclare (id) {
  return request({
    url: `/sas/sasDocManagement/list/${id}/deleteById/declare`,
    method: 'delete'
  })
}

/**
 * #=修改updateSasDocManagement
 * @param data
 */
export function updateSasDocManagement (data) {
  return request({
    url: '/sas/sasDocManagement/list/update',
    method: 'put',
    data
  })
}

/**
 * #=新增addSasDocManagement
 * @param data
 */
export function addSasDocManagement (data) {
  return request({
    url: '/sas/sasDocManagement/list/add',
    method: 'post',
    data
  })
}

/**
 * #=批量修改sasDocPackageList
 * @param data
 */
export function updatePackageListBatch (data, updateType) {
  return request({
    url: `/sas/sasDocPackageList/list/batchUpdate?updateType=${updateType}`,
    method: 'put',
    data
  })
}

/**
 * #=补充归类 修改sasDocPackageList
 * @param data
 * @param exgOrImg
 */
export function updatesasPackageList (data, exgOrImg) {
  return request({
    url: `/sas/sasDocPackageList/list/updateSasDocPackageList?exgOrImg=${exgOrImg}`,
    method: 'put',
    data
  })
}

/**
 * #=补充归类-查询申报要素库信息
 * @param params
 */
export function selectErpdeclareElements (params) {
  return request({
    url: `/sas/sasDocPackageList/list/selectErpdeclareElements`,
    method: 'get',
    params
  })
}

/**
 * #=补充归类-确认申报要素库信息
 * @param params
 */
export function confirmUpdateSasDocPackageList (data) {
  return request({
    url: `/sas/sasDocPackageList/list/confirmUpdateSasDocPackageList`,
    method: 'put',
    data
  })
}

/**
 * #=申报币制转换 修改sasDocPackageList
 * @param data
 */
export function changeCurrency (data) {
  return request({
    url: `/sas/sasDocPackageList/list/changeCurrency`,
    method: 'put',
    data
  })
}

/**
 * #=单证管理-PDF批量下载
 * @param idList
 */
export function docPdfBatchDownload (params) {
  return request({
    url: `/sas/sasDocManagement/pdfBatchDownloadByIds`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}

/**
 * #=单证管理-PDF批量下载,保留原文件名
 * @param idList
 */
export function docPdfBatchDownloadEnt (params) {
  return request({
    url: `/sas/sasDocManagement/download/ent`,
    method: 'get',
    params,
    responseType: 'blob'
  })
}
/**
 * 获取首条明细
 * @param {*} seqNo
 * @returns
 */
export function getFirstArticleDetail (seqNo) {
  return request({
    url: `/sas/sasDocPackageList/list/getFirstArticleDetail`,
    method: 'get',
    params: {
      seqNo: seqNo
    }
  })
}

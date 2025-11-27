import request from '@/utils/request'

/* #=====HS编码检查api=====# */

/**
 * #=导出HS编码检查结果
 * @param {object} params
 */
export function exportCheckRes (params) {
  return request({
    url: `/erp/erpGoodsTen/list/exportCheckImgExgHscodeExcel`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
 * #=分页查询企业原始料件HS编码检查结果
 * @param {object} params
 */
export function getOriImgList (params) {
  return request({
    url: `/erp/erpPreDtImg/list/selectCheckErpPreDtImgAndHS`,
    method: 'get',
    params
  })
}

/**
 * #=分页查询企业原始成品HS编码检查结果
 * @param {object} params
 */
export function getOriExgList (params) {
  return request({
    url: `/erp/erpPreDtExg/list/selectCheckErpPreDtImgAndHS`,
    method: 'get',
    params
  })
}

/**
 * #=分页查询归并后商品HS编码检查结果--归并成品
 * @param {object} param
 */
export function getGbExgList (param) {
  let params = {
    ...param,
    gMark: 'E'
  }
  return request({
    url: `/erp/erpGoodsTen/list/selectCheckErpGoodsTenAndHS`,
    method: 'get',
    params
  })
}

/**
 * #=分页查询归并后商品HS编码检查结果--归并料件
 * @param {object} param
 */
export function getGbImgList (param) {
  let params = {
    ...param,
    gMark: 'I'
  }
  return request({
    url: `/erp/erpGoodsTen/list/selectCheckErpGoodsTenAndHS`,
    method: 'get',
    params
  })
}

/**
 * #=分页查询企业原始料件HS编码检查结果-手账册料件
 * @param {object} param
 */
export function getZcImgList (param) {
  let url = '/ems/emsCusBsc/list/selectCheckNptsEmsImgExgAndHS'
  if (param.docType === 'A1401') {
    url = '/npts/nptsEmlCusBsc/list/selectCheckNptsEmsImgExgAndHS'
  }
  delete param.docType
  let params = {
    ...param,
    gMark: 'I'
  }
  return request({
    url,
    method: 'get',
    params
  })
}

/**
 * #=分页查询企业原始料件HS编码检查结果-手账册成品
 * @param {object} param
 */
export function getZcExgList (param) {
  let url = '/ems/emsCusBsc/list/selectCheckNptsEmsImgExgAndHS'
  if (param.docType === 'A1401') {
    url = '/npts/nptsEmlCusBsc/list/selectCheckNptsEmsImgExgAndHS'
  }
  delete param.docType
  let params = {
    ...param,
    gMark: 'E'
  }
  return request({
    url,
    method: 'get',
    params
  })
}

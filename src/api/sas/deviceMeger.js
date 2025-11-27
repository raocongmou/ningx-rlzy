import request from '@/utils/request'

/* #=====不作价设备api===== */

// const baseUrl = 'npts/nptsNoValuationBsc/list'

/**
 * #=不作价设备列表查询
 * @param params
 */
export function deviceDataList (params) {
  let url = 'npts/nptsNoValuationBsc/list'
  if (params.currType === 'curre') {
    url = '/npts/nptsNoValuationCusBsc/list'
  } else if (params.currType === 'history') {
    url = '/npts/nptsNoValuationHisBsc/list'
  }
  return request({
    url: url,
    method: 'get',
    params
  })
}

/**
 * #=根据不作价设备查询设备详情
 * @param params
 */
export function getSasDocDecHeadList (params) {
  return request({
    url: `/npts/nptsEmlCusBsc/list/selectByEmlNo`,
    method: 'get',
    params
  })
}

/**
 * #=新增不作价设备
 * @param params
 */
export function addDeviceHead (data) {
  return request({
    url: `/npts/nptsNoValuationBsc/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=根据id删除DeviceHead
 * @param id
 */
export function deleteDeviceHead (data) {
  return request({
    url: `/npts/nptsNoValuationBsc/list/deleteByList?idList=${data}`,
    method: 'post',
  })
}

/**
 * #=更新表头数据
 * @param data
 */
export function updateDeviceHead (data) {
  return request({
    url: `/npts/nptsNoValuationBsc/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=申报
 * @param data
 */
export function declareDeviceHead (data) {
  return request({
    url: `/npts/nptsNoValuationBsc/list/declare`,
    method: 'post',
    data
  })
}

/**
 * #=带入料号、商品编码、商品名称、规格型号
 * @param params
 */
export function checkImgByEmlNo (params) {
  return request({
    url: `/npts/nptsEmlCusImg/list/selectImgByEmlNo`,
    method: 'get',
    params
  })
}

/**
 * #=不作价设备列表表体查询
 * @param params
 */
export function deviceBodyList (params) {
  let url = `/npts/nptsNoValuationList/list`
  if (params.currType === 'curre') {
    url = '/npts/nptsNoValuationCusList/list'
  } else if (params.currType === 'history') {
    url = '/npts/nptsNoValuationHisList/list'
  }
  return request({
    url: url,
    method: 'get',
    params
  })
}

/**
 * #=新增不作价设备表体
 * @param params
 */
export function addDeviceBody (data) {
  return request({
    url: `/npts/nptsNoValuationList/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=根据id删除表体
 * @param id
 */
export function deleteDeviceBody (data) {
  return request({
    url: `/npts/nptsNoValuationList/list/${data}/delete`,
    method: 'post',
  })
}

/**
 * #=更新表体数据
 * @param data
 */
export function updateDeviceBody (data) {
  return request({
    url: `/npts/nptsNoValuationList/list/update`,
    method: 'put',
    data
  })
}

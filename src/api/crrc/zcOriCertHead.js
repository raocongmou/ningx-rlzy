import request from '@/utils/request'

const baseURL = process.env.VUE_APP_BASE_API

/**
 * 分页查询
 * @param data
 */
export function selectZcOriCertHeadList (data) {
  return request({
    url: '/zc/zcOriCertHead/list',
    method: 'post',
    data,
  })
}

/**
 * 原产地证件备案管理详细数据表头根据oid获取
 * @param id
 */
export function selectZcOriCertHeadById (id) {
  return request({
    url: `/zc/zcOriCertHead/viewHead/${id}`,
    method: 'get',
  })
}

/**
 * 原产地证件备案管理签发有效日期保存根据oid修改签发证有效日期
 */
export function updateZcOriCertHead (data) {
  return request({
    url: '/zc/zcOriCertHead/setChkValidDate',
    method: 'post',
    data,
  })
}

/**
 * 原产地证件备案管理详细数据表体根据单据编号获取
 * @param dataNo
 */
export function selectZcOriCertBodyList ({ dataNo }) {
  return request({
    url: `/zc/zcOriCertHead/viewList/${dataNo}`,
    method: 'get',
  })
}

/**
 * 原产地证件备案管理详细数据表体单条详情数据根据oid获取
 * @param id
 */
export function selectZcOriCertBodyById (id) {
  return request({
    url: `/zc/zcOriCertHead/viewListDetailed/${id}`,
    method: 'get',
  })
}

/**
 * 获取提前预警的数据
 */
export function getWarn (id) {
  return request({
    url: '/zc/zcOriCertHead/getWarn',
    method: 'get',
  })
}

/**
 * 原产地证件备案管理预警提示设置不再提醒根据证件号修改
 */
export function setNotWarn (id) {
  return request({
    url: `/zc/zcOriCertHead/setNotWarn/${id}`,
    method: 'get',
  })
}

/**
 * #=导入
 */
export function getImportUrl () {
  return `${baseURL}/zc/zcOriCertHead/import`
}

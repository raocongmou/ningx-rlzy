import request from '@/utils/request'

/**
 * #=分页查询减免税货物异地监管货物子表
 * @param data
 */
export function selectZcJmsPrjydlistList (data) {
  return request({
    url: '/zc/zcJmsPrjydlist/list',
    method: 'post',
    data
  })
}

/**
 * #=新增减免税货物异地监管货物子表
 * @param data
 */
export function addZcJmsPrjydlist (data) {
  return request({
    url: '/zc/zcJmsPrjydlist/list/add',
    method: 'post',
    data
  })
}

/**
 * #=新增减免税货物异地监管货物子表-批量新增
 * @param dataNo
 * @param data
 */
export function addZcJmsPrjydlists (dataNo, data) {
  return request({
    url: `/zc/zcJmsPrjydlist/list/${dataNo}/addList`,
    method: 'post',
    data
  })
}

/**
 * #=修改减免税货物异地监管货物子表
 * @param data
 */
export function updateZcJmsPrjydlist (data) {
  return request({
    url: '/zc/zcJmsPrjydlist/list/update',
    method: 'put',
    data
  })
}

/**
 * #=批量删除减免税货物异地监管货物子表
 * @param idList
 */
export function deleteZcJmsPrjydlistByList (idList) {
  return request({
    url: '/zc/zcJmsPrjydlist/list/deleteByList',
    method: 'delete',
    params: {
      idList
    }
  })
}

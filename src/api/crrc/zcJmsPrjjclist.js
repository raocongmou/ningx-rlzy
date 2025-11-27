import request from '@/utils/request'

/**
 * #=分页查询减免税货物解除监管货物子表
 * @param data
 */
export function selectZcJmsPrjjclistList (data) {
  return request({
    url: '/zc/zcJmsPrjjclist/list',
    method: 'post',
    data
  })
}

/**
 * #=批量新增减免税货物解除监管货物子表
 * @param {string} dataNo - 表头单据编号
 * @param {array} data - 货物列表
 */
export function addZcJmsPrjjclists (dataNo, data) {
  return request({
    url: `/zc/zcJmsPrjjclist/list/${dataNo}/addList`,
    method: 'post',
    data
  })
}

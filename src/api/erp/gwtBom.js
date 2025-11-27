import request from '@/utils/request'

// const service = '/erp'

/**
 * #=分页查询
 * @param {object} params
 */
export function gwtBomList (params) {
  return request({
    url: `/erp/gwtBom/list`,
    method: 'post',
    params
  })
}

/**
 * #=生成企业原始单耗
 * @param {string} idList
 */
export function generateUcnsDt (idList) {
  return request({
    url: `/erp/gwtBom/generateUcnsDt`,
    method: 'post',
    params: {
      idList
    }
  })
}

/**
 * #=重置单耗状态
 * @param {object} params
 */
export function reSetStatus (params) {
  return request({
    url: `/erp/gwtBom/reSetStatus`,
    method: 'post',
    params
  })
}

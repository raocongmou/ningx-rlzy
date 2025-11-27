import request from '@/utils/request'

/* #=====系统维护参数===== */

/**
 * #=系统参数设置
 * @param params
 */
export function getParamsList () {
  return request({
    url: '/cod_cus/codCusSystemParameter/list',
    method: 'get'
  })
}

/**
 * #=系统参数设置
 * @param params
 */
export function updateParamsItem (params) {
  return request({
    url: '/cod_cus/codCusSystemParameter/list/update',
    method: 'put',
    params
  })
}

/**
 * #=根据商品编码获取商品申报要素集合
 * @param {String} codeTs 商品编码
 */
export function getSelectByCodeTs (codeTs) {
  return request({
    url: '/cod_cus/codMerchElement/findByCodeTs',
    method: 'get',
    params: {
      codeTs
    }
  })
}

/**
 * #=归类建议列表
 * @param {Object} params
 */
export function getCodCusClassifyList (params) {
  return request({
    url: '/cod_cus/codCusClassify/codCusClassifyList',
    method: 'get',
    params
  })
}

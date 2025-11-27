import request from '@/utils/request'
import { downloadFile } from '@/utils/download'

/* #=====四位商品编码=====# */

/**
 * #=分页查询erpGoodsFour 列表
 * @param params
 */
export function getErpGoodsFourList (params) {
  return request({
    url: '/erp/erpGoodsFour/list',
    method: 'get',
    params
  })
}

/**
 * #=根据id删除erpGoodsFour
 * @param id
 */
export function deleteErpGoodsFour (id) {
  return request({
    url: `/erp/erpGoodsFour/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=根据id查询erpGoodsFour
 * @param id
 */
export function viewErpGoodsFour (id) {
  return request({
    url: `/erp/erpGoodsFour/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增erpGoodsFour
 * @param data
 */
export function addErpGoodsFour (data) {
  return request({
    url: `/erp/erpGoodsFour/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=批量删除
 * @param params
 */
export function deleteErpGoodsFourByList (data) {
  return request({
    url: `/erp/erpGoodsFour/list/deleteByList`,
    method: 'delete',
    data: {
      idList: data
    }
  })
}

/**
 * #=导入erpGoodsFour
 * @param importType
 */
export function importErpGoodsFour (data) {
  return request({
    url: `/erp/erpGoodsFour/list/import`,
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    data
  })
}

/**
 * #=修改erpGoodsFour
 * @param data
 */
export function updateErpGoodsFour (data) {
  return request({
    url: `/erp/erpGoodsFour/list/update`,
    method: 'put',
    data
  })
}

/* #=====十位商品编码=====# */

/**
 * #=分页查询erpGoodsTen
 * @param params
 */
export function getErpGoodsTenList (params) {
  return request({
    url: `/erp/erpGoodsTen/list`,
    method: 'get',
    params
  })
}

/**
 * #=根据id删除erpGoodsTen
 * @param id
 */
export function deleteErpGoodsTen (id) {
  return request({
    url: `/erp/erpGoodsTen/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=根据id查询erpGoodsTen
 * @param id
 */
export function viewErpGoodsTen (id) {
  return request({
    url: `/erp/erpGoodsTen/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=新增erpGoodsTen
 * @param data
 */
export function addErpGoodsTen (data) {
  return request({
    url: `/erp/erpGoodsTen/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=导入erpGoodsTen
 * @param data
 */
export function importErpGoodsTen (data) {
  return request({
    url: `/erp/erpGoodsTen/list/import`,
    method: 'post',
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    data
  })
}

/**
 * #=批量删除
 * @param params
 */
export function deleteErpGoodsTenByList (data) {
  return request({
    url: `/erp/erpGoodsTen/list/deleteByList`,
    method: 'delete',
    data: {
      idList: data
    }
  })
}

/**
 * #=修改erpGoodsTen
 * @param data
 */
export function updateErpGoodsTen (data) {
  return request({
    url: `/erp/erpGoodsTen/list/update`,
    method: 'put',
    data
  })
}

/* #=====归并关系编码=====# */

/**
 * 获取归并关系数据列表
 * @param {String} params
 */
export function getErpDictImgexglist (params) {
  return request({
    url: `/erp/erpDictImgexg/list`,
    method: 'post',
    params
  })
}

/**
 * 根据ID串删除列表数据
 * @param {String} params
 */
export function deleteErpDictImgexglist (data) {
  return request({
    url: `/erp/erpDictImgexg/list/deleteByList`,
    method: 'post',
    data: {
      idList: data
    }
  })
}

/**
 * 补充4位归并关系
 */
export function addErpGoodsFourMerge (params) {
  return request({
    url: `/erp/erpDictImgexg/addErpGoodsFourMerge`,
    method: 'post',
    params
  })
}

/**
 * 获取未建立十位商品编码归并关系的企业原始料件
 */
export function getImgForNonCreateErpGoodsTen (params) {
  return request({
    url: `/erp/erpPreDtImg/list/getImgForNonCreateErpGoodsTen`,
    method: 'post',
    params
  })
}

/**
 * 获取未建立十位商品编码归并关系的企业原始成品
 */
export function getExgForNonCreateErpGoodsTen (params) {
  return request({
    url: `/erp/erpPreDtExg/list/getExgForNonCreateErpGoodsTen`,
    method: 'post',
    params
  })
}

/**
 * 企业原始物料十位商品编码归并
 */
export function addMergeErpGoodsTen (params) {
  return request({
    url: `/erp/erpDictImgexg/addMergeErpGoodsTen`,
    method: 'post',
    params
  })
}

/**
 *  获取未归并四位商品编码的归并关系数据列表
 */
export function selectNotMergeFourList (params) {
  return request({
    url: `/erp/erpDictImgexg/list/selectNotMergeFourList`,
    method: 'post',
    params
  })
}

/**
 * 企业原始物料四位商品编码归并
 */
export function addMergeErpGoodsFour (params) {
  return request({
    url: `/erp/erpDictImgexg/addMergeErpGoodsFour`,
    method: 'post',
    params
  })
}

/**
 * 撤销十位归并后序号
 * @param {Object} data
 */
export function undoGdsSeqnoT (params) {
  return request({
    url: `/erp/erpDictImgexg/undoGdsSeqnoT`,
    method: 'post',
    params
  })
}

/**
 * 撤销四位归并后序号
 * @param {Object} data
 */
export function undoGdsSeqnoF (params) {
  return request({
    url: `/erp/erpDictImgexg/undoGdsSeqnoF`,
    method: 'post',
    params
  })
}

/**
 * 根据HS编码取商品信息
 * @param {Object} params
 */
export function getChooseData (params) {
  return request({
    url: `/cod_cus/codCusComplex/list/chooseData`,
    method: 'get',
    params
  })
}

/**
 * 商品编码变更检查
 * @param {Object} params
 */
export function changeCheck () {
  return request({
    url: `/erp/erpGoodsTen/list/changeCheck`,
    method: 'get'
  })
}
/**
 * 规范申报检查
 * @param {Object} params
 */
export function checkGdsSpcfModelDesc (params) {
  return request({
    url: `/cod_cus/codMerchElement/checkCodMerchElement`,
    method: 'get',
    params
  })
}

/**
 * 商品编码变更检查导出
 * @param {Object} params
 */
export function exportChangeExcel () {
  const url = process.env.VUE_APP_BASE_API + `/erp/erpGoodsTen/list/exportChangeExcel`
  downloadFile(url)
}

export function updateGdsToErpPre () {
  return request({
    url: `/erp/erpGoodsTen/list/updateGdsToErpPre`,
    method: 'get'
  })
}

/**
 * 归并后商品导出
 * @param params
 */
export function exportTenExcel (params) {
  return request({
    url: `/erp/erpGoodsTen/list/exportTenExcel`,
    method: 'get',
    responseType: 'blob',
    params
  })
}
/**
 * 归并关系导出
 * @param params
 */
export function exportDictImgExgExcel (params) {
  return request({
    url: `/erp/erpDictImgexg/exportErpDictListExcel`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
 * 获取原始料号下拉（用于进出口资料）
 * @param {string} key I：料件、E:成品
 * @param {string} key I：料件、E:成品
 */
export function getGdsMtnoPullDown (key, docTypecd) {
  let url = key === 'E' ? 'erpPreDtExg' : 'erpPreDtImg'
  return request({
    url: `/erp/${url}/getPullDown`,
    method: 'get',
    params: {
      docTypecd
    }
  })
}

/**
 * 更新归并后商品法定单位
 */
export function updateLawfUnitcd () {
  return request({
    url: `/erp/erpGoodsTen/list/updateLawfUnitcd`,
    method: 'get'
  })
}

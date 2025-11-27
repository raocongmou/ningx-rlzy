/**
 * =====出货报关资料表=====
 */
import request from '@/utils/request'

// const BASE_API = process.env.VUE_APP_BASE_API

/**
 * #=分页查询出货报关资料表
 * @param {object} data
 */
export function selectSasDeclShipmentInfo (data) {
  return request({
    url: `/sas/sasDeclShipmentInfo/list`,
    method: 'post',
    data
  })
}

/**
 * #=根据id查询出货报关资料表
 * @param {string} id
 */
export function viewInfo (id) {
  return request({
    url: `/sas/sasDeclShipmentInfo/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #=修改出货报关资料表
 * @param {object} data
 */
export function addSasDeclShipmentInfo (data) {
  return request({
    url: `/sas/sasDeclShipmentInfo/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=修改出货报关资料表
 * @param {object} data
 */
export function updateSasDeclShipmentInfo (data) {
  return request({
    url: `/sas/sasDeclShipmentInfo/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=单条/批量删除出货报关资料表(单据状态为已分单或已冻结的资料，不允许勾选)
 * @param {string} idList
 */
export function deleteSasDeclShipmentInfoByList (idList) {
  return request({
    url: `/sas/sasDeclShipmentInfo/list/deleteByList`,
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #= 自动分单(单据状态为已分单、已删除、已冻结的资料，不允许勾选)
 * @param {string} idList
 */
export function autoPartSheetByList (idList) {
  return request({
    url: `/sas/sasDeclShipmentInfo/list/autoPartSheetByList`,
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #= 批量设置(单据状态为已分单、已删除、已冻结的资料，不允许勾选)
 * @param {string} idList
 */
export function modifyByList (idList, obj) {
  return request({
    url: `/sas/sasDeclShipmentInfo/list/modifyByList`,
    method: 'delete',
    params: {
      idList,
      customsRmk: obj.customsRmk || '',
      outEntryNo: obj.outEntryNo || ''
    }
  })
}

/**
 * #= 单条/批量冻结出货报关资料表(单据状态为已分单的资料，不允许勾选)
 * @param {string} idList
 */
export function freezeByList (idList) {
  return request({
    url: `/sas/sasDeclShipmentInfo/list/freezeByList`,
    method: 'delete',
    params: {
      idList
    }
  })
}

/**
 * #=导出
 * @param {object} data
 */
export function exportExcel (data) {
  return request({
    url: `/sas/sasDeclShipmentInfo/list/exportExcel`,
    method: 'post',
    data,
    responseType: 'blob'
  })
}

// == 出货数据分拆 =============================

/**
 * #=自动产生业务单(正式业务单有值的资料，不允许勾选)
 * @param {string} virtualSheetList
 */
export function autoCreateExpInfoByList (virtualSheetList) {
  return request({
    url: `/sas/sasDeclShipmentInfo/list/autoCreateExpInfoByList`,
    method: 'delete',
    params: {
      virtualSheetList
    }
  })
}

/**
 * #=单条/批量删除分拆数据(正式业务单有值的资料，不允许勾选)
 * @param {string} idList
 */
export function resumeByList (idList) {
  return request({
    url: `/sas/sasDeclShipmentInfo/list/resumeByList`,
    method: 'delete',
    params: {
      idList
    }
  })
}

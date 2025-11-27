
import request from '@/utils/request'

/* #=====报文回执api===== */

const baseBscUrl = '/edi/ediMessageLog' // 基础url

/**
 * #= 查看报文详细
 * @param {dataMap} dataMap
 */
export function getCheckInfo (dataMap) {
  return request({
    url: `${baseBscUrl}/getCheckInfo`,
    method: 'get',
    data: {
      dataMap
    }
  })
}

/**
 * #= 获取报文回执列表
 * @param {string} serialNo
 */
export function getEdiMessageLogList (params) {
  return request({
    url: `${baseBscUrl}/list`,
    method: 'get',
    params
  })
}

/**
 * #= 报文回执-查阅
 * @param {string} id
 */
export function viewEdiMessageLog (id) {
  return request({
    url: `${baseBscUrl}/list/${id}/view`,
    method: 'get',
  })
}

/**
 * #= 报文回执-查阅xml
 * @param {string} oid
 */
export function viewEdiMessageData (oid) {
  return request({
    url: `/edi/ediMessageData/list/view`,
    method: 'get',
    params: {
      oid
    }
  })
}

/**
 * #= 分页查询文件导入处理日志表
 * @param {object} data
 */
export function getHuaLuDataLogList (data) {
  return request({
    url: `/edi/ediHandleLog/list`,
    method: 'post',
    data
  })
}

/**
 * #= 根据id查询文件导入处理日志表
 * @param {string} id
 */
export function getHuaLuDataLogInfo (id) {
  return request({
    url: `/edi/ediHandleLog/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #= 日志修改
 * @param {string} oid
 */
export function updataLogInfo (oid) {
  return request({
    url: `/edi/ediHandleLog/update`,
    method: 'post',
    data: {
      oid
    }
  })
}

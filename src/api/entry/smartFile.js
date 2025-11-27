import request from '@/utils/request'

const baseUrl = '/ocr/smartFileM'
// const baseUrl = '/smartFileM'

/**
 * #=分页查询文档管理表
 * @param data
 */
export function getSmartFileMList (data) {
  return request({
    url: `${baseUrl}/list`,
    method: 'post',
    data
  })
}

/**
 * #=分页文档管理表-新增
 * @param data
 */
export function addSmartFileMListItem (data) {
  return request({
    url: `${baseUrl}/list/add`,
    method: 'post',
    data
  })
}

/**
 * #=查询文档管理表-删除
 * @param id
 */
export function delSmartFileMItem (id) {
  return request({
    url: `${baseUrl}/list/${id}/delete`,
    method: 'delete'
  })
}

/**
 * #=查询文档管理表-查阅
 * @param id
 */
export function getSmartFileMInfo (id) {
  return request({
    url: `${baseUrl}/list/${id}/view`,
    method: 'get'
  })
}

/**
 * #=查询文档管理表-批量删除
 * @param {string} idList
 */
export function delSmartFileMBylist (idList) {
  return request({
    url: `${baseUrl}/list/deleteByList?idList=${idList}`,
    method: 'delete'
  })
}

/**
 * #=查询文档管理表-修改
 * @param data
 */
export function updateSmartFileM (data) {
  return request({
    url: `${baseUrl}/list/update`,
    method: 'put',
    data
  })
}

/**
 * #=查询文档管理表-导出
 * @param params
 */
export function exportExcel (params) {
  return request({
    url: `${baseUrl}/list/exportExcel`,
    method: 'get',
    responseType: 'blob',
    params
  })
}

/**
 * #=根据id删除文档管理表
 * @param parentFileNo 表头文件编号
 * @param fileType  文件类型
 */
export function deleteFileByFileNo (parentFileNo, fileType) {
  return request({
    url: `${baseUrl}/list/deleteByParentFileNo?parentFileNo=${parentFileNo}&fileType=${fileType}`,
    method: 'delete',
  })
}

/**
 * #=装箱单保存
 */
export function addPackBillItem (comp, data) {
  return request({
    url: `${baseUrl}/list/addSasPackingList?parentFileNo=${comp}`,
    method: 'post',
    data
  })
}

/**
 * #=提运单保存
 */
export function addLadingBillItem (comp, data) {
  return request({
    url: `${baseUrl}/list/addSasLadingInfo?parentFileNo=${comp}`,
    method: 'post',
    data
  })
}

/**
 * #=发票保存
 */
export function addInvocieItem (comp, data) {
  return request({
    url: `${baseUrl}/list/addSasComInv?parentFileNo=${comp}`,
    method: 'post',
    data
  })
}

/**
 * #=报关单--文件关联
 */
export function releFileNoForEntry (entryId, oid, chkStatus) {
  return request({
    url: `${baseUrl}/entryRelateSmartFileM?entryId=${entryId}&oid=${oid}&chkStatus=${chkStatus}`,
    method: 'post',
  })
}

/**
 * #=报关单--取消文件关联
 */
export function cancelReleFileNoForEntry (entryId, oid, chkStatus) {
  return request({
    url: `${baseUrl}/cancelEntryRelateSmartFileM?entryId=${entryId}&oid=${oid}&chkStatus=${chkStatus}`,
    method: 'post',
  })
}

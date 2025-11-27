import request from '@/utils/request'

const baseURL = process.env.VUE_APP_BASE_API

/**
 * #=分页查询减免税项目申请附件子表
 * @param data
 */
export function selectZcJmsPrjbaedoc (data) {
  return request({
    url: '/zc/zcJmsPrjbaedoc/list',
    method: 'post',
    data
  })
}

/**
 * #=根据id删除减免税项目申请附件子表
 * @param id
 */
export function deleteZcJmsPrjbaedocById (id) {
  return request({
    url: `/zc/zcJmsPrjbaedoc/list/${id}/deleteById`,
    method: 'delete'
  })
}

/**
 * #=上传
 */
export function getFileUploadUrl () {
  return `${baseURL}/zc/zcJmsPrjbaedoc/fileUpload`
}

/**
 * #=返回文件地址
 * @param oid
 */
export function previewPDFById (oid) {
  return request({
    url: `/zc/zcJmsPrjbaedoc/${oid}/previewPDF`,
    method: 'get',
    blobFormat: 'dataURL',
    responseType: 'blob'
  })
}

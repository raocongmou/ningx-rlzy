import request from '@/utils/request'

/**
 * Base URL:172.16.0.185:9025/tscp-enterprise
 * 组织结构
 * Api => HrEmployeeController
 * **/
// url常量
const baseUr2 = '/tscp-enterprise/file'
//1.获取文件列表(GET/employee/list)
export function getFileList(params) {
  return request({
    url: `${baseUr2}/list`,
    method: 'get',
    params
  })
}

//2.新增文件(POST/employee/add)
export function addFile(data) {
  return request({
    url: `${baseUr2}/add`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}

//3.更新文件(POST/employee/update)
export function updateFile(data) {
  return request({
    url: `${baseUr2}/update`,
    method: 'post',
    headers: {
      'Content-Type': 'application/json'
    },
    data
  })
}
// 文件详情
export function getFileInfo(params){
  return request({
    url: `${baseUr2}/fileInfo`,
    method: 'post',
    headers:{
      "Content-Type": "application/json"
    },
    params
  })
}
// 删除文件
export function delFile(fileId){
  return request({
    url:`${baseUr2}/delete?fileId=${fileId}`,
    method:'post'
  })
}

// 用户文件夹树
export function userFolderTree (params) {
  return request({
    url: `${baseUr2}/userFolderTree`,
    method: 'get',
    params
  })
}

/**
 * #=返回文件地址
 * @param oid
 */
export function previewPDFById (oid) {
  return request({
    url: `/tscp-filesystem/file/list/${oid}/previewPDF`,
    method: 'get',
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    },
    blobFormat: 'objectURL',
    responseType: 'blob'
  })
}

import request from '@/utils/request'

/**
 * #=上传文件
 * @param {String} url - 上传地址
 * @param {File} file - 文件对象
 * @param {Object} [data] - 上传文件附加数据
 * @param {Function} [onProgress] - 进度回调方法
 * @param {String} [fileName] - 上传文件的字段名,默认为: file
 */
export function uploadFile (url, file, data = {}, onProgress = _ => _, fileName = 'file') {
  const formData = new FormData()
  if (file) {
    formData.append(fileName, file, file.name)
  }
  Object.keys(data).forEach(field => {
    formData.append(field, data[field])
  })

  // 去掉/api前缀
  url = url.replace(new RegExp(`^${process.env.VUE_APP_BASE_API}(/.*)`), '$1')

  return request({
    url: url,
    headers: { 'Content-Type': 'multipart/form-data' },
    method: 'post',
    data: formData,
    onUploadProgress (e) {
      if (e.total > 0) {
        e.percent = e.loaded / e.total * 100
      }
      onProgress(e)
    },
  })
}

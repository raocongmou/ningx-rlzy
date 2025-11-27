const fileTypes = {
  // { "返回content-type"： "文件的MIME类型" }
  'application/pdf': 'application/pdf', // .pdf
  'application/x-excel': 'application/vnd.ms-excel', // .xls
  'application/octet-stream': 'application/zip',
  'application/zip': 'application/zip'
}

/**
 * blobToFile
 * @param response
 * @return {File}
 */
function blobToFile (response) {
  const res = response.data
  const type = (response.headers['content-type'] || '').split(';')[0]
  const disposition = response.headers['content-disposition']
  const fileName = disposition ? disposition.substring(disposition.indexOf('=') + 1) : ''

  let fileMime = fileTypes[type] || type

  // 修正通用MIME类型
  if (type === 'application/octet-stream' && fileName) {
    const idx = fileName.lastIndexOf('.')
    const extName = idx >= 0 ? fileName.substring(idx + 1) : ''
    fileMime = extName ? `application/${extName}` : fileMime
  }
  return new File([res], fileName.replace(/^"(.*)"$/, '$1'), { type: fileMime })
}

/**
 * #=返回二进制流保存为文件
 * @param response
 */
export function saveFile (response) {
  const type = (response.headers['content-type'] || '').split(';')[0]
  if (type && Object.keys(fileTypes).includes(type)) {
    const file = blobToFile(response)
    if (window.navigator && window.navigator.msSaveOrOpenBlob) {
      // 兼容IE
      window.navigator.msSaveOrOpenBlob(file, file.name)
    } else {
      const a = document.createElement('a')
      a.href = URL.createObjectURL(file)
      a.download = decodeURI(file.name)
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }
    return true
  } else {
    return false
  }
}

/**
 * #=返回文件ObjectURL
 * @param response
 * @return {string}
 */
export function getObjectURL (response) {
  if (response.data.size === 0) {
    return ''
  }
  const file = blobToFile(response)
  const createObjectURL = window.createObjectURL || (window.webkitURL && window.webkitURL.createObjectURL) || (window.URL && window.URL.createObjectURL)
  try {
    return createObjectURL(file)
  } catch (e) {
    return ''
  }
}

/**
 * #=返回文件Base64地址
 * @param response
 * @return {Promise<string>}
 */
export function getDataURL (response) {
  if (response.data.size === 0) {
    return Promise.resolve('')
  }
  const file = blobToFile(response)
  return new Promise(resolve => {
    const fr = new FileReader()
    fr.onload = function (e) {
      resolve(e.target.result)
    }
    fr.readAsDataURL(file)
  })
}

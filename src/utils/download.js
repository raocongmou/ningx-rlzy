import { getUrlParams, JsonSerialize, objectReduce, objectFill } from '@/utils/commonFn'
import { getToken } from '@/utils/auth'

/**
 * #=下载文件
 * @param {object} options 网址
 * 例1：
 * downloadFile('a.pdf')
 *  例2：
 * downloadFile({url:'a.pdf', params:{f:1}, method:'post'})
 */
export function downloadFile (options) {
  try {
    options = objectFill({
      url: '',
      filename: '',
      method: 'get',
      target: '',
      params: {},
      data: {}
    }, typeof options === 'string' ? {
      url: options
    } : options)

    // 参数处理
    options.params = {
      ...getUrlParams(options.url),
      ...options.params
    }
    // url参数处理
    options.method = options.method.toLowerCase()
    if (options.method === 'get') {
      options.data = {
        ...options.params,
        ...options.data
      }
    } else {
      const url = options.url.split('?')[0]
      options.url = url + '?' + JsonSerialize(options.params)
    }
    options.data = objectReduce(options.data)
    // 下载表单
    const form = document.createElement('form')
    form.style.display = 'none'
    form.action = options.url
    form.method = options.method
    form.target = options.target
    // 加入参数
    options.data.file_accessToken = getToken()
    for (let field in options.data) {
      const input = document.createElement('input')
      input.name = field
      input.value = options.data[field]
      input.type = 'hidden'
      form.appendChild(input)
    }
    // iframe
    if (options.target === 'iframe') {
      let iFrame = document.getElementById('downloadFile')
      if (!iFrame) {
        iFrame = document.createElement('iFrame')
        iFrame.style.display = 'none'
        iFrame.id = 'downloadFile'
        iFrame.name = 'downloadFile'
        document.body.appendChild(iFrame)
      }
      form.target = iFrame.name
    }

    // 提交
    document.body.appendChild(form)
    form.submit() // 提交下载
    document.body.removeChild(form)
  } catch (e) {
    console.log(e)
  }
}

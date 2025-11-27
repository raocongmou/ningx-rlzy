import axios from 'axios'
import { Message, MessageBox } from 'element-ui'
import store from '@/store'
import router from '@/router'
import { getToken, setToken } from '@/utils/auth'
import APPCONFIG from '@/AppConfig'
import { saveFile, getObjectURL, getDataURL } from '@/utils/requestProcess'

// 记录弹出窗口是否已经显示，避免会话超时后多次弹出提示窗口
let confirmShown = false

const relogin = function () {
  if (confirmShown) {
    return
  }
  confirmShown = true
  MessageBox.confirm('会话超时，请重新登录', {
    confirmButtonText: '重新登录',
    cancelButtonText: '取消',
    closeOnClickModal: false,
    type: 'warning',
  }).then(() => {
    store.dispatch('user/resetToken').then(() => {
      router.push(`/login?redirect=${router.currentRoute.fullPath}`)
    })
    confirmShown = false
  }).catch(() => (
    confirmShown = false
  ))
}

// 创建axios实例
const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API, // api的base_url
  timeout: 60 * 60 * 1000, // 请求超时时间(1个小时)
  // 自定义属性
  blobFormat: 'file', // [file,objectURL,dataURL]二进制流文件返回格式（responseType='blob'时有效）
  showErrorMsg: true, // 这自定义的字段，设置当前请求是否使用全局的错误提示
})

// request拦截器
service.interceptors.request.use(
  config => {
    if (store.getters.token && config.url !== '/system/login') {
      // config.headers['userToken'] = getToken() // 让每个请求携带自定义token 请根据实际情况自行修改
      config.headers['Authorization'] = 'Bearer ' + getToken() // 让每个请求携带自定义token 请根据实际情况自行修改
    }
    if (router.currentRoute.meta) {
      config.headers['pageCode'] = router.currentRoute.meta.code || ''
    }
    config.headers['sysType'] = APPCONFIG.name || 'ECIS'
    // 处理分页
    if (config.method === 'post' && (config.data || {}).pageSize) {
      config.params = Object.assign({}, config.params, {
        pageNum: config.data.pageNum,
        pageSize: config.data.pageSize,
        sort: config.data.sort,
        sortOrder: config.data.sortOrder,
      })
    }
    return config
  },
  error => {
    // Do something with request error
    console.log(error) // for debug
    Promise.reject(error)
  },
)

// respone拦截器
service.interceptors.response.use(
  response => {
    const res = response.data
    const config = response.config

    // EXCEL等文件流方式下载
    if (config.blobFormat === 'file' && saveFile(response)) {
      return res
    }

    // 二进制流转为ObjectURL
    if (config.blobFormat === 'objectURL') {
      return getObjectURL(response)
    }

    // 二进制流转为base64 dataURL
    if (config.blobFormat === 'dataURL') {
      return getDataURL(response)
    }

    if (res.type === 'text/html') { // 导出只能使用blob返回类型 无法读取code和message,使用blob.type判断登录是否失效
      relogin()
    }

    /**
     * code为非1是抛错 可结合自己业务进行修改
     */
    if (res.code !== 1) {
      // 991:缺少必要的参数; 992:缺少必要的token; 993:不合法的token;
      if (res.code === 991 || res.code === 992 || res.code === 993) {
        relogin()
        return Promise.reject(res)
      } else if (res.code === 9999) { // 返回信息需确认情况
        MessageBox.alert('<span>' + res.message + '</span>', '信息', {
          confirmButtonText: '确定',
          dangerouslyUseHTMLString: true,
          type: 'warning',
        })
        return response.data
      } else if (res.code >= 0) {
        config.showErrorMsg && Message({
          message: res.message + (typeof res.data === 'string' ? ':<br>' + res.data : ''),
          type: 'error',
          showClose: true,
          duration: 5 * 1000,
          dangerouslyUseHTMLString: true,
        })
        return Promise.reject(res)
      } else {
        return response.data
      }
    } else {
      if (response.headers['usertoken']) {
        setToken(response.headers['usertoken'])
      }
      return response.data
    }
  },
  error => {
    if (error && error.response && error.response.config.showErrorMsg) {
      Message({
        message: error.message,
        type: 'error',
        showClose: true,
        duration: 1 * 1000,
      })
      // switch (error.response.status) {
      //   case 500:
      //     if (process.env.NODE_ENV !== 'development') {
      //       router.push({ path: '/500' })
      //     } else {
      //       Message({
      //         message: error.message,
      //         type: 'error',
      //         showClose: true,
      //         duration: 5 * 1000,
      //       })
      //     }
      //     break
      //   default:
      //     Message({
      //       message: error.message,
      //       type: 'error',
      //       showClose: true,
      //       duration: 5 * 1000,
      //     })
      // }
    }
    return Promise.reject(error)
  },
)

export default service

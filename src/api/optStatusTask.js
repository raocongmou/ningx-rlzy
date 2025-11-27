import request from '@/utils/request'
import store from '@/store'
import axios from 'axios'
// import testJSON from './test.json'

const baseApi = process.env.VUE_APP_BASE_API

/* #=====后台任务api===== */
let timeOutKey

/**
 * #=查询任务执行状态列表
 */
export function getTaskStatusList (callback) {
  // let cacheData = ''
  // pollingGet('/cop/task/taskStatus/list', res => {
  //   const resStr = JSON.stringify(res)
  //   if (cacheData !== resStr) {
  //     cacheData = resStr
  //     callback(res)
  //   }
  // })
  axios.get('task.json').then(res => {
    const result = res.data
    callback(result)
  })
  // callback(testJSON)
}

export function stopTaskStatusList () {
  clearTimeout(timeOutKey)
}

function pollingGet (url, callback, second = 10) {
  timeOutKey && clearTimeout(timeOutKey)
  if (store.getters.token) {
    request({
      url,
      method: 'get',
      headers: {
        showErrorMsg: false,
      }
    }).then(res => {
      callback(res)
      timeOutKey = setTimeout(() => {
        pollingGet(url, callback, second)
      }, second * 1000)
    }).catch(e => {
      if (e && [991, 992, 993].includes(e.code)) {
        timeOutKey && clearTimeout(timeOutKey)
      } else {
        timeOutKey = setTimeout(() => {
          pollingGet(url, callback, second)
        }, second * 1000)
      }
    })
  }
}

/**
 * 异步上传文件地址
 * @returns {string}
 */
export function getTaskUploadFileUrl () {
  return `${baseApi}/cop/task/uploadFile`
}

import { getToken } from '@/utils/auth'

/**
 * #=创建日期对象
 * @param {String|Number|Date} date 日期字符串，数字时间，日期对象
 */
export function createDate (date = new Date()) {
  switch (typeof date) {
    case 'string':
      return new Date(date.replace(/-/g, '/').replace(/T|Z/g, ' ').trim())
    case 'number':
      return new Date(date)
    default:
      return date
  }
}

/**
 * #=格式化日期
 * @param {String} date     日期对象或字符串
 * @param {String} format   格式化字符串yy-MM-dd
 * @returns {String}
 */
export function dateFormat (date, format = 'yyyy-MM-dd') {
  if (!date) return date
  date = createDate(date)
  let o = {
    'M+': date.getMonth() + 1, // month
    'd+': date.getDate(), // day
    'H+': date.getHours(), // hour
    'm+': date.getMinutes(), // minute
    's+': date.getSeconds(), // second
    'q+': Math.floor((date.getMonth() + 3) / 3), // quarter
    'S': date.getMilliseconds()
    // millisecond
  }
  if (/(y+)/.test(format)) {
    format = format.replace(RegExp.$1, (date.getFullYear() + '')
      .substr(4 - RegExp.$1.length))
  }
  for (let k in o) {
    if (new RegExp('(' + k + ')').test(format)) {
      format = format.replace(RegExp.$1, RegExp.$1.length === 1 ? o[k] : ('00' + o[k])
        .substr(('' + o[k]).length))
    }
  }
  return format
}
export function rMoneyFormat (val) {
  if (!val) return '0.00';
  let f = val.toString().replace(/[^\d\.-]/g,'');
  return f;
}
export function moneyFormat (val) {
  if (!val) return '0.00';
  val = val.toString().replace(',','');
  var intPart = Number(val) - Number(val) % 1;
  var intPartFormat = intPart.toString().replace(/(\d)(?=(?:\d{3})+$)/g, '$1,');

  var floatPart = '.00';
  var value2Array = val.toString().split('.');

  if (value2Array.length == 2) {
    floatPart = value2Array[1].toString();

    if (floatPart.length == 1) {
      return intPartFormat + '.' + floatPart + '0';
    } else {
      return intPartFormat + '.' + floatPart;
    }
  } else {
    return intPartFormat + floatPart;
  }
}
export function auditStatusFormat (val) {
  let ret = val
  switch (val) {
    case 'D':
      ret = '未申请'
      break
    case 'S':
      ret = '已申请'
      break
    case 'UP':
      ret = '上报'
      break
    case 'Y':
      ret = '确认'
      break
    case 'N':
      ret = '驳回'
      break
  }
  return ret
}

export function parseTime (time, cFormat) {
  if (arguments.length === 0) {
    return null
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if (('' + time).length === 10) time = parseInt(time) * 1000
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  }
  const timeStr = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key]
    if (key === 'a') return ['一', '二', '三', '四', '五', '六', '日'][value - 1]
    if (result.length > 0 && value < 10) {
      value = '0' + value
    }
    return value || 0
  })
  return timeStr
}

export function formatTime (time, option) {
  time = +time * 1000
  const d = new Date(time)
  const now = Date.now()

  const diff = (now - d) / 1000

  if (diff < 30) {
    return '刚刚'
  } else if (diff < 3600) { // less 1 hour
    return Math.ceil(diff / 60) + '分钟前'
  } else if (diff < 3600 * 24) {
    return Math.ceil(diff / 3600) + '小时前'
  } else if (diff < 3600 * 24 * 2) {
    return '1天前'
  }
  if (option) {
    return parseTime(time, option)
  } else {
    return d.getMonth() + 1 + '月' + d.getDate() + '日' + d.getHours() + '时' + d.getMinutes() + '分'
  }
}

/**
 * @param {string} url
 * @returns {Object}
 */
export function getQueryObject (url) {
  url = url || window.location.href
  const search = url.substring(url.lastIndexOf('?') + 1)
  const obj = {}
  const reg = /([^?&=]+)=([^?&=]*)/g
  search.replace(reg, (rs, $1, $2) => {
    const name = decodeURIComponent($1)
    let val = decodeURIComponent($2)
    val = String(val)
    obj[name] = val
    return rs
  })
  return obj
}

// 获取链接参数
export function GetQueryString (name) {
  var after = window.location.hash.split('?')[1]
  if (after) {
    var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)')
    var r = after.match(reg)
    return r !== null ? decodeURIComponent(r[2]) : null
  }
}

// 判断空对象
export function isEmptyObject (obj) {
  for (let key in obj) {
    return false
  }
  return true
}

/**
 * #=虚拟form提交请求(导出、下载、后台打印)
 * @param {string} url 请求地址(post提交可带查询参数)
 * @param {boolean} isNewPage 是否新页面打开
 * @param {object} params get 提交需要带查询参数
 */
export function formExport (url, isNewPage, rType, params) {
  if (url) {
    var form = document.createElement('form')
    form.action = url
    form.method = rType || 'post'
    if (isNewPage) {
      form.target = '_blank'
    }
    if (typeof params === 'object' && params !== null) {
      for (let key in params) {
        let paramsInput = document.createElement('input')
        paramsInput.type = 'hidden'
        paramsInput.name = key
        paramsInput.value = params[key]
        form.appendChild(paramsInput)
      }
    }
    var input = document.createElement('input')
    input.type = 'hidden'
    input.name = 'file_accessToken'
    input.value = getToken()
    form.appendChild(input)
    document.body.appendChild(form)
    form.submit()
    form.remove()
  }
}

// 复制数组
export function copyArray (arr) {
  return arr.map((e) => {
    if (typeof e === 'object') {
      return Object.assign({}, e)
    } else {
      return e
    }
  })
}

/**
 * #=设置table式表单的验证提示
 * @param {string} prop 表单字段的prop值
 * @param {boolean} isValid 验证是否通过
 * @param {string} errMsg 验证提示
 * @param  targetEl 提示插入的目标元素
 */
export function setValidateTip (prop, isValid, errMsg, targetEl) {
  if (!isValid && errMsg) {
    const errMsgTip = document.createElement('div')
    errMsgTip.innerText = errMsg
    errMsgTip.id = prop + '_error-tip'
    errMsgTip.className = 'error-tip bounceIn'
    const tipI = document.createElement('i')
    errMsgTip.appendChild(tipI)
    targetEl.querySelector('.el-form-item__content').appendChild(errMsgTip)
    setTimeout(function () {
      errMsgTip.className = 'error-tip bounceOut'
    }, 2700)
    setTimeout(function () {
      if (navigator.userAgent.indexOf('Trident') > -1) {
        errMsgTip.removeNode(true)
      } else {
        errMsgTip.remove()
      }
    }, 3000)
  }
}

// 数字校验
export function ckDec19N5 (rule, value, callback) {
  if (/^[1-9]?\d{0,13}(\.\d{0,5})?$/.test(value) || value === null) {
    if (value !== '.') {
      callback()
    } else {
      callback(new Error('不能只有小数点'))
    }
  } else {
    callback(new Error('整数部分最大14位，小数最大5位，不可输入负数'))
  }
}

/**
 * @param {HTMLElement} element
 * @param {string} className
 */
export function toggleClass (element, className) {
  if (!element || !className) {
    return
  }
  let classString = element.className
  const nameIndex = classString.indexOf(className)
  if (nameIndex === -1) {
    classString += '' + className
  } else {
    classString =
      classString.substr(0, nameIndex) +
      classString.substr(nameIndex + className.length)
  }
  element.className = classString
}

/**
 * Check if an element has a class
 * @param {HTMLElement} elm
 * @param {string} cls
 * @returns {boolean}
 */
export function hasClass (elm, cls) {
  return !!elm.className.match(new RegExp('(\\s|^)' + cls + '(\\s|$)'))
}

/**
 * Add class to element
 * @param {HTMLElement} elm
 * @param {string} cls
 */
export function addClass (elm, cls) {
  if (!hasClass(elm, cls)) elm.className += ' ' + cls
}

/**
 * Remove class from element
 * @param {HTMLElement} elm
 * @param {string} cls
 */
export function removeClass (elm, cls) {
  if (hasClass(elm, cls)) {
    const reg = new RegExp('(\\s|^)' + cls + '(\\s|$)')
    elm.className = elm.className.replace(reg, ' ')
  }
}

/**
 * #=函数防抖(在事件被触发n秒后再执行回调，如果在这n秒内又被触发，则重新计时)
 * @param {Function} callback - 要执行的函数
 * @param {Number}   [delay]  - 毫秒数
 * @return {Function}
 */
export function debounce (callback, delay = 300) {
  let timeoutID

  function clearExistingTimeout () {
    if (timeoutID) {
      clearTimeout(timeoutID)
    }
  }

  return function (...args) {
    let context = this

    clearExistingTimeout()

    timeoutID = setTimeout(() => {
      callback.apply(context, args)
    }, delay)
  }
}

// 处理月份返回月大31月小30月平28
export function calcDate(m) {
  switch (m){
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
    return 31;
    break;
    case 2:
    // if(((year % 4) === 0) && ((year % 100) !== 0) || ((year % 400) === 0)){
    //   return 28;
    // }else{
    //   return 29;
    // }
    return 28;
    break;
    case 4:
    case 6:
    case 9:
    case 11:
    return 30;
    break;
    defalut:
    return null;
  }
}
/**
 * #=函数防抖(在事件被触发n秒后再执行回调，如果在这n秒内又被触发，则重新计时)
 * @param {Function} callback - 要执行的函数
 * @param {Number}   [delay]  - 毫秒数
 * @return {Function}
 */
export function unique(arr) {//根据唯一标示id来对数组
  const res = new Map(); //定义常量res,值为一个Map对象实例
  //返回arr数组过滤后的结果,结果为一个数组  过滤条件是,如果res中没有某个键,就设置这个键胡值为1
  return arr.filter(arr => !res.has(arr.no) && res.set(arr.no,1))
}

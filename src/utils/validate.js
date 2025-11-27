/**
 * @param {string} path
 * @returns {Boolean}
 */
export function isExternal (path) {
  return /^(https?:|mailto:|tel:)/.test(path)
}

/* 合法uri */
export function validateURL (textval) {
  const urlregex = /^(https?|ftp):\/\/([a-zA-Z0-9.-]+(:[a-zA-Z0-9.&%$-]+)*@)*((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}|([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+\.(com|edu|gov|int|mil|net|org|biz|arpa|info|name|pro|aero|coop|museum|[a-zA-Z]{2}))(:[0-9]+)*(\/($|[a-zA-Z0-9.,?'\\+&%$#=~_-]+))*$/
  return urlregex.test(textval)
}

/* 小写字母 */
export function validateLowerCase (str) {
  const reg = /^[a-z]+$/
  return reg.test(str)
}

/* 大写字母 */
export function validateUpperCase (str) {
  const reg = /^[A-Z]+$/
  return reg.test(str)
}

/* 大小写字母 */
export function validatAlphabets (str) {
  const reg = /^[A-Za-z]+$/
  return reg.test(str)
}

/* 手机号 */
export function validatMobile (str) {
  const reg = /^((1[3|4|5|7|8][0-9]{1})+\d{8})$/
  return reg.test(str)
}

/* 电子邮箱 */
export function validatEmail (str) {
  const reg = /^\w+((-\w+)|(\.\w+))*@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z0-9]+$/
  return reg.test(str)
}

/* 数字 */
export function validatNumber (str) {
  const reg = /^\w+((-\w+)|(\.\w+))*@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z0-9]+$/
  return reg.test(str)
}

/**
 * @param {string} str
 * @returns {Boolean}
 */
export function isString (str) {
  return typeof str === 'string' || str instanceof String
}

export function validatePassword (rule, value, callback) {
  const reg = /^(?![A-Z]+$)(?![a-z]+$)(?!\d+$)(?![\W_]+$)\S{6,64}$/
  if (value === '' || reg.test(value)) {
    callback()
  } else {
    callback(new Error('密码长度6-64位，字母、数字组合'))
  }
}

export const verificatRet = {
  // 身份证
  identityCard: /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$|^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/,
  // 手机号
  mobile: /^((1[3|4|5|7|8][0-9]{1})+\d{8})$/,
  // 电子邮箱
  email: /^\w+((-\w+)|(\.\w+))*@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z0-9]+$/,
  // 座机
  phone: /^0\d{2,3}-?\d{7,8}$/,
  // 数字
  number: /^[0-9]*$/,
  // 非零正整数
  NZ_number: /^\+?[1-9][0-9]*$/,
  // 非零负整数
  _NZ_number: /^-[1-9][0-9]*$/,
  // 非负整数（正整数 + 0）
  _noIntNumber: /^\d+$/,
  // 非正整数（负整数 + 0）
  noIntNumber: /^((-\d+)|(0+))$/,
  // 整数
  intNumber: /^-?\d+$/,
  // 正浮点小数
  doubleNumber: /^(([0-9]+\.[0-9]*[1-9][0-9]*)|([0-9]*[1-9][0-9]*\.[0-9]+)|([0-9]*[1-9][0-9]*))$/,
  // 非正浮点小数（负浮点小数 + 0）
  _noDoubleNum: /^((-\d+(\.\d+)?)|(0+(\.0+)?))$/,
  // 负浮点小数
  _doubleNumber: /^(-(([0-9]+\.[0-9]*[1-9][0-9]*)|([0-9]*[1-9][0-9]*\.[0-9]+)|([0-9]*[1-9][0-9]*)))$/,
  // 浮点数
  double: /^(-?\d+)(\.\d+)?$/
}

/**
 * 验证工具类
 */
export const verificat = {
  /** 非空验证 */
  isNotNull: function (source) {
    return source !== null && source !== undefined && source !== 'undefined' && source !== ''
  },
  /** 身份证验证 */
  identityVer: function (identity) {
    if (identity != null && identity !== '' && verificatRet.identityCard.test(identity)) {
      return true
    }
    return false
  },
  /** 手机号验证 */
  mobileVer: function (mobile) {
    if (mobile != null && mobile !== '' && verificatRet.mobile.test(mobile)) {
      return true
    }
    return false
  },
  /** 邮箱验证 */
  emailVer: function (email) {
    if (email != null && email !== '' && verificatRet.email.test(email)) {
      return true
    }
    return false
  },
  /** 电话验证 */
  phoneVer: function (phone) {
    if (phone != null && phone !== '' && verificatRet.phone.test(phone)) {
      return true
    }
    return false
  },
  /** 验证是否为正整数 */
  numberVer: function (num) {
    if (num !== '') {
      return verificatRet.number.test(num)
    } else {
      return false
    }
  },
  /** 验证非零正整数 */
  NZ_numberVer: function (num) {
    if (num !== '') {
      return verificatRet.NZ_number.test(num)
    } else {
      return false
    }
  },
  /** 验证非零负整数 */
  _NZ_numberVer: function (num) {
    if (num !== '') {
      return verificatRet._NZ_number.test(num)
    } else {
      return false
    }
  },
  /** 验证非负整数（正整数 + 0） */
  _noIntNumberVer: function (num) {
    if (num !== '') {
      return verificatRet._noIntNumber.test(num)
    } else {
      return false
    }
  },
  /** 验证非正整数（负整数 + 0） */
  noIntNumberVer: function (num) {
    if (num !== '') {
      return verificatRet.noIntNumber.test(num)
    } else {
      return false
    }
  },
  /** 验证整数 */
  intNumberVer: function (num) {
    if (num !== '') {
      return verificatRet.intNumber.test(num)
    } else {
      return false
    }
  },
  /** 验证正浮点小数 */
  doubleNumberVer: function (num) {
    if (num !== '') {
      return verificatRet.doubleNumber.test(num)
    } else {
      return false
    }
  },
  /** 验证非正浮点小数（负浮点小数 + 0） */
  _noDoubleNumVer: function (num) {
    if (num !== '') {
      return verificatRet._noDoubleNum.test(num)
    } else {
      return false
    }
  },
  /** 验证负浮点小数 */
  _doubleNumberVer: function (num) {
    if (num !== '') {
      return verificatRet._doubleNumber.test(num)
    } else {
      return false
    }
  },
  /** 验证浮点小数 */
  doubleVer: function (num) {
    if (num !== '') {
      return verificatRet.double.test(num)
    } else {
      return false
    }
  }
}

/**
 * 常用字段的验证正则表达式
 */
const validators = {
  // 统一编号
  realSeqNo: [
    {
      reg: /^[IE]/,
      msg: '统一编号由大写字母“I”或“E”开头',
    },
    {
      reg: /^[IE]\d{1,32}$/,
      msg: '统一编号开头为大写字母“I”或“E”，2至32位为数字，最长32位',
    },
  ],
  // 海关编号
  entryId: {
    reg: /^\d{18}$/,
    msg: '请输入正确的18位海关编号',
  },
  // 企业10位海关编码
  entCode: {
    reg: /^\d{10}$/,
    msg: '10位海关编码',
  },
  // 企业18位社会信用代码
  entCodeScc: {
    reg: /^[\dA-Za-z]{18}$/,
    msg: '18位社会信用代码',
  },
  // 身份证
  identityCard: {
    reg: /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$|^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/,
    msg: '身份证不正确'
  },
  // 手机号
  mobile: {
    reg: /^((1[3|4|5|7|8][0-9]{1})+\d{8})$/,
    msg: '请输入正确的手机号'
  },
  // 电子邮箱
  email: {
    reg: /^\w+((-\w+)|(\.\w+))*@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z0-9]+$/,
    msg: '请输入正确的电子邮箱'
  },
  // 座机
  phone: {
    reg: /^0\d{2,3}-?\d{7,8}$/,
    msg: '请输入正确的座机'
  },
  // 数字
  number: {
    reg: /^[0-9]*$/,
    msg: '请输入数字'
  },
  // 非零正整数
  NZ_number: {
    reg: /^\+?[1-9][0-9]*$/,
    msg: '请输入非零正整数'
  },
  // 非零负整数
  _NZ_number: {
    reg: /^-[1-9][0-9]*$/,
    msg: '请输入非零负整数'
  },
  // 非负整数（正整数 + 0）
  _noIntNumber: {
    reg: /^\d+$/,
    msg: '请输入非负整数（正整数 + 0）'
  },
  // 非正整数（负整数 + 0）
  noIntNumber: {
    reg: /^((-\d+)|(0+))$/,
    msg: '请输入非正整数（负整数 + 0）'
  },
  // 整数
  intNumber: {
    reg: /^-?\d+$/,
    msg: '请输入整数'
  },
  // 正浮点小数
  doubleNumber: {
    reg: /^(([0-9]+\.[0-9]*[1-9][0-9]*)|([0-9]*[1-9][0-9]*\.[0-9]+)|([0-9]*[1-9][0-9]*))$/,
    msg: '请输入正浮点小数'
  },
  // 非正浮点小数（负浮点小数 + 0）
  _noDoubleNum: {
    reg: /^((-\d+(\.\d+)?)|(0+(\.0+)?))$/,
    msg: '请输入非正浮点小数'
  },
  // 负浮点小数
  _doubleNumber: {
    reg: /^(-(([0-9]+\.[0-9]*[1-9][0-9]*)|([0-9]*[1-9][0-9]*\.[0-9]+)|([0-9]*[1-9][0-9]*)))$/,
    msg: '请输入负浮点小数'
  },
  // 浮点数
  double: {
    reg: /^(-?\d+)(\.\d+)?$/,
    msg: '请输入浮点数'
  },
}

/**
 * 返回验证方法
 * @param {RegExp|String} reg   正则表达式对象，或字段名称
 * @param {String}        [msg] 错误提示
 * @returns {Function}
 * @example 例1：使用预置的验证方法
 * validator('entryId')
 * @example 例2：自定义验证方法
 * validator(/^\d{18}$/, '请输入正确的18位海关编号')
 */
export default function validator (reg, msg = '') {
  return function (rule, value, callback) {
    let validObj = typeof reg === 'string' ? validators[reg] : { reg, msg }
    if (validObj === undefined) {
      callback(new Error(`没有找到"${reg}"的正则表达式`))
      return
    }

    validObj = Array.isArray(validObj) ? validObj.find(el => !el.reg.test(value)) : validObj

    if (validObj === undefined || validObj.reg.test(value)) {
      callback()
    } else {
      callback(new Error(msg || validObj.msg))
    }
  }
}

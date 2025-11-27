const corrections = {
  // 数字字符串
  numberString: [/[^\d]/g],
  // 数字
  number: [/[^\d.-]/g],
  // 整数
  integer: [/[^\d]/g, [/(^0+)(\d+)/, '$2']],
  // 浮点数
  float: [
    [/[^\d.]/g], // 去掉点与数字之外的所有字符
    [/^\.*(.*?)\.*$/, '$1'], // 去掉字条串前后的点
    [/^0+(\d)(.*)/, '$1$2'], // 去掉多个0
    [/(\d+\.)(.*)/, (v, $1, $2) => $1 + $2.replace(/[^\d]/g, '')], // 只保留一个点
  ],
}

/**
 * #=按正则表达式纠正输入的字符串(可以柯里化链式调用)
 * @param {String}       value  - 源字符串
 * @param {Array|String} [regs] - 正则列表，按顺序链式执行替换[[regexp, replacement], [regexp2, replacement2]]
 * @return {Function|String}
 *
 * @example 例1
 * correction('001.200', 'integer') // 整数：1200
 * @example 例2
 * correction('001.200', [/[^\d]/g, [/(^0+)(\d+)/,'$2']]) // 整数：1200
 * @example 例3
 * correction('001.200')(/[^\d]/g)(/(^0+)(\d+)/,'$2')() // 整数：1200
 */
export function correction (value, regs = null) {
  value = value === null || value === undefined ? '' : (value).toString()

  func.valueOf = func.toString = function () {
    return value
  }

  if (typeof regs === 'string') {
    return corrections[regs] ? correction(value, corrections[regs]) : value
  } else if (Array.isArray(regs)) {
    for (let i = 0; i < regs.length; i++) {
      let reg = Array.isArray(regs[i]) ? regs[i] : [regs[i], '']
      func(reg[0], reg[1] || '')
    }
    return value
  } else {
    return func
  }

  function func (regexp = '', replacement = '') {
    if (regexp) {
      value = value.replace(regexp, replacement)
      return func
    } else {
      return func.valueOf()
    }
  }
}

/**
 * 表单输入纠正
 * @function inputCorrection
 * @param {Object} formData  - 表单model对象
 * @param {String} fieldName - 字段名称
 * @param {String} type      - 纠正规则名称
 * @example
 * correction({fieldOne: ''}, 'fieldOne', 'number')
 */
export default function (formData, fieldName, type) {
  formData[fieldName] = correction(formData[fieldName], type)
}

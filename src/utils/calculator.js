/**
 * 浮点数四则运算计算器（解决浏览器浮点数四则运算时的精度不正确的问题）
 */
const _x = Symbol('x')

class Calculator {
  /**
   * @param {Number} x
   */
  constructor (x) {
    this[_x] = +x
  }

  valueOf () {
    return this[_x]
  }

  toString () {
    return this[_x].toString()
  }

  toFixed (n = 0) {
    return this[_x].toFixed(n)
  }

  /**
   * #=加法add
   * @param {Number} y
   */
  add (y) {
    const m = Math.pow(10, Math.max(Calculator.decimalPlace(this[_x]), Calculator.decimalPlace(y)))
    this[_x] = (this[_x] * m + y * m) / m
    return this
  }

  /**
   * #=减法subtract
   * @param {Number} y
   */
  sub (y) {
    this.add(-y)
    return this
  }

  /**
   * #=除法divide
   * @param {Number} y
   */
  div (y) {
    this[_x] = (Calculator.floatToInteger(this[_x]) / Calculator.floatToInteger(y)) *
      Math.pow(10, Calculator.decimalPlace(y) - Calculator.decimalPlace(this[_x]))
    return this
  }

  /**
   * #=乘法multiply
   * @param {Number} y
   */
  mul (y) {
    this[_x] = (Calculator.floatToInteger(this[_x]) * Calculator.floatToInteger(y)) /
      Math.pow(10, Calculator.decimalPlace(y) + Calculator.decimalPlace(this[_x]))
    return this
  }

  /**
   * #=获取小数位数
   * @param {Number} num
   */
  static decimalPlace (num) {
    const str = (+num).toString()
    return str.indexOf('.') > 0 ? str.split('.')[1].length : 0
  }

  /**
   * #=浮点数转整数
   * @param {Number} num
   */
  static floatToInteger (num) {
    const str = (+num).toString()
    return Number(str.replace('.', ''))
  }
}

/**
 * #=计算器实例
 * @param {Number} num
 * @returns {Calculator}
 *
 * @example 例1
 * +calculator(6000).mul(4.9) // 29400
 * @example 例2
 * +calculator(6000).mul(4.9).div(100) // 294
 *
 */
export default function (num) {
  return new Calculator(num)
}

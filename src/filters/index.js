import { dateFormat } from '@/utils'
import dataDict from '@/api/dataDict'

export function formatDate (val, formatStr) {
  return dateFormat(val, formatStr)
}

/**
 * 字典
 * @param val       代码
 * @param dictName  字典名称
 * @returns {*}
 */
export function fDict (val, dictName) {
  const word = dataDict(dictName)
  return word ? word[val] : val
}

/**
 * 汉字等宽补间
 * @param val 字符串
 * @param em  m的字符长度
 * @returns {*}
 */
export function fEmWide (val, em = 4) {
  if (typeof val === 'string' && val.length < em) {
    const len = val.length
    const size = (em % len) / (len - 1)
    let space = ''
    for (let i = 0; i < size / 0.5; i++) {
      space += '&ensp;'
    }
    return val.split('').join(space)
  } else {
    return val
  }
}

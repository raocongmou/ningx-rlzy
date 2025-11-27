import Numeral from './Numeral'

const formatters = {
  number: Numeral
}

/**
 * 获取默认格式化器
 * @param name
 * @return {*}
 */
export function getFormatter (name) {
  return formatters[name].format
}

export default formatters

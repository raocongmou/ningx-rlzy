/**
 * #=数据源下拉列表
 * #=根据id的值获取数据源列表项的text
 * #=返回el-table formatter方法（数据源的格式化方法）
 */

/**
 * #=数据源下拉列表
 * @param {Array} dataSourceList - [{id:0,text:'A'}, ...]
 * @param {boolean} [isAll] - 是否包含全部选项
 * @return {*}
 */
export function optionList (dataSourceList, isAll = true) {
  return isAll ? [{ id: '', text: '全部' }].concat(dataSourceList) : dataSourceList
}

/**
 * #=根据id的值获取数据源列表项的text
 * @param {Array} dataSourceList - [{id:0,text:'A'}, ...]
 * @param {String} id
 * @return {*}
 */
export function idToText (dataSourceList, id) {
  const list = dataSourceList || []
  const item = list.find(el => el.id === id) || {}
  return item.text || id
}

/**
 * #=返回el-table formatter方法（数据源的格式化方法）
 * @param {Array} dataSourceList - [{id:0,text:'A'}, ...]
 * @return {*}
 */
export function idToTextFormatter (dataSourceList) {
  return (row, column, cellValue, index) => {
    return idToText(dataSourceList, cellValue)
  }
}

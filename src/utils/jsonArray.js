/** ================================================
 * #=JsonArray 数组[{},{}]操作方法
 * @type {search, edit, remove, sort}
 *================================================= */

/**
 * #=搜索json数组
 * searchJson
 *
 * @param  { array }    json      要搜索的目标json数组[{},{}]
 * @param  { json }     keyword   搜索条件是 { Key:value } 键与值; 可以有多个键与值
 * @param  { boolean }  [single]  是否为只找一个结果 默认为 false
 * @return { array }              搜索结果json数组; single=true 时后回单个结果
 *
 * 例1: searchJson(json, {id:"01"});                            //返回结果数组
 * 例2: searchJson(json, {id:"01"}, true);                      //返回第一个结果
 * 例3: searchJson(json, {id:"01"}, function(i,val){});         //搜索成功回调
 */
function searchJson (json, keyword, single = false) {
  const results = []
  for (let i = 0; i < json.length; i++) {
    let isEven = true
    for (let k in keyword) {
      isEven = isEven && json[i][k] === keyword[k]
    }
    if (isEven) {
      results.push(json[i])
      if (typeof single === 'function') {
        if (single(json[i], i, json) === false) break // 搜索成功回调
      } else if (single === true) {
        break
      }
    }// isEven end
  }// for json end

  if (results.length <= 0) return null // 没有找到
  if (single === true) return results[0] // 只找一个
  return results
}// searchJson end

/**
 * 修改json数据(会修改目标json数据)
 * @param  {Array} json    要修改数据的目标json数组[{},{}]
 * @param  {Object}  newData 新json数据
 * @param  {Object}  keyword 搜索条件是 { Key:value } 键与值; 可以有多个键与值
 * @return {Array}         目标json数组
 *
 * 例: editJson(json, {"id":5, "n":"r"}, {id:"01"})
 */
function editJson (json, newData, keyword) {
  json.forEach(function (el) {
    let isEven = true
    for (let k in keyword) {
      isEven = isEven && el[k] === keyword[k]
    }
    if (isEven) {
      for (let k in newData) {
        el[k] = newData[k]
      }
    }
  })
  return json
}// editJson end

/**
 * #=删除json数据(会修改目标json数据)
 * @param  {array}   json         要删除数据的目标json数组[{},{}]
 * @param  {json}    keyword      搜索条件是 { Key:value } 键与值; 可以有多个键与值
 * @param  {string}  [parentKey]  可以根据parentKey, 删除其下级节点
 * @return {array}                目标json数组
 *
 * 例: removeJson(json, {id:"01"})
 */
function removeJson (json, keyword, parentKey) {
  const indexs = [] // 记录要删除的位置

  for (let i = 0; i < json.length; i++) {
    let isEven = true
    for (let k in keyword) {
      isEven = isEven && json[i][k] === keyword[k]
    }
    if (isEven) {
      indexs.push(i)
      // json.splice(i,1);
    }
  }// for end

  // 删除
  const pids = []
  for (let i = indexs.length - 1; i >= 0; i--) {
    pids.push(json[indexs[i]]['id'])
    json.splice(indexs[i], 1)
  }

  // 删除子级结点
  if (parentKey) {
    const pkeyObj = {}
    for (let i = pids.length - 1; i >= 0; i--) {
      pkeyObj[parentKey] = pids[i]
      removeJson(json, pkeyObj[parentKey], parentKey)
    }
  }

  return json
}// removeJson end

/**
 * 增加json数据(会修改目标json数据)
 * @param  {array}   json     要新数据的目标json数组[{},{}]
 * @param  {json}    newData  新json数据{"key":"val"}
 * @param  {number}  [index]  插入位置 默认为0开始位置
 * @return {array}            目标json数组
 *
 * 例1: addJson(json, {"key":"val"})
 * 例2: addJson(json, {"key":"val"}, 0)
 */

/*
  function addJson (json, newData, index) {
    // json.unshift(newData)
    index = index || 0
    json.splice(index, 0, newData)
    return json
  } // addJson end
*/

/**
 * json数据排序(会修改目标json数据)
 * @param  {array}  json    要新数据的目标json数组[{},{}]
 * @param  {string} key     排序的字段名称
 * @param  {string} [order] 顺序 默认为"ASC"为升序，"DESC"为降序
 * @return {array}          目标json数组
 *
 * 例1: addJson(json, "id")
 * 例2: addJson(json, "id", "DESC")
 */
function sortJson (json, key, order = 'ASC') {
  // 数字排序
  json.sort(function (a, b) {
    let va = a[key]
    let vb = b[key]
    va = Number.isNaN(va - 0) ? va : va - 0
    vb = Number.isNaN(vb - 0) ? vb : vb - 0
    if (order === 'DESC') {
      return vb - va
    } else {
      return va - vb
    }
  })
  return json
}// sortJson end

/**
 * 查询json数组是否包含给定的值
 * @param  {array}   json         要删除数据的目标json数组[{},{}]
 * @param  {json}    keyword      搜索条件是 { Key:value } 键与值; 可以有多个键与值
 * @returns {boolean}
 */
function includesJson (json, keyword) {
  if (json.length) {
    const v = searchJson(json, keyword, true)
    return v !== null
  } else {
    return false
  }
}

export default {
  search: searchJson,
  edit: editJson,
  remove: removeJson,
  sort: sortJson,
  includes: includesJson,
}

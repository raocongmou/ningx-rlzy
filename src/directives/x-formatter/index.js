import { debounce } from '@/utils'
import Util from './utils/Util'
import DefaultFormatters from './formatters'

/**
 * 格式化指令
 */
export default {
  bind (el, binding, vnode) {
    el.formatter = initFormatter(el, binding, vnode)
    el.formatter(el, binding, vnode)
  },
  inserted (el, binding, vnode) {
  },
  componentUpdated (el, binding, vnode) {
    el.formatter(el, binding, vnode)
  },
  unbind (el, binding) {
  }
}

function initFormatter (el, binding, vnode) {
  return debounce(updateValue, 40)
}

/**
 * 处理数据
 * @param el
 * @param binding
 * @param vnode
 */
function updateValue (el, binding, vnode) {
  const inputEl = Util.queryInputElementInside(el)
  const vcInstance = vnode.componentInstance

  const handler = {
    format: v => v,
    parse: v => v
  }

  if (typeof binding.value === 'string') {
    handler.format = DefaultFormatters[binding.value].format
    handler.parse = DefaultFormatters[binding.value].parse
  }

  if (vcInstance && inputEl instanceof HTMLInputElement) {
    // el-input
    vcInstance.$nextTick(() => {
      inputEl.value = handler.format(vcInstance.value)
      inputEl.rawValue = handler.parse(inputEl.value)

      if (!(inputEl.disabled && inputEl.readonly) && inputEl.oldRawValue !== inputEl.rawValue) {
        inputEl.oldRawValue = inputEl.rawValue
        vcInstance.$emit('input', inputEl.rawValue)
      }
    })
  } else if (inputEl instanceof HTMLInputElement) {
    // input
    inputEl.value = handler.format(inputEl.value)
    inputEl.rawValue = handler.parse(inputEl.value)
    if (!(inputEl.disabled && inputEl.readonly) && inputEl.oldRawValue !== inputEl.rawValue) {
      inputEl.oldRawValue = inputEl.rawValue
      inputEl.value = inputEl.rawValue
      Util.trigger(inputEl, 'input')
      inputEl.value = handler.format(inputEl.rawValue)
    }
  } else {
    el.innerHTML = handler.format(el.innerHTML)
  }
}

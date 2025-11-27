export const tabList = []
export default {
  bind (el, binding, vnode) {
    addTab(el, binding, vnode)
    el.addEventListener('keyup', handleEnter)
  },
  inserted (el, binding, vnode) {
  },
  componentUpdated (el, binding, vnode) {
  },
  unbind (el, binding) {
    el.removeEventListener('keyup', handleEnter)
    removeTab(el)
  }
}

function handleEnter (event) {
  const target = this
  const isEnter = event.target.tagName === 'TEXTAREA' ? event.ctrlKey && event.keyCode === 13 : event.keyCode === 13
  if (isEnter) {
    setTimeout(() => {
      // 绑定自定义指令的标签对象(htmlElement)
      const tabs = tabList.sort((a, b) => {
        return a.index - b.index
      })
      const arrIndex = tabs.findIndex(item => item.el === target)

      // 跳转到下一个Tabindex
      const currentTab = tabs[arrIndex]
      const vcInstance = currentTab.vnode.componentInstance

      // 如果是elform先校验
      if (vcInstance && vcInstance.elForm && vcInstance.elFormItem && vcInstance.elFormItem.prop) {
        vcInstance.elForm.validateField(vcInstance.elFormItem.prop, function (valid, object) {
          !valid && nextTab(tabs, currentTab, arrIndex)
        })
      } else {
        nextTab(tabs, currentTab, arrIndex)
      }
    })
  }
}

// 下一个
function nextTab (tabs, currentTab, arrIndex) {
  currentTab.next(function (nextIndex) {
    let nextTab = null
    if (nextIndex) {
      nextTab = tabs.find(item => item.index === nextIndex && item.group === currentTab.group)
    } else {
      for (let i = arrIndex + 1; i < tabList.length; i++) {
        let tab = tabList[i]
        if (tab && tab.group === currentTab.group && (tab.vnode.componentInstance || tab.el).disabled !== true) {
          nextTab = tab
          break
        }
      }
    }
    if (nextTab) {
      const currentVcNode = currentTab.vnode.componentInstance;
      ((currentVcNode && currentVcNode.blur ? currentVcNode : null) || currentTab.el).blur()

      const nextVcNode = nextTab.vnode.componentInstance;
      ((nextVcNode && nextVcNode.focus ? nextVcNode : null) || nextTab.el).focus()
    }
  })
}

function addTab (el, binding, vnode) {
  const value = {
    index: 0,
    group: binding.arg || getGroupNameByVnode(vnode) || '',
    next: cb => cb()
  }
  if (typeof binding.value === 'number') {
    value.index = binding.value
  } else {
    value.index = binding.value.index
    value.next = typeof binding.value.next === 'number'
      ? cb => {
        cb(binding.value.next)
      }
      : (binding.value.next || value.next)
  }
  tabList.push({
    ...value,
    el,
    vnode
  })
}

function removeTab (el) {
  const index = tabList.findIndex(item => item.el === el)
  if (index >= 0) {
    tabList.splice(index, 1)
  }
}

function getGroupNameByVnode (vnode) {
  const vcInstance = vnode.componentInstance
  if (vcInstance) {
    let parent = vcInstance.$parent
    let parentName = parent.$options.name
    while (parentName !== 'XEnterindexGroup' && parent !== parent.$root) {
      parent = parent.$parent
      parentName = parent.$options.name
    }
    return parent.group || ''
  } else {
    return ''
  }
}

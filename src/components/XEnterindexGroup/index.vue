<template>
  <div>
    <slot :group="group"></slot>
  </div>
</template>
<script>
import { tabList } from '@/directives/x-enterindex'

let XEnterindexGroupIndex = 0

export default {
  name: 'XEnterindexGroup',
  props: {
    group: {
      type: String,
      default: () => {
        return 'XEnterindexGroup-' + (++XEnterindexGroupIndex) // Date.now() + (Math.random() + '').replace('.', '')
      }
    }
  },
  methods: {
    toIndex (enterIndex) {
      const tabs = tabList.sort((a, b) => {
        return a.index - b.index
      })
      const tab = tabs.find(item => item.index === enterIndex && item.group === this.group)
      if (tab) {
        const vcNode = tab.vnode.componentInstance;
        ((vcNode && vcNode.focus ? vcNode : null) || tab.el).focus()
      }
    }
  }
}
</script>

<template>
  <span>{{second}}</span>
</template>
<script>
import { createDate } from '@/utils'

export default {
  name: 'TaskStopwatch',
  customOption: {
    timer: '',
  },
  props: {
    time: [String, Number]
  },
  data () {
    return {
      second: 0
    }
  },
  created () {
    this.$options.customOption.timer = setInterval(() => {
      if (this.time) {
        this.second = Math.floor((createDate().getTime() - createDate(this.time).getTime()) / 1000)
      }
    }, 1000)
  },
  destroyed () {
    clearInterval(this.$options.customOption.timer)
  }
}
</script>

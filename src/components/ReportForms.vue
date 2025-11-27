<template>
  <iframe
    :src="src"
    frameborder="0"
    style="width: 100%;height: 800px;"
    allowTransparency="true"
    class="ReportForms"></iframe>
</template>
<script>
import { JsonSerialize } from '@/utils/commonFn'
export default {
  name: 'ReportForms',
  props: {
    rpx: String,
    params: Object,
  },
  data () {
    return {
      // src: ''
    }
  },
  computed: {
    queryStr () {
      return JsonSerialize(this.params)
    },
    src () {
      return `${window.location.origin}/iframe/rqReport/reportJsp/showReport.jsp?rpx=${this.rpx}.rpx&${this.queryStr}&decimal=2&t=${Math.random()}`
    }
  },
  created () {
    // this.src = `${window.location.origin}/iframe/rqReport/reportJsp/showReport.jsp?rpx=${this.rpx}.rpx&${this.queryStr}&decimal=2&t=${Math.random()}`
  }
}
</script>

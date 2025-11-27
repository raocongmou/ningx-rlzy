<template>
  <iframe
    ref="elIFrame"
    frameborder="0"
    allowTransparency="true"
    class="XIframe"
    :style="ifrStyle"
    :src="src"
    @load="handleLoad"
  />
</template>
<script>
import { getToken } from '@/utils/auth' // 验权
export default {
  name: 'XIframe',
  customOption: {
    channel: null,
  },
  props: {
    src: String,
    width: [Number, String],
    height: [Number, String],
  },
  data () {
    return {
      token: getToken(),
      newHeight: this.height,
    }
  },
  computed: {
    ifrStyle () {
      return {
        height: this.newHeight,
        minHeight: this.height ? 'auto' : '99%',
      }
    },
  },
  watch: {
    src (newV, oldV) {
      // console.log('path:', newV)
      // this.$refs.elIFrame.contentWindow.location.replace(newV)
      this.reload(newV)
    },
    height (newV, oldV) {
      this.newHeight = newV
    },
  },
  methods: {
    reload (src) {
      // this.$refs.elIFrame.contentWindow.location.replace(this.src)
      this.sendMsgToIframe({ action: 'Replace', data: src })
    },
    handleLoad () {
      const ifrWindow = this.$refs.elIFrame.contentWindow
      // ifrWindow.postMessage('Hello from the main page!', '*')
      ifrWindow.postMessage({ action: 'SetToken', data: this.token }, '*')
    },
    handleResize (v) {
      console.log('handleResize', v)
      this.newHeight = (v.height + 2) + 'px'
    },
    /**
     * 调用报关单页面的方法
     * @param msg // { "action": 'FunctionName', "data": '参数' }
     */
    sendMsgToIframe (msg = 'message from top window') {
      const ifrWindow = this.$refs.elIFrame.contentWindow
      ifrWindow.postMessage(msg, '*')
    },
    handleMessage (e) {
      this.$emit('message', e.data)
      if (e.data.action === 'appResize' && this.height === 'auto') {
        this.handleResize(e.data.data)
      }
      if (e.data.action === 'appRouterPush' && e.data.data) {
        this.$router.push(e.data.data)
      }
    },
  },
  mounted () {
    // console.log('mounted getToken', getToken())
    window.addEventListener('message', this.handleMessage, false)

    try {
      const ifrWindow = this.$refs.elIFrame.contentWindow
      ifrWindow.document.documentElement.style.overflow = 'hidden'
      ifrWindow.document.body.style.padding = '25px'
      ifrWindow.document.body.style.overflowY = 'auto'
    } catch (e) {
    }
  },
  destroyed () {
    window.removeEventListener('message', this.handleMessage)
  },
}
</script>
<style scoped>
.XIframe {
  display: block;
  width: 100%;
  background: transparent;
  border: 0;
}
</style>

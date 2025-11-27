<template>
  <div
    v-if="isIframe"
    ref="pdfBox"
    style="width: 100%; height: 100%;"
  >
  </div>
  <div v-else class="pdf-viewer">
    <el-button type="primary" size="mini" @click.stop="previousPage">上一页2</el-button>
    <el-button type="primary" size="mini" @click.stop="nextPage">下一页</el-button>
    <el-button type="primary" size="mini" @click.stop="clock">顺时针</el-button>
    <el-button type="primary" size="mini" @click.stop="counterClock">逆时针</el-button>
    <el-button type="primary" size="mini" @click.stop="zoomIn">放大</el-button>
    <el-button type="primary" size="mini" @click.stop="zoomOut">缩小</el-button>
    <div class="pdf-viewer__body">
      <pdf
        v-if="src"
        style="display: inline-block; width: 100%; transform-origin: 0 0;"
        :style="`transform: scale(${pdfZoom})`"
        :src="src"
        :rotate="pageRotate"
        :page="pdfPage"
        @num-pages="pageCount = $event"
        @page-loaded="pdfPage = $event"
      ></pdf>
    </div>
  </div>
</template>
<script>
import pdf from 'vue-pdf'
import PDFObject from 'pdfobject'

export default {
  name: 'PdfViewer',
  components: {
    pdf
  },
  props: {
    src: [String, Object, Uint8Array],
    isIframe: Boolean
  },
  data () {
    return {
      pageRotate: 0,
      pageCount: 0,
      pdfZoom: 1,
      pdfPage: 1
    }
  },
  mounted () {
    if (this.isIframe) {
      this.$watch('src', (v) => {
        PDFObject.embed(v || '', this.$refs.pdfBox)
      }, { immediate: true })
    }
  },
  methods: {
    clock () {
      this.pageRotate += 90
    },
    counterClock () {
      this.pageRotate -= 90
    },
    zoomOut () {
      this.pdfZoom = this.pdfZoom <= 0.5 ? 0.5 : this.pdfZoom - 0.1
    },
    zoomIn () {
      this.pdfZoom = this.pdfZoom >= 1.5 ? 1.5 : this.pdfZoom + 0.1
    },

    // PDF改变页数
    previousPage () {
      let p = this.pdfPage
      p = p > 1 ? p - 1 : this.pageCount
      this.pdfPage = p
    },
    nextPage () {
      let p = this.pdfPage
      p = p < this.pageCount ? p + 1 : 1
      this.pdfPage = p
    }
  }
}

</script>
<style lang="scss" scoped>
.pdf-viewer {
}

.pdf-viewer__body {
  overflow: auto;
}
</style>

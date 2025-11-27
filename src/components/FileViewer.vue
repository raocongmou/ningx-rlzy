<template>
  <div
    style="min-height: 50vh"
    v-loading="loading"
    element-loading-text="拼命加载中..."
    element-loading-background="rgba(0,0,0,0.5)"
  >
    <div v-if="src" style="text-align: center">
      <el-image
        v-if="fileType === 'img'"
        fit="full"
        :src="src"
      />
      <pdf-viewer
        v-else-if="fileType === 'pdf'"
        style="height: 70vh"
        is-iframe
        :src="src"
      />
      <el-alert v-else center show-icon :closable="false">
        文件“{{ fileName }}”不支持预览，【
        <el-link :href="src" :download="fileName">请点击下载</el-link>
        】
      </el-alert>
    </div>
  </div>
</template>
<script>
import PdfViewer from '@/components/PdfViewer'

export default {
  name: 'FileViewer',
  components: {
    PdfViewer
  },
  props: {
    src: [String, Object, Uint8Array],
    fileName: String,
    loading: Boolean
  },
  data () {
    return {}
  },
  computed: {
    fileType () {
      const fileName = this.fileName || this.src
      const idx = fileName.lastIndexOf('.')
      // const extName = idx >= 0 ? fileName.substring(idx + 1) : ''
      let extName = idx >= 0 ? fileName.substring(idx + 1) : ''
      if (extName === 'PDF') extName = extName.toLocaleLowerCase()
      return ['jpg', 'jpeg', 'png', 'bmp'].includes(extName) ? 'img' : extName
    }
  }
}
</script>

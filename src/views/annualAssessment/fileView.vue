<template>
  <div
    style="min-height: 80vh"
    v-loading="loadingFile"
    element-loading-text="拼命加载中..."
    element-loading-background="rgba(0,0,0,0.5)"
  >
    <div v-if="src" style="text-align: center">
      <el-image
        v-if="fileType === 'img'"
        style="height: 90vh"
        :src="src"
      />
      <!-- fit="full" -->
      <pdf-viewer
        v-else-if="fileType === 'pdf'"
        style="height: 90vh"
        is-iframe
        :src="src"
      />
      <el-alert v-else center show-icon :closable="false">
        文件“{{ params.fileName }}”不支持预览，【
        <el-link :href="src" :download="params.fileName">请点击下载</el-link>
        】
      </el-alert>
    </div>
    <el-alert v-else-if="!loadingFile" type="error" center show-icon :closable="false">
      加载失败！
    </el-alert>
  </div>
</template>
<script>
import { previewPDFById } from '@/api/hr/userFile.js'
import PdfViewer from '@/components/PdfViewer'

export default {
  components: {
    PdfViewer
  },
  props: {
    params: {
      type: Object,
      default: () => ({
        fileUuId: '',
        fileName: ''
      })
    }
  },
  data () {
    return {
      loadingFile: false,
      src: ''
    }
  },
  computed: {
    fileType () {
      const fileName = this.params.fileName
      const idx = fileName.lastIndexOf('.')
      // const extName = idx >= 0 ? fileName.substring(idx + 1) : ''
      let extName = idx >= 0 ? fileName.substring(idx + 1) : ''
      // if (extName === 'PDF') extName = extName.toLocaleLowerCase()
      return ['jpg', 'jpeg', 'png', 'bmp'].includes(extName) ? 'img' : extName
    }
  },
  methods: {
    fetchData () {
      console.log('params');
      this.src = ''
      this.loadingFile = true
      previewPDFById(this.params.fileUuid).then(res => {
        console.log('res', res);
        this.src = res
      })
      .finally(() => {
        this.loadingFile = false
      })
    }
  },
  mounted () {
    this.$nextTick((_) => {
      this.fetchData()
    })
  }
}
</script>

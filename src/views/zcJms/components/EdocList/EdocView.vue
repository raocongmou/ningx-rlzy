<template>
  <div
    style="min-height: 50vh"
    v-loading="loadingFile"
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
        文件“{{ params.edocName }}”不支持预览，【
        <el-link :href="src" :download="params.edocName">请点击下载</el-link>
        】
      </el-alert>
    </div>
    <el-alert v-else-if="!loadingFile" type="error" center show-icon :closable="false">
      加载失败！
    </el-alert>
  </div>
</template>
<script>
import { previewPDFById } from '@/api/crrc/zcJmsPrjbaedoc'
import PdfViewer from '@/components/PdfViewer'

export default {
  components: {
    PdfViewer
  },
  props: {
    params: {
      type: Object,
      default: () => ({
        oid: '',
        edocName: ''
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
      const fileName = this.params.edocName
      const idx = fileName.lastIndexOf('.')
      // const extName = idx >= 0 ? fileName.substring(idx + 1) : ''
      let extName = idx >= 0 ? fileName.substring(idx + 1) : ''
      if (extName === 'PDF') extName = extName.toLocaleLowerCase()
      return ['jpg', 'jpeg', 'png', 'bmp'].includes(extName) ? 'img' : extName
    }
  },
  methods: {
    fetchData () {
      this.src = ''
      this.loadingFile = true
      previewPDFById(this.params.oid).then(res => {
        this.src = res
      }).finally(() => {
        this.loadingFile = false
      })
    }
  },
  mounted () {
    this.fetchData()
  }
}
</script>

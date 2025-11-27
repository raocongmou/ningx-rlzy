<template>
  <el-row
    type="flex"
    :gutter="20"
  >
    <el-col
      v-loading="loading"
      style="min-height: 320px"
      element-loading-text="拼命加载中..."
      element-loading-background="rgba(0,0,0,0.5)"
      :span="showPdfOnly ? 24 : 12"
    >
      <div v-if="pdfSrc" style="text-align: center">
        <el-image
          v-if="fileType === 'img'"
          fit="full"
          :src="pdfSrc"
        />
        <pdf-viewer
          v-else-if="fileType === 'pdf'"
          style="height: 70vh"
          is-iframe
          :src="pdfSrc"
        />
        <el-alert v-else center show-icon :closable="false">
          文件“{{ params.fileName }}”不支持预览，【
          <el-link :href="pdfSrc" :download="params.fileName">请点击下载</el-link>
          】
        </el-alert>
      </div>

      <el-alert v-else-if="!loading" type="error" center show-icon :closable="false">
        加载失败！
      </el-alert>
    </el-col>
    <el-col :span="12" v-if="!showPdfOnly">
      <declare-tab-view-invoice
        v-if="params.seqNo"
        :headId="headId"
        :params="params"
        :docType="docType"
        :iEFlag="iEFlag"
      />
    </el-col>
  </el-row>
</template>

<script>
import { previewPDFById } from '@/api/crrc/entBillManager'
import PdfViewer from '@/components/PdfViewer'
import DeclareTabViewInvoice from './DeclareTabViewInvoice'

export default {
  name: 'DeclareTabView',
  components: {
    DeclareTabViewInvoice,
    PdfViewer
  },
  props: {
    headId: String,
    docType: String,
    iEFlag: String,
  },
  data () {
    return {
      loading: false,
      pdfSrc: '',
      params: {
        oid: '',
        seqNo: '',
        edocCode: ''
      }
    }
  },
  computed: {
    fileType () {
      const fileName = this.params.fileName
      const idx = fileName.lastIndexOf('.')
      let extName = idx >= 0 ? fileName.substring(idx + 1) : ''
      if (extName === 'PDF') extName = extName.toLocaleLowerCase()
      console.log('extName', extName)
      return ['jpg', 'jpeg', 'png', 'bmp'].includes(extName) ? 'img' : extName
    },
    showPdfOnly () {
      // return ['00000009', '80000001', '80000002', '00000005'].includes(this.params.edocCode)
      return !['00000001', '00000002', '00000003', '00000004'].includes(this.params.edocCode)
    }
  },
  methods: {
    fetchData () {
      this.loading = true
      this.pdfSrc = ''
      previewPDFById(this.params.oid).then(url => {
        this.pdfSrc = url
      }).finally(() => {
        this.loading = false
      })
    },
    open (row) {
      this.params = row
      this.fetchData()
    }
  }
}
</script>

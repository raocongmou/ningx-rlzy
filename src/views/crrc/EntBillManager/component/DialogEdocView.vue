<template>
  <el-dialog
    title="单证预览"
    append-to-body
    width="90%"
    top="5vh"
    :visible.sync="dialogVisible"
    @opened="handleOpened"
    @closed="handleClosed"
  >
    <file-viewer
      :loading="loading"
      :file-name="params.fileName"
      :src="src"
    />
  </el-dialog>
</template>
<script>
import dialogMixin from '@/mixins/dialogMixin'
import FileViewer from '@/components/FileViewer'
import { previewPDFById } from '@/api/crrc/entBillManager'

export default {
  components: {
    FileViewer
  },
  mixins: [dialogMixin],
  props: {
    params: {
      type: Object,
      default: () => ({
        oid: '',
        fileName: ''
      })
    }
  },
  data () {
    return {
      loading: false,
      src: ''
    }
  },
  methods: {
    fetchData () {
      this.src = ''
      this.loading = true
      previewPDFById(this.params.oid).then(res => {
        this.src = res
      }).finally(() => {
        this.loading = false
      })
    },
    handleOpened () {
      this.$nextTick(() => {
        this.fetchData()
      })
    },
    handleClosed () {
      this.src = ''
    }
  }
}
</script>

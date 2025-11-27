<template>
  <el-dialog :title="title || '上传文件(后台任务)'" :visible.sync="dialogVisible" :before-close="handleBeforeClose">
    <upload-attach
      style="width: 100%"
      v-bind="$attrs"
      v-model="importForm.attList"
      drag
      :multiple="false"
      :show-file-list="false"
      :accept="accept"
      :uploadAction="uploadAction"
      :placeholder="`支持文件为：${accept}`"
      :name="name"
      :data="formData"
      @upLoadCallback="upLoadCallback"></upload-attach>
  </el-dialog>
</template>

<script>
import { getTaskUploadFileUrl } from '@/api/optStatusTask'
import UploadAttach from '@/components/UploadAttach'

export default {
  name: 'UploadDialogOfTask',
  components: { UploadAttach },
  props: {
    title: String,
    visible: Boolean,
    name: { type: String, default: 'file' },
    data: { type: Object, default: () => ({}) },
    uploadAction: {
      type: String,
      default: getTaskUploadFileUrl()
    },
    accept: String
  },
  data () {
    return {
      importForm: {
        attList: []
      },
    }
  },
  computed: {
    formData () {
      const data = { ...this.data }
      data.frontComment = JSON.stringify({
        fullPath: this.$route.fullPath,
        title: this.$route.meta.title,
        nav: this.$route.matched.map(el => ({ path: el.path, title: el.meta.title }))
      })
      return data
    },
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      }
    }
  },
  methods: {
    handleBeforeClose (done) {
      done()
    },
    upLoadCallback (v) {
      this.$emit('success', this.importForm.attList)
      this.$emit('done', v)
      this.importForm.attList = []
      this.dialogVisible = false
    }
  }
}
</script>

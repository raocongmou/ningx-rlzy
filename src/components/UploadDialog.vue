<template>
  <el-dialog :title="title || '上传文件'" :visible.sync="dialogVisible" :before-close="handleBeforeClose">
    <slot></slot>
    <upload-attach
      style="width: 100%"
      v-bind="$attrs"
      v-model="importForm.attList"
      drag
      :accept="accept"
      :uploadAction="uploadAction"
      :placeholder="`支持文件为：${accept}`"
      :name="name"
      :data="data"
      @upLoadCallback="upLoadCallback"></upload-attach>
  </el-dialog>
</template>

<script>
import UploadAttach from '@/components/UploadAttach'

export default {
  name: 'UploadDialog',
  components: { UploadAttach },
  props: {
    title: String,
    visible: Boolean,
    name: { type: String, default: 'file' },
    data: { type: Object, default: () => ({}) },
    uploadAction: {
      type: String,
      default: '/api/dev/customs/upload/file'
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

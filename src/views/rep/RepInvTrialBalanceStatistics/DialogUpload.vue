<template>
  <el-dialog :title="title || '导入'" :visible.sync="dialogVisible" width="600px">
    <el-form ref="importForm" :model="importForm">
      <el-row>
        <el-col :span="24">
          <el-form-item prop="attList">
            <upload-attach
              v-model="importForm.attList"
              drag
              :placeholder="`只能上传${ accept }文件，且不超过20M`"
              :accept="accept"
              :uploadAction="uploadAction"
              @upLoadCallback="upLoadCallback"></upload-attach>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </el-dialog>
</template>
<script>
import UploadAttach from '@/components/UploadAttach'

export default {
  name: 'DialogUpload',
  components: { UploadAttach },
  props: {
    title: String,
    visible: Boolean,
    uploadAction: String,
    accept: {
      type: String,
      default: '.txt,.xls,.xlsx'
    }
  },
  data () {
    return {
      importData: {
        importFile: '1'
      },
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
    upLoadCallback () {
      this.$emit('upLoadCallback')
      this.dialogVisible = false
    }
  }
}
</script>

<template>
<div class="el-upload-box">
  <el-upload
    ref="upload"
    :action="uploadAcion"
    :file-list="fileList"
    :data="requestData"
    :limit="1"
    :on-success="hanleSuccess"
    :before-upload="beforeAvatarUpload"
    :on-remove="handleRemove"
    :show-file-list="showFileList">
    <el-button slot="trigger" size="mini" type="primary">{{ uploadLabel }}</el-button>
    <slot name="uploadbar"></slot>
  </el-upload>

</div>
</template>

<script>
export default {
  name: 'UploadFile',
  components: {},
  props: {
    fileList: {
      type: Array,
      default: () => []
    },
    inline: {
      type: Boolean,
      default: true
    },
    uploadLabel: {
      type: String,
      default: '立即上传'
    },
    uploadAcion: {
      type: String,
      default: '/api/ccp-system/upload/filePub'
    },
    showFileList: {
      type: Boolean,
      default: true
    },
    beforeAvatarUpload: {
      type: Function,
      defaut: () => this.defaultBeforeAvatarUpload()
    },
    requestData: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {

    }
  },
  computed: {

  },
  methods: {
    hanleSuccess (response, file, fileList) {
      if (response.code !== 1) {
        this.$message.error(response.message)
        this.$refs.upload.clearFiles()
      } else {
        let resData = Object.assign({}, response.data, { uploadFileName: file.name })
        this.$emit('getFileData', resData)
      }
      if (!this.showFileList) {
        this.$refs.upload.clearFiles() // 成功后清空已上传的文件列表
      }
    },
    defaultBeforeAvatarUpload (file) {
      /*      const isFile = (file.type === 'text/plain' ||
                      file.type === 'application/pdf' ||
                      file.type === 'image/png' ||
                      file.type === 'application/rar' ||
                      file.type === 'application/zip' ||
                      file.type === 'application/msword' ||
                      file.type === 'application/vnd.ms-powerpoint' ||
                      file.type === 'application/vnd.ms-execl')

      if (!isFile) {
        this.$message.error('上传文件格式不对')
        return isFile
      } */
      const isLt2M = file.size / 1024 / 1024 < 20
      if (!isLt2M) {
        this.$message.error('上传文件不能超过20m')
        // return isFile && isLt2M
        return isLt2M
      }
      return true
    },
    handleRemove (file, fileList) {
      this.$emit('removeFile')
    }
  },
  created () {

  }
}
</script>

<style lang="scss">

</style>

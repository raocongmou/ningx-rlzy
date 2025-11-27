<template>
  <el-upload
    ref="uploadAttach"
    class="el-upload--attach upload-full"
    :class="{'el-upload--attach-readonly': readonly}"
    v-loading="loading"
    element-loading-text="数据检查上传中"
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(0,0,0,0.8)"
    :accept="accept"
    :multiple="multiple"
    :list-type="listType"
    :action="uploadAction"
    :file-list="fileList"
    :before-upload="beforeUpload"
    :before-remove="beforeRemove"
    :on-progress="handleUploadProgress"
    :on-success="handleSuccess"
    :on-preview="handlePreview"
    :on-remove="handleRemove"
    :on-exceed="handleExceed"
    :on-error="handleError"
    :headers="tokenHeader"
    v-bind="$attrs">
    <el-button
      icon="el-icon-plus"
      type="primary"
      plain
      title="点击上传文件" v-if="showUpLoadBtn"></el-button>
    <i class="el-icon-upload" v-if="isDrag"></i>
    <div class="el-upload__text" v-if="isDrag">将文件拖到此处，或<em>点击上传</em></div>
    <template #tip v-if="placeholder !== ''">
      <div
        class="el-upload__tip"
        style="margin-left: 1em; display: inline-block; color: #999"
      >{{ placeholderText }}
      </div>
    </template>
  </el-upload>
</template>

<script>
import jsonArray from '@/utils/jsonArray'
import getFileIconByExt from '@/utils/getFileIconByExt'
import { downloadFile } from '@/utils/download'
import { getToken } from '@/utils/auth'
import store from '@/store'
import router from '@/router'

// const uploadAction = process.env.UPLOAD_API
const filesApi = process.env.FILES_API

export default {
  props: {
    placeholder: String,
    readonly: Boolean,
    uploadAction: String,
    multiple: {
      type: Boolean,
      default: true
    },
    listType: {
      type: String,
      default: 'picture'
    },
    accept: {
      type: String,
      default: '.gif,.jpg,.jpeg,.png,.bmp,.txt,.pdf,.doc,.docx,.ppt,.pptx,.zip,.rar,.xls,.xlsx,.htm,.html'
    },
    // 单个文件大小
    singleSize: {
      type: Number,
      default: 20 * 1024 * 1024
    },
    value: {
      type: Array,
      default: () => []
    },
    field: {
      type: Object,
      default: () => ({
        name: 'attName', // 文件名称
        url: 'attUrl', // 文件路径
        type: 'type', // 文件媒体类型
        ext: 'ext', // 文件扩展名
        size: 'attSize', // 文件大小
        pixel: 'pixel' // 图片像素大小(width)x(height), 如：400x300
      })
    }
  },
  data () {
    return {
      loading: false,
      tokenHeader: {
        userToken: getToken(),
        sysType: 'ECIS'
        // 'content-Type': false,
        // enctype: 'multipart/form-data'
      },
      fileList: this.inputFormat(this.value)
    }
  },
  watch: {
    value (v) {
      this.fileList = this.inputFormat(v)
    }
  },
  computed: {
    isDrag: function () {
      return this.$attrs['drag'] === ''
    },
    showUpLoadBtn: function () {
      if (this.isDrag) {
        return false
      } else {
        return !this.readonly
      }
    },
    placeholderText () {
      const type = this.accept.replace(/\./g, '').replace(/,/g, '、')
      const size = this.singleSize / 1024 / 1024
      return this.placeholder || `只能上传${type}文件，且不超过${size}M`
    }
  },
  methods: {
    handleUploadProgress (event, file, fileList) {
      this.loading = true
      console.log(event, file, fileList)
    },
    inputFormat (v) {
      return v.map(el => {
        const ext = (el[this.field.name] || '').match(/\.\w+$/g) || ['.file']
        return {
          name: el[this.field.name], // 文件名称
          originalFileUrl: el[this.field.url], // 原文件路径
          size: el[this.field.size], // 原文件大小
          url: getFileIconByExt(ext[0].slice(1)) // 缩略图
        }
      })
    },
    outputFormat (v) {
      return v.map(el => {
        return {
          [this.field.name]: el.name,
          [this.field.url]: el.originalFileUrl,
          [this.field.size]: el.size
        }
      })
    },
    beforeUpload (file) {
      console.log(file.size, this.singleSize)
      const ext = (file.name || '').match(/\.\w+$/g) || ['.file']
      if (ext[0] === '.PDF') ext[0] = ext[0].toLocaleLowerCase()
      console.log('ext', ext)
      if (!this.accept.split(',').includes(ext[0])) {
        this.$message({
          showClose: true,
          message: `请上传${this.accept}格式文件`,
          type: 'warning'
        })
        file.unlimit = true
        return false
      } else if (file.size > this.singleSize) {
        this.$message({
          showClose: true,
          message: `文件大小不能超过${this.singleSize / 1024 / 1024}M!`,
          type: 'warning'
        })
        file.unlimit = true
        return false
      } else {
        return true
      }
    },
    beforeRemove (file, fileList) {
      return file.raw && file.raw.unlimit ? Promise.resolve(true) : this.$confirm(`确定移除 ${file.name}？`)
    },
    handleRemove (file, fileList) {
      jsonArray.remove(this.fileList, { originalFileUrl: file.originalFileUrl })
      this.$emit('input', this.outputFormat(this.fileList))
    },
    handlePreview (file) {
      downloadFile(`${filesApi}/${file.originalFileUrl}`)
    },
    handleExceed (files, fileList) {
      this.$message.warning(`当前限制选择 3 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`)
    },
    handleSuccess (response, file, fileList) {
      this.loading = false
      if (response.code === 1) {
        this.$message({
          // message: '导入成功',
          message: response.message ? response.message : '导入成功',
          type: 'success',
          dangerouslyUseHTMLString: true
        })
        const d = response.data
        this.$emit('upLoadCallback', response)
        if (d && typeof d !== 'string') {
          this.fileList.push(this.inputFormat([{
            [this.field.name]: d.originalFilename,
            [this.field.url]: d.fileAddr,
            [this.field.size]: d.fileSize
          }])[0])
          this.$emit('input', this.outputFormat(this.fileList))
        }
      } else if (response.resultCode === 1001) {
        this.handleRemove(file, fileList)
        this.$message.error(response.resultMsg + ' 请重新登录')
        store.dispatch('reset/resetToken').then(() => {
          router.push(`/login?redirect=${router.currentRoute.fullPath}`)
          // location.reload()// 为了重新实例化vue-router对象 避免bug
        })
      } else {
        if (response.message) {
          this.$confirm(response.message, {
            confirmButtonText: '确定',
            showCancelButton: false,
            type: 'error',
            dangerouslyUseHTMLString: true
          }).then(() => {
            this.handleRemove(file, fileList)
          }).catch(() => {
          })
        } else {
          this.$message({
            showClose: true,
            message: '导入失败',
            type: 'error'
          })
          this.handleRemove(file, fileList)
        }
      }
    },
    handleError (err, file, fileList) {
      this.$message.error(err)
    },
    clearFiles () {
      this.$refs.uploadAttach.clearFiles()
    }
  }
}
</script>

<style lang="scss">
.upload-attach-item {
  float: left;
  margin: 10px 20px 0 0;

  .pic {
    width: 120px;
    height: 120px;
  }
}

.el-upload--attach-readonly {
  .el-upload {
    display: none;
  }

  .el-upload-list__item-status-label,
  .el-icon-close {
    display: none !important;
  }

  .el-upload-list__item {
    border: none;
  }
}
</style>

<template>
  <div>
    <el-upload
      ref="uploadAttach"
      class="el-upload--attach upload-full"
      :class="{'el-upload--attach-readonly': readonly}"
      v-loading="loading"
      element-loading-text="数据检查上传中"
      element-loading-spinner="el-icon-loading"
      element-loading-background="rgba(0,0,0,0.8)"
      multiple
      :drag="drag"
      :limit="limit"
      :autoUpload="autoUpload"
      :accept="acceptMimes"
      :data="data"
      :action="uploadAction"
      :list-type="listType"
      :file-list="fileList"
      :show-file-list="!($scopedSlots.fileList || $slots.fileList)"
      :before-upload="beforeUpload"
      :before-remove="beforeRemove"
      :http-request="handleHttpRequest"
      :on-change="handleChange"
      :on-progress="handleUploadProgress"
      :on-success="handleSuccess"
      :on-remove="handleRemove"
      :on-exceed="handleExceed"
      :on-error="handleError"
      v-bind="$attrs"
    >
      <i v-if="drag" class="el-icon-upload"></i>
      <div v-if="drag" class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
      <template #tip v-if="placeholder!==''">
        <div
          class="el-upload__tip"
          style="margin: 0 0 1em 0; color: #999"
        >{{ placeholderText }}
        </div>
      </template>
    </el-upload>
    <slot
      name="fileList"
      :fileList="uploadFiles"
      :removeFile="removeFile"
    />
  </div>
</template>

<script>
import { uploadFile } from '@/api/upload'
import jsonArray from '@/utils/jsonArray'
import getFileIconByExt from '@/utils/getFileIconByExt'
import { getExtNames } from '@/components/UploadAttach/fileMimes'

export default {
  name: 'UploadAttach',
  props: {
    placeholder: String,
    readonly: Boolean,
    uploadAction: String,
    drag: Boolean,
    autoUpload: Boolean,
    data: Object,
    listType: {
      type: String,
      default: 'picture',
    },
    accept: {
      type: String,
      default: '.gif,.jpg,.jpeg,.png,.bmp,.txt,.pdf,.doc,.docx,.ppt,.pptx,.zip,.rar,.xls,.xlsx,.htm,.html',
    },
    // 单个文件大小
    singleSize: {
      type: Number,
      default: 200 * 1024 * 1024,
    },
    limit: {
      type: Number,
      default: 50,
    },
    value: {
      type: Array,
      default: () => [],
    },
    field: {
      type: Object,
      default: () => ({
        name: 'attName', // 文件名称
        url: 'attUrl', // 文件路径
        type: 'type', // 文件媒体类型
        ext: 'ext', // 文件扩展名
        size: 'attSize', // 文件大小
        pixel: 'pixel', // 图片像素大小(width)x(height), 如：400x300
      }),
    },
    // 处理请求前的数据
    httpRequestProcessData: {
      type: Function,
      default: data => data,
    },
    // 处理请求返回的数据
    httpRequestDataFilter: {
      type: Function,
      default: res => Promise.resolve(res),
    },
  },
  data () {
    return {
      loading: false,
      fileList: this.inputFormat(this.value),
      uploadFiles: [],
    }
  },
  watch: {
    value (v) {
      this.fileList = this.inputFormat(v)
    },
  },
  computed: {
    placeholderText () {
      const type = this.accept.replace(/\./g, '').replace(/,/g, '、')
      const size = this.singleSize / 1024 / 1024
      return this.placeholder || `只能上传最多${this.limit}个${type}文件，且单个文件不超过${size}M`
    },
    acceptMimes () {
      return getExtNames(this.accept)
    },
  },

  methods: {
    inputFormat (fileList) {
      return fileList.map(file => {
        const ext = (file[this.field.name] || '').match(/\.\w+$/g) || ['.file']
        return {
          name: file[this.field.name], // 文件名称
          originalFileUrl: file[this.field.url], // 原文件路径
          size: file[this.field.size], // 原文件大小
          url: getFileIconByExt(ext[0].slice(1)), // 缩略图
        }
      })
    },

    outputFormat (fileList) {
      return fileList.map(file => {
        return {
          [this.field.name]: file.name,
          [this.field.url]: file.originalFileUrl,
          [this.field.size]: file.size,
        }
      })
    },

    getTotal (fileList) {
      const readyList = []
      const uploadingList = []
      const successList = []
      const failList = []
      fileList.forEach(file => {
        if (file.status === 'ready') {
          readyList.push(file)
        } else if (file.status === 'uploading') {
          uploadingList.push(file)
        } else if (file.status === 'success') {
          successList.push(file)
        } else if (file.status === 'fail') {
          failList.push(file)
        }
      })
      const total = fileList.length
      let percentage = successList.length / total * 100

      percentage = uploadingList.reduce((prevVal, currVal) => {
        return (currVal.percentage / 100) * (1 / total * 100) + prevVal
      }, percentage)

      return {
        percentage: parseInt(percentage, 10),
        total,
        ready: readyList.length,
        uploading: uploadingList.length,
        success: successList.length,
        fail: failList.length,
      }
    },

    handleChange (file, fileList) {
      this.uploadFiles = fileList
      this.$emit('change', file, fileList, this.getTotal(fileList))
    },

    handleUploadProgress (event, file, fileList) {
      this.uploadFiles = fileList
      this.$emit('progress', event, file, fileList, this.getTotal(fileList))
    },

    beforeUpload (file) {
      const ext = (file.name || '').match(/\.\w+$/g) || ['.file']
      const accept = this.accept.toLocaleLowerCase().trim()

      if (accept && !accept.split(/\s*,\s*/).includes(ext[0].toLocaleLowerCase())) {
        this.$message({
          showClose: true,
          message: `请上传${accept}格式文件`,
          type: 'warning',
        })
        file.unlimit = true
        return false
      }

      if (file.size > this.singleSize) {
        this.$message({
          showClose: true,
          message: `文件大小不能超过${this.singleSize / 1024 / 1024}M!`,
          type: 'warning',
        })
        file.unlimit = true
        return false
      }

      return true
    },

    beforeRemove (file, fileList) {
      return file.raw && file.raw.unlimit ? Promise.resolve(true) : this.$confirm(`确定移除 ${file.name}？`)
    },

    handleRemove (file, fileList) {
      jsonArray.remove(this.fileList, { originalFileUrl: file.originalFileUrl })
      this.$emit('input', this.outputFormat(this.fileList))
    },

    handleExceed (files, fileList) {
      this.$message.warning(`当前限制选择 ${this.limit} 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`)
    },

    handleSuccess (response, file, fileList) {
      this.$emit('success', response, file, fileList)

      if (fileList.length && fileList.every(item => item.status === 'success')) {
        this.$emit('done', fileList)
      }
    },

    handleError (err, file, fileList) {
      this.loading = fileList.some(item => item.status === 'uploading')
      this.$message.error(`【${file.name}】上传失败：${err}`)
    },

    handleHttpRequest (option) {
      const data = this.httpRequestProcessData(option.data, option)
      return uploadFile(option.action, option.file, data, option.onProgress, option.filename)
        .then(res => this.httpRequestDataFilter(res, option))
        .then(res => {
          if (res.data) {
            return res
          } else {
            return Promise.reject(res)
          }
        })
    },

    clearFiles () {
      this.$refs.uploadAttach.clearFiles()
    },

    removeFile (file) {
      this.beforeRemove(file).then(() => {
        file = jsonArray.search(this.uploadFiles, { uid: file.uid }, true)
        jsonArray.remove(this.uploadFiles, { uid: file.uid })
        this.handleChange(file, this.uploadFiles)
      })
    },

    submit () {
      this.loading = true
      this.$refs.uploadAttach.submit()
    },
  },
}
</script>

<style lang="scss">
.el-upload--attach-readonly::v-deep {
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

<template>
  <el-upload
    ref="uploadAttach"
    class="el-upload--attach"
    :class="{'el-upload--attach-readonly': readonly, 'upload-full': block}"
    v-loading="loading"
    element-loading-text="数据检查上传中"
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(0,0,0,0.8)"
    :accept="acceptMimes"
    :multiple="multiple"
    :limit="limit"
    :list-type="listType"
    :action="uploadAction"
    :file-list="fileList"
    :before-upload="handleBeforeUpload"
    :before-remove="beforeRemove"
    :http-request="handleHttpRequest"
    :on-change="handleChange"
    :on-progress="handleUploadProgress"
    :on-success="handleSuccess"
    :on-preview="handlePreview"
    :on-remove="handleRemove"
    :on-exceed="handleExceed"
    :on-error="handleError"
    :headers="tokenHeader"
    v-bind="$attrs">
    <el-button
      v-if="showUpLoadBtn"
      icon="el-icon-plus"
      type="primary"
      plain
      title="点击上传文件"
    />
    <i v-if="isDrag" class="el-icon-upload"></i>
    <div v-if="isDrag" class="el-upload__text">将文件拖到此处，或<em>点击上传</em></div>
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
import { uploadFile } from '@/api/upload'
import jsonArray from '@/utils/jsonArray'
import getFileIconByExt from '@/utils/getFileIconByExt'
import { downloadFile } from '@/utils/download'
import { getToken } from '@/utils/auth'
import { getExtNames } from '@/components/UploadAttach/fileMimes'

const filesApi = process.env.FILES_API

export default {
  name: 'UploadAttach',
  props: {
    placeholder: String,
    readonly: Boolean,
    uploadAction: String,
    limit: Number,
    block: {
      type: Boolean,
      default: true,
    },
    multiple: {
      type: Boolean,
      default: true,
    },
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
    beforeUpload: {
      type: Function,
      default: () => true,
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
      tokenHeader: {
        userToken: getToken(),
        sysType: 'ECIS',
        // 'content-Type': false,
        // enctype: 'multipart/form-data'
      },
      uploadFiles: [],
      fileList: this.inputFormat(this.value),
    }
  },
  watch: {
    value (v) {
      this.fileList = this.inputFormat(v)
    },
  },
  computed: {
    isDrag: function () {
      return this.$attrs.drag === ''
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
      return this.placeholder || (type === '' ? `上传文件不能超过${size}M` : `只能上传${type}文件，且不超过${size}M`)
    },
    acceptMimes () {
      return getExtNames(this.accept)
    },
  },
  methods: {
    handleChange (file, fileList) {
      this.uploadFiles = fileList
      this.$emit('change', file, fileList)
    },

    handleUploadProgress (event, file, fileList) {
      this.loading = true
      this.uploadFiles = fileList
      this.$emit('progress', event, file, fileList)
    },

    inputFormat (v) {
      return v.map(el => {
        const ext = (el[this.field.name] || '').match(/\.\w+$/g) || ['.file']
        return {
          name: el[this.field.name], // 文件名称
          originalFileUrl: el[this.field.url], // 原文件路径
          size: el[this.field.size], // 原文件大小
          url: getFileIconByExt(ext[0].slice(1)), // 缩略图
        }
      })
    },

    outputFormat (v) {
      return v.map(el => {
        return {
          [this.field.name]: el.name,
          [this.field.url]: el.originalFileUrl,
          [this.field.size]: el.size,
        }
      })
    },

    handleBeforeUpload (file) {
      if (this.beforeUpload(file) === false) {
        return false
      }
      console.log(file.size, this.singleSize)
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
      } else if (file.size > this.singleSize) {
        this.$message({
          showClose: true,
          message: `文件大小不能超过${this.singleSize / 1024 / 1024}M!`,
          type: 'warning',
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
      this.loading = fileList.some(item => item.status === 'uploading')
      if (this.limit) {
        this.$message.warning(`当前限制选择 ${this.limit} 个文件，本次选择了 ${files.length} 个文件，共选择了 ${files.length + fileList.length} 个文件`)
      }
    },

    handleSuccess (response, file, fileList) {
      console.log('handleSuccess', response, file, fileList)
      this.loading = false
      if (response.code === 1) {
        this.$message({
          // message: '导入成功',
          message: response.message ? response.message : '导入成功',
          type: 'success',
          dangerouslyUseHTMLString: true,
        })
        const d = response.data
        if (d && typeof d !== 'string') {
          this.fileList.push(this.inputFormat([{
            [this.field.name]: d.originalFilename,
            [this.field.url]: d.fileAddr,
            [this.field.size]: d.fileSize,
          }])[0])
          this.$emit('input', this.outputFormat(this.fileList))
        }
        this.$emit('upLoadCallback', response, file, fileList)
      } else {
        this.handleRemove(file, fileList)
      }
    },

    handleError (_, file, fileList) {
      this.loading = fileList.some(item => item.status === 'uploading')
      // this.$message.error(`【${file.name}】上传失败：${err}`)
    },

    handleHttpRequest (option) {
      const data = this.httpRequestProcessData(option.data, option)
      return uploadFile(option.action, option.file, data, option.onProgress, option.filename)
        .then(res => this.httpRequestDataFilter(res, option))
    },

    clearFiles () {
      this.$refs.uploadAttach.clearFiles()
    },

    removeFile (file) {
      file = jsonArray.search(this.uploadFiles, { uid: file.uid }, true)
      jsonArray.remove(this.uploadFiles, { uid: file.uid })
      this.$emit('change', file, this.uploadFiles)
    },

    submit () {
      this.$refs.uploadAttach.submit()
    },
  },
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

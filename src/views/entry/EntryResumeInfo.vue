<template>
  <div class="entry-box">
    <slot></slot>
    <Entry ref="vcEntry"
           v-if="analogRefresh"
           @saveHead="handleSave"
           @upload='handleUpload'
           @Copy="handleCopy"
           @Delete="handleDelete"
           @ImportTemplateSuccess="handleImportTemplateSuccess"
           @ImportUploadSuccess="handleImportUploadSuccess"
           @ImportAIUploadSuccess="handleImportAIUploadSuccess"></Entry>
  </div>
</template>
<script>
import Entry from './EntryResumeEdit'

export default {
  name: 'EntryInfo',
  customOption: {
    channel: ''
  },
  components: {
    Entry
  },
  data () {
    return {
      analogRefresh: true
    }
  },
  watch: {
    '$route': function (newV, oldV) {
      if (newV.query.seqNo && newV.query.ieFlag) {
        this.refreshPage(newV.query.seqNo)
      }
    }
  },
  methods: {
    // 刷新
    refreshPage (seqNo) {
      this.$router.replace({
        path: this.$route.path,
        query: {
          ...this.$route.query,
          seqNo
        },
      })
      // window.location.reload()
      this.analogRefresh = false
      this.$nextTick(() => {
        this.analogRefresh = true
      })
    },
    handleSend () {
      window.top.postMessage('messages from EntryForBls', '*')
    },
    // 暂存
    handleSave (v) {
      window.top.postMessage({ action: 'saveHead', data: v }, '*')
      if (!this.$route.query.seqNo) {
        this.refreshPage(v.seqNo)
      }
    },
    // 上传单一窗口
    handleUpload (seqNo) {
      window.top.postMessage({ action: 'upload', data: seqNo }, '*')
      this.refreshPage(seqNo)
    },
    // 转抄
    handleCopy (seqNo) {
      window.top.postMessage({ action: 'copy', data: seqNo }, '*')
      this.refreshPage(seqNo)
    },
    // 删除
    handleDelete (seqNo) {
      window.top.postMessage({ action: 'delete', data: seqNo }, '*')
      this.refreshPage('')
    },
    // 模板引入
    handleImportTemplateSuccess (seqNo) {
      window.top.postMessage({ action: 'importTemplateSuccess', data: seqNo }, '*')
      this.refreshPage(seqNo)
    },
    // Excel导入
    handleImportUploadSuccess (seqNo) {
      window.top.postMessage({ action: 'importUploadSuccess', data: seqNo }, '*')
      this.refreshPage(seqNo)
    },
    // Ai识别
    handleImportAIUploadSuccess (seqNo) {
      window.top.postMessage({ action: 'importAIUploadSuccess', data: seqNo }, '*')
      this.refreshPage(seqNo)
    },

    handleCopyBefore (v, next) {
      console.log(v)
      // next()
    }
  }
}
</script>
<style scoped>
.entry-box {
  margin: 20px auto;
  max-width: 1200px;
  border: 1px solid #e6e6e6;
  background: #fff;
}
</style>

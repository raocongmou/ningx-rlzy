<template>
  <el-dialog :visible.sync="dialogVisible" v-bind="$attrs" v-on="$listeners" @colsed="handleClosed">
    <div v-loading="loading">
      <el-row class="text-center">
        <el-button type="primary" @click="handleSend(1)" :disabled="tradeMode !== '0110'">一般贸易（自己报关）</el-button>
        <el-button type="primary" @click="handleSend(2)" :disabled="tradeMode === '0110'">加工贸易（自己报关）</el-button>
      </el-row>
      <el-row class="mt-3 text-center">
        <el-button type="success" @click="handleSend(4)" :disabled="tradeMode !== '0110'">一般贸易（发外报关）</el-button>
        <el-button type="success" @click="handleSend(3)" :disabled="tradeMode === '0110'">加工贸易（发外报关）</el-button>
      </el-row>
    </div>
  </el-dialog>
</template>
<script>
import { declare } from '@/api/entry/ieServices'

export default {
  name: 'SendDialog',
  props: {
    visible: Boolean,
  },
  data () {
    return {
      loading: false,
      tradeMode: '',
      oid: '',
    }
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      },
    },
  },
  methods: {
    open ({ tradeMode, oid }) {
      this.oid = oid
      this.tradeMode = tradeMode
      this.dialogVisible = true
    },
    handleSend (sceneType) {
      this.loading = true
      declare({
        oid: this.oid,
        sceneType,
      }).then(res => {
        this.dialogVisible = false
        this.$message.success('报关情景设定成功！')
        this.$emit('done', res)
      }).catch(e => {
        if (e.data) {
          this.$message.closeAll()
          const msgOpt = { showClose: true, duration: 5 * 1000, type: 'error' }
          msgOpt.message = Array.isArray(e.data) ? this.$message.warning(e.data.join('\n')) : e.data
          this.$message(msgOpt)
        }
      }).finally(() => {
        this.loading = false
      })
    },
    handleClosed () {
      this.oid = ''
    },
  },
}
</script>

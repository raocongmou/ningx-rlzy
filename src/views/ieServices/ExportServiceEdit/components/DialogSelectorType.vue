<template>
  <el-dialog width="560px"
             title="业务事项"
             :visible.sync="dialogVisible"
             :before-close="handleBeforeClose"
             @opened="handleOpened">

    <el-form>
      <el-checkbox-group v-model="formD.bussniessMatter">
        <el-checkbox label="SW">税单无纸化</el-checkbox>
        <el-checkbox label="ZB">自主报税</el-checkbox>
        <el-checkbox v-if="params.ieFlag==='E'" label="SZ">水运中转</el-checkbox>
        <el-checkbox label="Z" :disabled="true">自报自缴</el-checkbox>
        <el-checkbox label="YS" :disabled="true">担保验放</el-checkbox>
      </el-checkbox-group>
    </el-form>

    <div slot="footer" class="text-center">
      <el-button type="primary"
                 size="mini"
                 icon="el-icon-check"
                 @click="handleSave">确定
      </el-button>
    </div>
  </el-dialog>
</template>
<script>

export default {
  name: 'DialogSelectorType',
  props: {
    value: String,
    visible: Boolean,
    params: {
      type: Object,
      default: () => ({ ieFlag: 'E' }),
    },
  },
  data () {
    return {
      formD: {
        'bussniessMatter': '',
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
      },
    },
  },
  methods: {
    handleBeforeClose (done) {
      done()
    },
    done () {
      this.dialogVisible = false
    },
    // 保存
    handleSave () {
    },
    handleOpened () {
    },
  },
  mounted () {
  },
}
</script>

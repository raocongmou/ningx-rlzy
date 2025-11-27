<template>
  <el-dialog
    class="el-dialog--table"
    title="商品规范申报-商品申报要素2"
    :width="width"
    :visible.sync="dialogVisible"
    :before-close="handleBeforeClose"
    @opened="handleOpened"
  >
    <slot name="prepend"></slot>

    <g-model
      ref="gModel"
      :style="formBoxStyle"
      :value="value"
      :params="params"
      :col-span="colSpan"
      @done="handleSave"
    ></g-model>

    <div slot="footer" class="text-center">
      <el-button
        type="primary"
        size="mini"
        icon="el-icon-check"
        @click="handleSave"
      >确定
      </el-button>
    </div>
  </el-dialog>
</template>
<script>
import GModel from './GModel'

export default {
  name: 'DialogSelectorGModel',
  components: {
    GModel
  },
  props: {
    visible: Boolean,
    value: String,
    params: {
      type: Object,
      default: () => ({ codeTS: '', gName: '' })
    },
    colSpan: { type: Number, default: 12 },
    width: { type: String, default: '720px' },
    formBoxStyle: [Object, String]
  },
  data () {
    return {}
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
    done () {
      this.dialogVisible = false
    },
    // 保存
    handleSave () {
      this.$emit('save', this.$refs.gModel.getValue(), this.done)
    },
    handleOpened () {
    }
  }
}
</script>

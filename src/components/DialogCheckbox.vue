<template>
  <el-dialog
    :title="title || '自定义列表'"
    :visible.sync="dialogVisible"
    :before-close="handleBeforeClose"
    :append-to-body="true"
  >
    <el-checkbox-group class="custom-checked-box" v-model="value">
      <el-checkbox v-for="(item, index) in listD" :label="item[valueKey]" :key="index">
        {{item[labelKey]}}
      </el-checkbox>
    </el-checkbox-group>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false" size="small">取 消</el-button>
      <el-button type="primary" @click="handleSave" size="small">保存</el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: 'DialogCheckbox',
  props: {
    title: String,
    visible: Boolean,
    checkedList: {
      type: Array,
      default: () => []
    },
    list: {
      type: Array,
      default: () => []
    },
    labelKey: {
      type: String,
      default: 'label'
    },
    valueKey: {
      type: String,
      default: 'name'
    },
  },
  data () {
    return {
      value: this.checkedList || [],
      oriData: '',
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
    },
    listD () {
      return this.list.filter(el => el[this.valueKey] !== undefined)
    }
  },
  watch: {
    checkedList (newV, oldV) {
      this.value = newV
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
      if (this.value.length >= 1) {
        this.$emit('save', this.value, this.done)
      } else {
        this.value = this.checkedList
        this.$message.warning('请选择至少选择一项')
      }
    }
  },
  mounted () {
  }
}
</script>
<style>
.custom-checked-box .el-checkbox {
  margin-left: 30px;
  margin-bottom: 10px;
  width: 150px;
}
</style>

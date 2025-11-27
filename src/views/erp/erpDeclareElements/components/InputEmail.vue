<template>
  <el-select
      :value="values"
      v-bind="$attrs"
      multiple
      filterable
      default-first-option
      allow-create
      @change="handleChange"
  >
    <el-option
        v-for="(option, index) in options"
        :key="index"
        :label="option"
        :value="option"
    ></el-option>
  </el-select>
</template>
<script>
import { verificat } from '@/utils/validate'

export default {
  props: {
    value: {
      type: String,
      default: '',
    },
    options: {
      type: Array,
      default: () => [],
    },
    separator: {
      type: String,
      default: ';',
    },
  },
  data () {
    return {
      values: [],
    }
  },
  watch: {
    value (newVal) {
      this.values = newVal === '' ? [] : newVal.split(this.separator)
    },
  },
  methods: {
    handleChange (val) {
      const lastVal = val[val.length - 1] || ''
      if (!verificat.emailVer(lastVal) && val.length > this.values.length) {
        this.$message.error('请输入正确的Email地址！')
      } else if (lastVal) {
        this.values = val
      } else {
        this.values = []
      }
      this.$emit('input', this.values.join(this.separator) || '')
    },
  },
}
</script>

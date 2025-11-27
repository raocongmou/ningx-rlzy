<template>
  <el-select
    ref="vcEl"
    filterable
    automatic-dropdown
    default-first-option
    v-model="val"
    v-bind="$attrs"
    v-on="$listeners"
    @visible-change="handleVisibleChange"
    @blur="handleBlur">
    <el-option v-if="allValue !== undefined" label="全部" :value="allValue"></el-option>
    <el-option
      v-for="item in list"
      :key="item[valueKey]"
      :value="item[valueKey]"
      :label="item[labelKey]">
    </el-option>
  </el-select>
</template>

<script>
export default {
  name: 'XSelect',
  inject: {
    elForm: {
      default: '',
    },
    elFormItem: {
      default: '',
    },
  },
  props: {
    value: String,
    disabled: {
      type: Boolean,
      default: false,
    },
    list: {
      type: Array,
      default: () => [],
    },
    valueKey: {
      type: String,
      default: 'id',
    },
    labelKey: {
      type: String,
      default: 'text',
    },
    allValue: String,
  },
  computed: {
    val: {
      get () {
        return this.value
      },
      set (v) {
        this.$emit('input', v)
      },
    },
  },
  methods: {
    focus () {
      if ((this.val === '' || this.val === null) && this.list.length > 0) {
        this.val = this.list[0][this.valueKey]
      }
      this.$refs.vcEl.focus()
    },
    handleVisibleChange (bool) {
    },
    handleBlur () {
      this.$emit('blur')
    },
  },
}
</script>

<template>
  <el-date-picker
    class="x-date-range-picker"
    v-model="rangeDate"
    v-bind="$attrs"
    v-on="$listeners"
    value-format="yyyy-MM-dd"
    type="daterange"
    range-separator="至"
    start-placeholder="开始日期"
    end-placeholder="结束日期"
    @focus="handleFocus">
  </el-date-picker>
</template>
<script>
import { dateFormat } from '@/utils'

export default {
  name: 'XDateRangePicker',
  props: {
    start: String,
    end: String,
  },
  computed: {
    rangeDate: {
      get () {
        return [this.start, this.end]
      },
      set (v) {
        this.$emit('update:start', v ? v[0] : '')
        this.$emit('update:end', v ? v[1] : '')
      }
    }
  },
  methods: {
    handleFocus () {
      if (!(this.start && this.end)) {
        this.rangeDate = [dateFormat(new Date(), 'yyyy-MM-dd'), dateFormat(new Date(), 'yyyy-MM-dd')]
      }
    }
  }
}
</script>
<style>
.x-date-range-picker {
  width: 100% !important;
}

.x-date-range-picker .el-range-separator {
  width: 2em;
}
</style>

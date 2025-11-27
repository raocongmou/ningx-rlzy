<template>
  <table-card
    v-bind="$attrs"
    ref="tableCard"
    class="noBox"
    border
    stripe
    tight
    no-auto-load
    size="small"
    btnGroup="''"
    height="auto"
    labelWidth="80px"
    header-cell-class-name="text-center"
    :defaultCkFirstItem="false"
    :columns="oriData.columns"
    :extraParam="params"
    :getList="fetchData">
  </table-card>
</template>

<script>
import * as api from '@/api/sas/docPackage'
import oriData from '@/views/sas/components/data'

export default {
  props: {
    params: {
      type: Object,
      default: () => ({
        seqNo: ''
      })
    }
  },
  data () {
    return {
      oriData
    }
  },
  methods: {
    fetchData: api.getPackageList
  },
  mounted () {
    this.$watch('params', (newV, oldV) => {
      if (newV.seqNo && newV.seqNo !== oldV.seqNo) {
        this.$refs.tableCard.query()
      } else if (!newV.seqNo) {
        this.$refs.tableCard.resetData()
      }
    }, { deep: true, immediate: true })
  }
}
</script>

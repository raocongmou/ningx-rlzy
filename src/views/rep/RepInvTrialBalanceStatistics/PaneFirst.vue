<template>
  <div>
    <h6 style="margin: 0">核注清单表头信息</h6>
    <table-card
      ref="tableCard"
      class="x-table-card--inside"
      border
      no-auto-load
      height="260"
      size="small"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.tableData.columns"
      :getList="fetchData"
      :extraParam="extraParam"
      @row-click="handleRowClick"
      @load="handleTableCardLoad">
    </table-card>
    <h6 style="margin: 0">核注清单表体信息</h6>

    <table-card
      v-show="currentRow"
      ref="tableCardDetail"
      class="x-table-card--inside"
      border
      no-auto-load
      height="260"
      size="small"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="oriData.tableDataDetail.columns"
      :getList="fetchData2"
      :extraParam="extraParam">
    </table-card>
  </div>
</template>
<script>
import * as api from '@/api/inv/invCusBsc'
import TableCard from '@/components/TableCard'
import oriData from './data'

export default {
  components: {
    TableCard
  },
  props: {
    extraParam: Object
  },
  data () {
    return {
      oriData,
      currentRow: null
    }
  },
  methods: {
    fetchData (v) {
      v.putrecNo = v.emsNo
      return api.getInvCusBscList(v)
    },
    fetchData2 (v) {
      v = { ...v, seqNo: this.currentRow.seqNo }
      return api.getInvCusDtList(v)
    },
    handleTableCardLoad (rows) {
      if (rows.length > 0) {
        this.handleRowClick(rows[0])
      } else {
        this.currentRow = null
      }
    },
    handleRowClick (row, event, column) {
      this.currentRow = row
      this.$refs.tableCardDetail.query()
    },
    query () {
      this.$refs['tableCard'].query()
    }
  }
}
</script>

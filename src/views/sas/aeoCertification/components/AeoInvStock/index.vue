<template>
  <the-page>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      size="small"
      :extraBtns="btnGroup"
      :paginationParam="paginationParam"
      :columns="oriData.tableData.columns"
      :form="oriData.form"
      @currentChange="handleRowClick"
      @extraBtnAction="handleToolBtnClick"
      @load="handleLoad"
      btnGroup="refresh,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      height="260"
      :visualHeight="50"
      :getList="fetchData">
      <span slot="header">汇总表</span>
    </table-card>

    <table-card
      style="margin-top: 20px"
      ref="tableCard2"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      no-auto-load
      size="small"
      :extraBtns="btnGroup2"
      :paginationParam="paginationParam"
      :columns="oriData.tableData2.columns"
      @extraBtnAction="handleToolBtnClick"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      height="260"
      :visualHeight="50"
      :getList="fetchData2">
      <span slot="header">明细表</span>
    </table-card>
  </the-page>
</template>
<script>
import * as api from '@/api/sas/sasAeoStock'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import oriData from './data.js'

export default {
  name: 'AeoInvStock',
  components: {
    ThePage,
    TableCard,
  },
  data () {
    return {
      oriData,
      loading: false,
      paginationParam: {
        'pageSize': 20,
      },
      formD: {},
      formD2: {},
      btnGroup: [
        {
          key: 'Export',
          label: '导出汇总表',
          type: 'primary',
          disabled ({ list }) {
            return !(list && list.length > 0)
          }
        },
      ],
      btnGroup2: [
        {
          key: 'Export2',
          label: '导出明细表',
          type: 'primary',
          disabled ({ list }) {
            return !(list && list.length > 0)
          }
        },
      ],
    }
  },
  methods: {
    fetchData (params) {
      this.formD = params
      return api.selectStockDetail(params)
    },
    fetchData2 (params) {
      this.formD2 = params
      return api.getAeoStockList(params)
    },
    handleLoad (list) {
      if (list.length === 0) {
        this.$refs.tableCard2.resetData()
      }
    },
    handleRowClick (row, event, column) {
      this.$refs.tableCard2.query({
        bondInvtNo: row.bondInvtNo,
        invtNo: row.invtNo,
      })
    },
    handleExport () {
      api.exportStockDetailExcel(this.formD)
    },
    handleExport2 () {
      api.exportList(this.formD2)
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    }
  }
}
</script>

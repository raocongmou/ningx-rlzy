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
      :columns="columns"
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
import * as api from '@/api/sas/sasAeoImgDetail'
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'

export default {
  name: 'AeoImgDetail',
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
  computed: {
    columns () {
      return this.oriData.tableData.columns.filter(col => {
        return !col.showByAeoType || col.showByAeoType.split(',').includes(this.formD.aeoType + '')
      })
    }
  },
  methods: {
    fetchData (params) {
      this.formD = params
      return new Promise(resolve => (
        this.$nextTick(() => {
          this.$refs.tableCard.doLayout()
          api.getGroupList(params).then(res => {
            resolve(res)
          })
        })
      ))
    },
    fetchData2 (params) {
      this.formD2 = params
      return api.getDetailList(params)
    },
    handleLoad (list) {
      if (list.length === 0) {
        this.$refs.tableCard2.resetData()
      }
    },
    handleRowClick (row, event, column) {
      const aeoType = this.formD.aeoType + ''
      const params = {
        putrecNo: row.putrecNo,
        originalGdsMtnoImg: ['2', '4'].includes(aeoType) ? this.formD.originalGdsMtnoImg : row.originalGdsMtnoImg || '',
        putrecSeqnoImg: ['1', '3'].includes(aeoType) ? this.formD.putrecSeqnoImg : row.putrecSeqnoImg || '',
        invtDclTimeStart: this.formD.invtDclTimeStart || '',
        invtDclTimeEnd: this.formD.invtDclTimeEnd || '',
      }
      if (['3', '4'].includes(aeoType)) {
        params.entPoNo = row.entPoNo
      }
      this.$refs.tableCard2.query(params)
    },
    handleExport () {
      api.exportGroupList(this.formD)
    },
    handleExport2 () {
      api.exportDetailList(this.formD2)
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    }
  }
}
</script>

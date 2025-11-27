<template>
  <the-page>
    <table-card
      ref="tableCard"
      v-loading="loading"
      class="x-table-card--normal"
      border
      stripe
      showSelection
      size="small"
      :extraBtns="btnGroup"
      :paginationParam="paginationParam"
      :columns="oriData.tableData.columns"
      :form="oriData.form"
      @currentChange="handleRowClick"
      @currentChangeBefore="handleChangeBefore"
      @extraBtnAction="handleToolBtnClick"
      btnGroup="refresh,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      height="360"
      :getList="fetchData">
      <span slot="header">企业出货数据分拆</span>
    </table-card>
  </the-page>
</template>
<script>
import * as api from '@/api/sas/sasDeclShipmentInfo'
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'

export default {
  name: 'ShipmentDataSplit',
  components: {
    ThePage,
    TableCard,
  },
  data () {
    return {
      oriData,
      loading: false,
      paginationParam: {
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
      },
      formD: {},
      btnGroup: [
        {
          key: 'Delete',
          label: '删除',
          type: 'danger',
          disabled ({ selectedRows }) {
            if (selectedRows && selectedRows.length > 0) {
              return selectedRows.findIndex(el => !!el.officialBusinessSheet) >= 0
            } else {
              return true
            }
          }
        },
        {
          key: 'Split',
          label: '自动产生业务单',
          type: 'primary',
          disabled ({ selectedRows }) {
            if (selectedRows && selectedRows.length > 0) {
              return selectedRows.findIndex(el => !!el.officialBusinessSheet) >= 0
            } else {
              return true
            }
          }
        },
        { key: 'Export', label: '导出', type: 'primary' },
      ],
    }
  },
  methods: {
    fetchData (params) {
      this.formD = params
      return api.selectSasDeclShipmentInfo(params)
    },
    getData () {
      this.dialogImport = false
      this.$refs.tableCard.query()
    },
    getSelectedIds (prop = 'oid') {
      return new Promise(resolve => {
        const idList = (this.$refs.tableCard.getSelectedRows() || []).map(el => el[prop])
        if (idList && idList.length) {
          resolve(idList.join(','))
        } else {
          this.$message.warning('请选择数据！')
        }
      })
    },
    handleRowClick (row, event, column) {
    },
    handleChangeBefore (row, next, oldRow) {
      next()
    },
    handleExport () {
      api.exportExcel(this.formD)
    },
    handleDelete () {
      this.getSelectedIds().then(ids => {
        api.resumeByList(ids).then(res => {
          this.getData()
          this.$message.success('删除成功！')
        })
      })
    },
    handleSplit () {
      this.getSelectedIds('virtualBusinessSheet').then(ids => {
        api.autoCreateExpInfoByList(ids).then(res => {
          this.getData()
          this.$message.success('业务单产生成功！')
        })
      })
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    }
  }
}
</script>

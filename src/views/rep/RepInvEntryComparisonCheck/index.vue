<template>
  <the-page>
    <table-card
      ref="tableCard"
      class="x-table-card--normal"
      border
      stripe
      noAutoLoad
      size="small"
      labelWidth="80px"
      :extraBtns="btnGroup"
      :columns="oriData.tableData.columns"
      :form="oriData.form"
      @extraBtnAction="handleToolBtnClick"
      defaultCkFirstItem
      btnGroup="refresh,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      @row-click="handleRowClick"
      height="240"
      :getList="fetchData">
      <div slot="header">清单报关单比对单据总览
        <small style="color: #F56C6C">（红色字体表示有差异）</small>
      </div>
    </table-card>

    <table-card
      ref="tableCardDetail"
      class="x-table-card--normal"
      border
      stripe
      noAutoLoad
      size="small"
      labelWidth="80px"
      :extraBtns="btnGroup2"
      :columns="oriData.tableData2.columns"
      :spanMethod="oriData.tableData2.spanMethod"
      :extraParam="currentRow"
      @extraBtnAction="handleToolBtnClick"
      defaultCkFirstItem
      btnGroup="refresh"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      height="240"
      :getList="fetchDataOfDetail">
      <div slot="header">差异明细：清单
        <b style="padding: 0 1rem">{{ currentRow.bondInvtNo }}</b>
        报关单<b>{{ currentRow.entryNo}}</b>
      </div>
    </table-card>
  </the-page>
</template>
<script>
import * as api from '@/api/rep/invEntryComparisonCheck'
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'

export default {
  name: 'RepInvEntryComparisonCheck',
  components: {
    ThePage,
    TableCard,
  },
  data () {
    return {
      oriData: oriData(this),
      formD: {},
      currentRow: {},
      btnGroup: [
        { key: 'Export', label: '导出', type: 'primary', icon: 'el-icon-upload2' },
      ],
      btnGroup2: [
        { key: 'Export2', label: '导出', type: 'primary', icon: 'el-icon-upload2' },
      ]
    }
  },
  methods: {
    fetchData (params) {
      this.formD = params
      return api.etInvEntryList(params).then(res => res)
    },
    fetchDataOfDetail (params) {
      return api.getInvEntryDetailList(params).then(res => {
        if (res.data && res.data.length > 0) {
          let rowspan = 1
          res.data.reverse().forEach((el, index, arr) => {
            if (el.gNo === (arr[index + 1] || {}).gNo) {
              ++rowspan
              el['$rowspan'] = 0
              el['$colspan'] = 0
            } else {
              el['$rowspan'] = rowspan
              el['$colspan'] = 1
              rowspan = 1
            }
          })
          res.data.reverse()
        }
        return res
      })
    },
    getData () {
      this.$refs.tableCard.query().then(res => {
        if (res.data && res.data.length > 0) {
          this.currentRow = res.data[0]
          this.getDataOfDetail(res.data[0])
        } else {
          this.currentRow = {}
        }
      })
    },
    getDataOfDetail (params) {
      this.$refs.tableCardDetail.query(params)
    },
    handleRowClick (row, event, column) {
      this.currentRow = row
      this.$refs.tableCardDetail.query(row)
    },
    handleExport () {
      api.exportInvEntryExcel(this.formD)
    },
    handleExport2 () {
      this.currentRow.bondInvtNo && api.exportInvEntryDetailExcel({ bondInvtNo: this.currentRow.bondInvtNo })
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.getData()
    })
  },
}
</script>
<style lang="scss" scoped>
.formBox {
  border: 1px solid #ebeef5;
  padding: 20px;
  background: #fff;
  margin-bottom: 10px;
  .formBox-title {
    padding-bottom: 10px;
  }
}
</style>

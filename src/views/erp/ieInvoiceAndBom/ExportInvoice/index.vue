<template>
  <the-page>
    <el-row :gutter="20" type="flex" style="align-items: stretch">
      <el-col style="flex: none; width: 400px;">
        <table-card
          ref="tableCard"
          v-loading="loading"
          class="x-table-card--normal"
          border
          stripe
          show-selection
          size="mini"
          :formColSpan="24"
          :paginationParam="paginationParam"
          :columns="oriData.tableData.columns"
          :form="oriData.form"
          @currentChange="handleRowClick"
          @select-all="handleSelectionChange"
          @select="handleSelect"
          @load="handleLoad"
          btnGroup="refresh,search"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          height="400"
          :getList="fetchData">
          <span slot="header">出口发票</span>
        </table-card>
      </el-col>
      <el-col style="flex: auto; width: 600px">
        <table-card
          ref="tableCard2"
          v-loading="loading"
          class="x-table-card--normal"
          border
          stripe
          show-selection
          no-auto-load
          no-pagination
          size="mini"
          :extraBtns="btnGroupOfInfo"
          :columns="oriData.tableData2.columns"
          @extraBtnAction="handleToolBtnClick"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          height="420"
          :getList="fetchData2">
          <template #header>
            <div>
              <span>已选发票：</span>
              <el-select
                style="width: auto"
                v-model="selectedInvoiceNo"
                multiple
                collapse-tags
                @change="getDataOfDetail"
              >
                <el-option
                  v-for="item in selectedInvoiceNoList"
                  :key="item"
                  :label="item"
                  :value="item">
                </el-option>
              </el-select>
              <el-button
                style="margin-left: 10px"
                type="text"
                @click="selectedInvoiceNoList=[];selectedInvoiceNo=[];getData();getDataOfDetail()"
              >清空
              </el-button>
            </div>
          </template>
        </table-card>
      </el-col>
    </el-row>

    <!--<dialog-import-to-bill
      :visible.sync="dialogImportToBillVisible"
      @select="handleSelectBill"></dialog-import-to-bill>-->
  </the-page>
</template>
<script>
import * as api from '@/api/erp/exportInvoiceInfo'
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
// import DialogImportToBill from '../components/DialogImportToBill'

export default {
  name: 'ExportInvoice',
  components: {
    ThePage,
    TableCard,
    // DialogImportToBill
  },
  data () {
    return {
      oriData,
      loading: false,
      dialogImportToBillVisible: false,
      btnGroupOfInfo: [
        {
          key: 'ImportAll',
          label: '全部导入',
          type: 'primary',
          disabled ({ list }) {
            return !(list && list.length > 0)
          }
        },
        {
          key: 'Import',
          label: '导入',
          type: 'primary',
          disabled ({ selectedRows }) {
            return !(selectedRows && selectedRows.length > 0)
          }
        },
      ],
      idList: '',
      paginationParam: {
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'layout': 'prev, slot, next, ->, sizes'
      },
      selectedInvoiceNo: [],
      selectedInvoiceNoList: [],
    }
  },
  methods: {
    fetchData: api.getInvoiceList,
    fetchData2: api.selectInvoiceNos,
    sendGenerateDt (idList) {
      this.$confirm('是否使用默认生成清单表头？').then(() => {
        return api.generateDt({
          idList: idList,
          bondInvtNo: '',
        }).then(res => {
          this.$message.success('导入成功！')
          this.getData()
        })
      }).catch(_ => _)
    },
    getData () {
      this.dialogImport = false
      this.$refs.tableCard.query()
    },
    getDataOfDetail () {
      const invoiceNo = this.selectedInvoiceNo.join(',')
      if (invoiceNo) {
        this.$refs.tableCard2.query({ invoiceNo })
      } else {
        this.$refs.tableCard2.resetData()
      }
    },
    getSelectedIds (prop = 'oid') {
      return new Promise(resolve => {
        const idList = (this.$refs.tableCard2.getSelectedRows() || []).map(el => el[prop])
        if (idList && idList.length) {
          resolve(idList.join(','))
        } else {
          this.$message.warning('请选择数据！')
        }
      })
    },
    handleLoad (list) {
      if (list.length === 1) {
        this.$nextTick(() => {
          this.$refs.tableCard.toggleRowSelection(list[0], true)
          this.handleSelectionChange([list[0]])
        })
      }
    },
    handleRowClick (row, event, column) {
      // this.$refs.tableCard2.query({ invoiceNo: row.invoiceNo })
    },
    handleSelectionChange (rows) {
      const invoiceNo = rows.map(row => row.invoiceNo)
      this.selectedInvoiceNoList = [...new Set(this.selectedInvoiceNoList.concat(invoiceNo))]
      this.selectedInvoiceNo = [...new Set(this.selectedInvoiceNo.concat(invoiceNo))]
      this.getDataOfDetail()
    },
    handleSelect (selection, row) {
      const selected = selection.some(el => el.invoiceNo === row.invoiceNo)
      if (selected) {
        this.handleSelectionChange(selection)
      } else {
        this.selectedInvoiceNoList.splice(this.selectedInvoiceNoList.findIndex(el => el === row.invoiceNo), 1)
        this.selectedInvoiceNo.splice(this.selectedInvoiceNo.findIndex(el => el === row.invoiceNo), 1)
        this.handleSelectionChange(selection)
      }
    },
    /*
    handleImport () {
      this.getSelectedIds().then(idList => {
        this.idList = idList
        this.dialogImportToBillVisible = true
      })
    },
    */
    handleImport () {
      this.getSelectedIds().then(idList => {
        this.sendGenerateDt(idList)
      })
    },
    /*
    handleImportAll () {
      const idList = this.$refs.tableCard2.getAllRows().map(el => el.oid)
      if (idList && idList.length) {
        this.dialogImportToBillVisible = true
        this.idList = idList.join(',')
      }
    },
    */
    handleImportAll () {
      const idList = this.$refs.tableCard2.getAllRows().map(el => el.oid)
      if (idList && idList.length) {
        this.sendGenerateDt(idList.join(','))
      }
    },

    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    /*
    handleSelectBill (row) {
      api.generateDt({
        idList: this.idList,
        bondInvtNo: row.bondInvtNo,
      }).then(res => {
        this.$message.success('导入成功！')
        this.getData()
      }).finally(() => {
        this.dialogImportToBillVisible = false
      })
    }
    */
  }
}
</script>

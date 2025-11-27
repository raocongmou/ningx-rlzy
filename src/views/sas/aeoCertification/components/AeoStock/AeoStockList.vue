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
      row-key="detailOid"
      actionColumnWidth="102"
      :extraBtns="btnGroup"
      :form="oriData.form"
      :paginationParam="paginationParam"
      :columns="oriData.tableData.columns"
      :actionColumns="actionColumns"
      @action="handleAction"
      @row-dblclick="handleRowDblclick"
      @currentChange="handleRowClick"
      @currentChangeBefore="handleChangeBefore"
      @extraBtnAction="handleToolBtnClick"
      btnGroup="refresh,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :selectableFn="selectableFn"
      :getList="fetchData">
      <span slot="header">出入库单据</span>
      <template #toolbarBtn>
        <el-button size="mini" title="删除" style="color: red;" @click="handleDelete" icon="el-icon-delete"></el-button>
      </template>
    </table-card>
    <DialogCreateDoc
      ref="vcDialogCreateDoc"
      :visible.sync="visibleDialogCreateDoc"
      :params="currentRow"
      @save="handleCreateDocSave"
    />
    <upload-dialog
      title="导入"
      accept=".xls,.xlsx"
      name="import"
      :data="{category: pageSetting.category}"
      :visible.sync="visibleDialogImport"
      :uploadAction="importUploadAction"
      @done="handleImportDone"/>
  </the-page>
</template>
<script>
import UploadDialog from '@/components/UploadDialog'
import * as api from '@/api/sas/sasAeoStock'
import DialogCreateDoc from './DialogCreateDoc'
import oriData from './data.js'

export default {
  name: 'AeoStockList',
  components: {
    DialogCreateDoc,
    UploadDialog,
  },
  inject: ['pageSetting'],
  data () {
    return {
      oriData,
      loading: false,
      visibleDialogCreateDoc: false,
      visibleDialogImport: false,
      importUploadAction: api.getImportUrl({ category: 'ems' }),
      paginationParam: {
        'pageSize': 20,
      },
      formD: {},
      btnGroup: [
        { key: 'Add', label: '新增', type: 'primary' },
        { key: 'Import', label: '导入', type: 'primary' },
        { key: 'Export', label: '导出', type: 'primary' },
        {
          key: 'CreateDoc',
          label: '生成出口资料',
          type: 'primary',
          disabled ({ selectedRows }) {
            if (selectedRows && selectedRows.length > 0) {
              return selectedRows.findIndex(el => el.decDocNo) >= 0
            } else {
              return true
            }
          }
        },
      ],
      actionColumns: [
        {
          key: 'Edit',
          label: '修改',
          type: 'text',
          disabled (row) {
            return !!row.decDocNo
          }
        },
        {
          key: 'View',
          label: '查阅',
          type: 'text',
        },
      ],
      currentRow: null,
      selectedRows: [],
    }
  },
  methods: {
    fetchData (params) {
      this.formD = params
      return api.getAeoStockList(params)
    },
    getData () {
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
    handleRowDblclick (row, event, column) {
      if (!row.decDocNo) {
        this.$emit('pushDetail', row)
      }
    },
    handleRowClick (row, event, column) {
    },
    handleChangeBefore (row, next, oldRow) {
      next()
    },
    handleAdd () {
      this.$emit('pushDetail', null)
    },
    handleEdit (row) {
      this.$emit('pushDetail', row)
    },
    handleView (row) {
      this.$emit('pushDetail', row, true)
    },
    handleImport () {
      this.visibleDialogImport = true
    },
    handleExport () {
      api.exportList(this.formD)
    },
    handleDelete () {
      this.getSelectedIds().then(ids => {
        this.$confirm('确认要删除所选记录？', '提示', { type: 'warning' }).then(() => {
          api.deleteByList(ids).then(res => {
            this.getData()
            this.$message.success('删除成功！')
          })
        }).catch(_ => _)
      })
    },
    handleCreateDoc () {
      const rows = this.$refs.tableCard.getSelectedRows() || []
      let hasIStock = rows.findIndex(el => el.stockTypecd === 'I') >= 0
      let hasEStock = rows.findIndex(el => el.stockTypecd === 'E') >= 0
      if (hasIStock && hasEStock) {
        this.$message.warning('选择的数据行中不能同时有“出库”与“入库”类型')
      } else {
        this.currentRow = rows[0] || null
        this.getSelectedIds('detailOid').then(ids => {
          if (ids.replace(/,/g, '') !== '') {
            this.detailOid = ids
            this.visibleDialogCreateDoc = true
          } else {
            this.$message.warning('没有表体数据！')
          }
        })
      }
    },
    selectableFn (row) {
      return !row.decDocNo
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    handleAction (key, row) {
      this['handle' + key](row)
    },
    handleCreateDocSave (data, done) {
      // decDocNo
      api.generateDoc(Object.assign({}, data, {
        detailOid: this.detailOid,
        category: this.pageSetting.category
      })).then(res => {
        this.$message.success('成功生成出口资料！')
        this.$refs.vcDialogCreateDoc.clear()
        this.visibleDialogCreateDoc = false
        this.getData()
      }).finally(() => {
        this.done()
      })
    },
    handleImportDone () {
      this.getData()
    }
  },
  activated () {
    this.getData()
  }
}
</script>

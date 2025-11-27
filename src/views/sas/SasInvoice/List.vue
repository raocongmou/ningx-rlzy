<template>
  <the-page>
    <table-card
      ref="tableCard"
      border
      stripe
      showSelection
      size="small"
      btnGroup="refresh,search"
      labelWidth="110px"
      :columns="tableOption.columns"
      :form="tableOption.form"
      :extraBtns="tableOption.btnGroup"
      :getList="fetchData"
      @extraBtnAction="handleToolBtnClick"
      @currentChange="handleCurrentChange"
    >
    </table-card>

    <!-- 导入 -->
    <upload-dialog
      title="导入"
      accept=".xlsx,.xls"
      :multiple="false"
      :visible.sync="uploadDialogVisible"
      :uploadAction="uploadAction"
      @done="query()"
    />
  </the-page>
</template>

<script>
import listMixin from '@/mixins/listMixin'
import api, { exportExcel, getImportUrl } from '@/api/sas/sasInvHead'
import tableOption from './data'
import UploadDialog from '@/components/UploadDialog'

export default {
  name: 'SasInvoiceList',
  components: {
    UploadDialog,
  },
  mixins: [listMixin({
    api: {
      delete: api.delete,
      deleteById: api.delete,
    },
  })],
  data () {
    return {
      tableOption: tableOption.call(this),
      uploadDialogVisible: false,
      currentRow: null,
      uploadAction: getImportUrl(),
    }
  },
  methods: {
    fetchData: api.query,

    handleCurrentChange (row) {
      this.currentRow = row
    },

    // 提转复核
    handleExport (data, btn) {
      btn.loading = true
      const formD = this.$refs.tableCard.getFormData()
      exportExcel(formD).finally(() => {
        btn.loading = false
      })
    },

    // 查看复核过程
    handleImport () {
      this.uploadDialogVisible = true
    },
  },
}
</script>

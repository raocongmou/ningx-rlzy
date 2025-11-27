<template>
  <the-page>
    <table-card
      ref="tableCard"
      border
      stripe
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
import * as api from '@/api/crrc/zcOriCertHead'
import tableOption from './data'
import UploadDialog from '@/components/UploadDialog'

export default {
  name: 'OriginCertificateList',
  components: {
    UploadDialog,
  },
  mixins: [listMixin()],
  data () {
    return {
      uploadAction: api.getImportUrl(),
      uploadDialogVisible: false,
      tableOption: tableOption.call(this),
      currentRow: null,
    }
  },
  methods: {
    fetchData: api.selectZcOriCertHeadList,

    handleCurrentChange (row) {
      this.currentRow = row
    },

    handleImport () {
      this.uploadDialogVisible = true
    },
  },
}
</script>

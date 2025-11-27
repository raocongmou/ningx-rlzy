<template>
  <the-page style="position: relative;">
    <el-card header="查询条件" style="margin-bottom: 20px;">
      <x-dynamic-form
          v-model="formD"
          ref="dynamicForm"
          class="x-query-form float-right"
          label-width="140px"
          :fields="oriData.form">
        <div>
          <el-button type="primary" @click="getData()" size="mini">查询</el-button>
          <el-button @click="$refs.dynamicForm.resetForm()" size="mini">清除</el-button>
        </div>
      </x-dynamic-form>
    </el-card>
    <table-card
        ref="tableCard"
        class="x-table-card--normal pl-10"
        border
        stripe
        show-selection
        size="small"
        label-width="80px"
        action-column-width="160"
        btn-group="refresh,delete"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :extra-btns="btnGroup"
        :action-columns="actionColumns"
        :columns="oriData.columns"
        :extra-param="params"
        :extraParam="formD"
        :delete-list="deleteData"
        :get-list="fetchData"
        @action="handleAction"
        @extraBtnAction="handleToolBtnClick"
    ></table-card>

    <upload-dialog
        title="导入"
        accept=".xls,.xlsx"
        name="file"
        :visible.sync="visibleDialogImport"
        :uploadAction="importUploadAction"
        @done="handleImportDone"
    />
    <dialog-extract ref="dialogExtract"></dialog-extract>
  </the-page>
</template>
<script>
import UploadDialog from '@/components/UploadDialog'
import api, { getImportUrl, exportExcel, pushToDcl } from '@/api/crrc/copDecDclBsc'
import DialogExtract from '../components/DialogExtract'
import oriData from './data'

export default {
  name: 'PurchaseRequisitionsList',
  components: {
    UploadDialog,
    DialogExtract,
  },
  props: {
    params: {
      type: Object,
      default: () => ({
        ieflag: 'E',
      })
    }
  },
  data () {
    return {
      oriData,
      importUploadAction: getImportUrl(),
      visibleDialogImport: false,
      formD: {},
      btnGroup: [
        // { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
        { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        // { key: 'Edit', label: '修改', type: 'primary', icon: 'el-icon-edit' },
        // { key: 'Extract', label: '提取', type: 'primary' },
        {
          key: 'Send',
          label: '推送报关',
          type: 'primary',
          disabled ({ currentRow, selectedRows }) {
            return selectedRows.length !== 1
          }
        },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
        {
          key: 'Export',
          label: '导出',
          type: 'primary',
          icon: 'el-icon-download',
          loading: false,
          disabled ({ currentRow, selectedRows }) {
            return selectedRows.length !== 1
          }
        },
      ],
      actionColumns: [
        // { key: 'Send', label: '推送报关', type: 'text', icon: 'el-icon-send' },
        {
          key: 'Edit',
          label: '修改',
          type: 'text',
          icon: 'el-icon-edit',
          disabled (row) {
            return row.isSendDec === 'Y'
          }
        },
        { key: 'View', label: '查阅', type: 'text', icon: 'el-icon-view' },
      ],
    }
  },
  methods: {
    fetchData: api.query,
    deleteData: api.delete,
    getData () {
      this.$refs.dynamicForm.submit().then(params => {
        this.formD = params
        this.$refs.tableCard.query(this.formD)
      })
    },
    handleAction (key, row) {
      this['handle' + key](row)
    },
    handleToolBtnClick (key, btn, { selectedRows }) {
      this['handle' + key](selectedRows, btn)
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
    handleExport (rows, btn) {
      btn.loading = true
      exportExcel(rows[0].oid).then(res => {
        this.$message.success('导出成功！')
      }).finally(() => {
        btn.loading = false
      })
    },
    handleSend (rows) {
      const row = (Array.isArray(rows) ? rows[0] : rows) || {}
      pushToDcl(row.oid).then(res => {
        this.$message.success('推送成功!')
      })
    },
    handleExtract () {
      this.$refs.dialogExtract.open()
    },
    handleImportDone () {
      this.getData()
    }
  },
  mounted () {
    // 从首页待办跳转进来，自动按'业务单据号'进行'搜索'
    let tempParam = { 'seqNo': this.$route.query.seqNo }
    this.$nextTick(_ => {
      this.$refs.dynamicForm.setData(tempParam)
      this.getData()
    })
  }
}
</script>

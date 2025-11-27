<template>
  <div>
    <detail-form
      ref="detailForm"
      style="margin-bottom: 20px"
      :readonly="currentFormAction === 'view'"
      :params="detailFormParams"
    ></detail-form>

    <table-card
      ref="tableCard"
      border
      stripe
      tight
      no-auto-load
      size="small"
      btnGroup="refresh"
      labelWidth="96px"
      :columns="tableOption.columns"
      :extraBtns="currentFormAction === 'view' ? tableOption.btnGroup : tableOption.btnGroupEdit"
      :getList="fetchData"
      :extraParam="extraParams"
      @extraBtnAction="handleToolBtnClick"
      @currentChangeBefore="handleCurrentChangeBefore"
      @currentChange="handleCurrentChange"
    >
    </table-card>

    <!-- 导入 -->
    <upload-dialog
      title="导入"
      accept=".xlsx,.xls"
      :multiple="false"
      :visible.sync="uploadDialogVisible"
      :data="{dataNo: extraParams.dataNo}"
      :uploadAction="uploadAction"
      @done="handleUploadDialogDone"
    />
  </div>
</template>

<script>
import {
  selectZcAtaComelistList,
  deleteZcAtaComelistByList,
  getImportUrl
} from '@/api/crrc/zcAtaComelist'
import DetailForm from './DetailForm'
import tableOption from './tableOption'
import UploadDialog from '@/components/UploadDialog'

export default {
  name: 'GoodsInfo',
  components: {
    UploadDialog,
    DetailForm
  },
  props: {
    readonly: Boolean,
    headInfo: {
      type: Object,
      default: () => ({
        dataNo: ''
      })
    }
  },
  data () {
    return {
      currentFormAction: 'view', // 'view,add,edit'
      uploadAction: getImportUrl(),
      uploadDialogVisible: false,
      currentRow: null,
      tableOption: tableOption.call(this)
    }
  },
  computed: {
    extraParams () {
      return {
        dataNo: this.headInfo.dataNo
      }
    },
    detailFormParams () {
      return {
        dataNo: this.extraParams.dataNo,
        oid: this.currentFormAction === 'add' ? '' : (this.currentRow || {}).oid
      }
    }
  },
  methods: {
    fetchData: selectZcAtaComelistList,

    handleToolBtnClick (key, btn, data) {
      this['handle' + key](data, btn)
    },

    handleView (row) {
      this.$router.push({
        path: this.$route.path,
        query: {
          _page: 'Detail',
          id: row.oid,
          action: 'view'
        }
      })
    },

    handleAdd () {
      this.currentFormAction = 'add'
    },

    handleEdit () {
      this.currentFormAction = 'edit'
    },

    handleDelete ({ currentRow }) {
      this.$confirm('确认要删除所选记录？', '提示', { type: 'warning' }).then(() => {
        deleteZcAtaComelistByList(currentRow.oid).then(res => {
          this.$message.success('删除成功！')
          this.$refs.tableCard.refresh()
        })
      }).catch(_ => _)
    },

    handleCopy ({ currentRow }) {
      const data = Object.assign({}, currentRow, {
        dataNo: this.extraParams.dataNo,
        oid: '',
        gno: ''
      })
      this.$confirm('确认要复制这条记录吗？', '提示', { type: 'warning' }).then(() => {
        this.$refs.detailForm.copy(data).then(res => {
          this.$message.success('复制成功！')
          // this.$refs.tableCard.setCurrentRow(res.data)
          this.$refs.tableCard.query()
        })
      }).catch(_ => _)
    },

    handleSave () {
      this.$refs.detailForm.save().then(res => {
        if (this.currentFormAction === 'add') {
          this.$refs.tableCard.query()
        } else {
          this.$refs.tableCard.refresh()
        }
        this.$message.success('保存成功！')
      })
    },

    handleCancelSave () {
      this.currentFormAction = 'view'
    },

    handleImport () {
      this.uploadDialogVisible = true
    },

    handleCurrentChangeBefore (row, done) {
      done()
    },

    handleCurrentChange (row) {
      this.currentRow = row
      this.currentFormAction = 'view'
    },

    handleUploadDialogDone () {
      this.$refs.tableCard.query()
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.$refs.tableCard.query(this.extraParams)
    })
  }
}
</script>

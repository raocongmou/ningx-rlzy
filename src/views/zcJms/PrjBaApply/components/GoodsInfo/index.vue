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

    <!-- 订单选取 -->
    <el-dialog
      :visible.sync="orderChooseVisible"
      destroy-on-close
      append-to-body
      width="960px"
      title="订单选取"
    >
      <order-choose ref="orderChoose" :params="headInfo" @success="handleOrderChooseSuccess"></order-choose>
      <template #footer>
        <el-button @click="orderChooseVisible=false">取消</el-button>
        <el-button type="primary" @click="$refs.orderChoose.save()">确认</el-button>
      </template>
    </el-dialog>

    <!-- 导入 -->
    <upload-dialog
      title="导入"
      accept=".xlsx,.xls"
      :multiple="false"
      :visible.sync="uploadDialogVisible"
      :data="{dataNo: extraParams.dataNo}"
      :uploadAction="uploadAction"
      @done="handleUploadDialogDone"
    >
      <div class='template-link'>
        <el-button type="text" @click="downloadImportTemplate('减免税货物信息导入格式.rar')">减免税货物信息导入格式.rar</el-button>
      </div>
    </upload-dialog>
  </div>
</template>

<script>
import {
  selectZcJmsPrjbalistList,
  deleteZcJmsPrjbalistByList,
  getImportBaListExcelUrl,
  downloadImportTemplate,
} from '@/api/crrc/zcJmsPrjbalist'
import DetailForm from './DetailForm'
import OrderChoose from './OrderChoose'
import tableOption from './tableOption'
import UploadDialog from '@/components/UploadDialog'

export default {
  name: 'GoodsInfo',
  components: {
    UploadDialog,
    DetailForm,
    OrderChoose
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
      uploadAction: getImportBaListExcelUrl(),
      uploadDialogVisible: false,
      orderChooseVisible: false,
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
    fetchData: selectZcJmsPrjbalistList,

    downloadImportTemplate,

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
        deleteZcJmsPrjbalistByList(currentRow.oid).then(res => {
          this.$message.success('删除成功！')
          this.$refs.tableCard.refresh()
        })
      }).catch(_ => _)
    },

    handleCopy ({ currentRow }) {
      this.$confirm('确认要复制这条记录吗？', '提示', { type: 'warning' }).then(() => {
        this.$refs.detailForm.copy({ ...currentRow, ...this.extraParams, oid: '' }).then(res => {
          this.$message.success('复制成功！')
          this.$refs.tableCard.setCurrentRow(res.data)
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
    },

    handleOrderChoose () {
      this.orderChooseVisible = true
    },

    handleOrderChooseSuccess () {
      this.orderChooseVisible = false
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

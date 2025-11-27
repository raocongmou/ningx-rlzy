<template>
  <div>
    <table-card
      ref="tableCard"
      class="x-table-card--inside"
      border
      no-auto-load
      height="360"
      size="small"
      showSelection
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :extraBtns="btnGroup"
      :columns="oriData.tableDataPaneThird.columns"
      :getList="fetchData"
      :deleteList="deleteList"
      :extraParam="extraParam"
      @extraBtnAction="handleToolBtnClick">
    </table-card>
    <dialog-upload :visible.sync="dialogUploadVisible"
                   :uploadAction="uploadAction"
                   @upLoadCallback="handleUpLoad"></dialog-upload>
  </div>
</template>
<script>
import * as api from '@/api/rep/repPreExportDt'
import TableCard from '@/components/TableCard'
import oriData from './data'
import DialogUpload from './DialogUpload'

export default {
  components: {
    DialogUpload,
    TableCard
  },
  props: {
    extraParam: { type: Object, default: () => ({}) }
  },
  data () {
    return {
      oriData,
      btnGroup: [
        { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
      ],
      dialogUploadVisible: false,
    }
  },
  computed: {
    uploadAction () {
      return api.repPreExportDtImport({ param1: this.extraParam.emsNo })
    }
  },
  methods: {
    fetchData: api.repPreExportDtList,
    deleteList: api.deleteByList,
    query () {
      this.$refs['tableCard'].query()
    },
    _validEmsNo (callback) {
      if (this.extraParam.emsNo) {
        callback()
      } else {
        this.$message.warning('请选择账册编号')
      }
    },
    handleDelete () {
      this.$refs['tableCard'].deleteData()
    },
    handleImport () {
      this._validEmsNo(() => {
        const rows = this.$refs['tableCard'].getAllRows() || []
        if (rows.length > 0) {
          this.$confirm('导入会清除现有的“预出口数列表③”数据，是否继续？', '导入', {
            confirmButtonText: '继续',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            this.dialogUploadVisible = true
          }).catch(() => '')
        } else {
          this.dialogUploadVisible = true
        }
      })
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    handleUpLoad () {
      this.query()
    }
  }
}
</script>

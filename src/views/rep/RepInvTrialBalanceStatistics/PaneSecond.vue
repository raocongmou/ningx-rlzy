<template>
  <div>
    <table-card
      ref="tableCard1"
      class="x-table-card--inside"
      border
      no-auto-load
      height="360"
      size="small"
      showSelection
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :extraBtns="btnGroup"
      :columns="oriData.tableDataPaneSecond.columns"
      :getList="fetchData"
      :deleteList="deleteList"
      :extraParam="extraParam"
      @extraBtnAction="handleToolBtnClick">
    </table-card>
    <dialog-upload :visible.sync="dialogUploadVisible"
                   :uploadAction="uploadAction"
                   @upLoadCallback="handleUpLoad"></dialog-upload>
    <dialog-ucns-list
      :visible.sync="dialogUcnsListVisible"
      :extraParam="extraParam"
      @select="handleSelectUcnsList"></dialog-ucns-list>
  </div>
</template>
<script>
import * as api from '@/api/rep/repPreUcnsDt'
import TableCard from '@/components/TableCard'
import oriData from './data'
import DialogUpload from './DialogUpload'
import DialogUcnsList from '@/views/rep/RepInvTrialBalanceStatistics/components/DialogUcnsList'

export default {
  components: {
    TableCard,
    DialogUcnsList,
    DialogUpload
  },
  props: {
    extraParam: { type: Object, default: () => ({}) }
  },
  data () {
    return {
      oriData,
      btnGroup: [
        { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete' },
        { key: 'Select', label: '选取', type: 'primary', icon: 'el-icon-circle-check-outline' },
        { key: 'Import', label: '导入', type: 'primary', icon: 'el-icon-upload2' },
      ],
      dialogUcnsListVisible: false,
      dialogUploadVisible: false,
    }
  },
  computed: {
    uploadAction () {
      return api.repPreUcnsDtImport({ param1: this.extraParam.emsNo })
    }
  },
  methods: {
    fetchData: api.repPreUcnsDtList,
    deleteList: api.deleteByList,
    query () {
      this.$refs['tableCard1'].query()
    },
    _validEmsNo (callback) {
      if (this.extraParam.emsNo) {
        callback()
      } else {
        this.$message.warning('请选择账册编号')
      }
    },
    // 删除
    handleDelete () {
      this.$refs['tableCard1'].deleteData()
    },
    // 选取
    handleSelect () {
      this._validEmsNo(() => {
        this.dialogUcnsListVisible = true
      })
    },
    // 导入
    handleImport () {
      this._validEmsNo(() => {
        const rows = this.$refs['tableCard1'].getAllRows() || []
        if (rows.length > 0) {
          this.$confirm('导入会清除现有单损耗，是否继续？', '导入', {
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
    handleSelectUcnsList (rows) {
      const ids = rows.map(el => {
        return el.oid
      })
      this.dialogUcnsListVisible = false
      api.addUcnsDtByIdList(ids.join(',')).then(res => {
        this.query()
      })
    },
    handleUpLoad () {
      this.query()
    }
  }
}
</script>

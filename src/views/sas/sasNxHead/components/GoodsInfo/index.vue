<template>
  <div>
    <detail-form
      ref="detailForm"
      style="margin-bottom: 20px"
      :readonly="currentFormAction === 'view'"
      :action="currentFormAction"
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
      :data="uploadParams"
      :uploadAction="uploadAction"
      @done="handleUploadDialogDone"
    />

    <dialog-book-verification
      ref="dialogBookVerification"
      @ok="handleAddSave"
    >
    </dialog-book-verification>
  </div>
</template>

<script>
import * as api from '@/api/sas/sasNxList'
import DetailForm from './DetailForm'
import tableOption from './tableOption'
import UploadDialog from '@/components/UploadDialog'
import DialogBookVerification from './DialogBookVerification'

export default {
  name: 'GoodsInfo',
  components: {
    UploadDialog,
    DetailForm,
    DialogBookVerification,
  },
  props: {
    readonly: Boolean,
    headInfo: {
      type: Object,
      default: () => ({
        seqNo: '',
      }),
    },
  },
  data () {
    return {
      currentFormAction: 'view', // 'view,add,edit'
      uploadAction: api.getImportUrl(),
      uploadDialogVisible: false,
      currentRow: null,
      tableOption: tableOption.call(this),
      uploadParams: {
        seqNo: this.headInfo.seqNo,
        importType: '',
        userType: this.$store.getters.menuKey
      }
    }
  },
  computed: {
    extraParams () {
      return {
        seqNo: this.headInfo.seqNo,
      }
    },
    detailFormParams () {
      const params = {
        seqNo: this.extraParams.seqNo,
        oid: this.currentFormAction === 'add' ? '' : (this.currentRow || {}).oid,
      }
      if (this.currentFormAction === 'add') params.userType = this.$store.getters.menuKey
      return params
    },
  },
  methods: {
    fetchData: api.getSasNxList,

    handleToolBtnClick (key, btn, data) {
      this['handle' + key](data, btn)
    },

    handleView (row) {
      this.$router.push({
        path: this.$route.path,
        query: {
          _page: 'Detail',
          id: row.oid,
          action: 'view',
        },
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
        api.deleteSasListByList(currentRow.oid).then(res => {
          this.$message.success('删除成功！')
          this.$refs.tableCard.refresh()
        })
      }).catch(_ => _)
    },

    handleCopy ({ currentRow }) {
      this.$confirm('确认要复制这条记录吗？', '提示', { type: 'warning' }).then(() => {
        console.log('Copy', { ...currentRow, oid: '', gdsSeqNo: '' })
        this.$refs.detailForm.copy({ ...currentRow, oid: '', gdsSeqNo: '' }).then(res => {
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

    handleRefresh () {
      this.$refs.tableCard.query()
    },

    handleCancelSave () {
      this.currentFormAction = 'view'
    },

    handleImport () {
      this.uploadParams.importType = 'exg'
      console.log('uploadParams', this.uploadParams)
      this.uploadDialogVisible = true
    },
    handleImport2 () {
      this.uploadParams.importType = 'img'
      console.log('uploadParams', this.uploadParams)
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

    handleIntroduce () {
      this.$refs.dialogBookVerification.open()
    },

    handleAddSave (rows) {
      console.log('handleAddSave', rows)
      const sasNxBatch = rows.map(item => {
        return {
          seqNo: this.extraParams.seqNo,
          gdsSeqNo: item.gdsSeqno,
          purtuceGdsNo: item.gdsMtno,
          purtuceCode: item.gdecd,
          purtuceNm: item.gdsNm,
          purtuceModel: item.endprdGdsSpcfModelDesc,
          purtuceUnit: item.dclUnitNm,
        }
      })
      const data = {
        sasNxBatch,
        seqNo: this.extraParams.seqNo,
        userType: this.$store.getters.menuKey,
      }
      console.log('data', data)
      api.insertBatch(data).then(res => {
        this.$message.success('引入成功！')
        this.handleRefresh()
      })
    },
  },
  mounted () {
    this.$nextTick(() => {
      this.$refs.tableCard.query(this.extraParams)
    })
  },
}
</script>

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

    <!-- 提转复核 -->
    <dialog-review
      :visible.sync="dialogReviewSettingVisible"
      :params="currentRow"
      reviewrType="19"
      @success="refresh()"
    />

    <!-- 查看复核过程 -->
    <dialog-process
      v-if="currentRow && currentRow.oid"
      :visible.sync="visibleDialogProcess"
      :params="{billOid: currentRow.oid}"
    />
  </the-page>
</template>

<script>
import listMixin from '@/mixins/listMixin'
import * as api from '@/api/crrc/zcAtaApphead'
import DialogProcess from '@/views/sas/reviewMan/ReviewFlow/DialogProcess'
import DialogReview from '@/views/zcJms/components/DialogReview'
import tableOption from './data'

export default {
  name: 'AtaApplyList',
  components: {
    DialogReview,
    DialogProcess,
  },
  mixins: [listMixin({
    api: {
      delete: api.deleteZcAtaAppheadByList,
      deleteById: api.deleteZcAtaAppheadByList,
    },
  })],
  data () {
    return {
      tableOption: tableOption.call(this),
      visibleDialogProcess: false,
      dialogReviewSettingVisible: false,
      currentRow: null,
    }
  },
  methods: {
    fetchData: api.selectZcAtaAppheadList,

    handleCurrentChange (row) {
      this.currentRow = row
    },

    // 提转复核
    handleReview ({ currentRow }) {
      this.dialogReviewSettingVisible = true
    },

    // 查看复核过程
    handleViewProcess ({ currentRow }) {
      const row = currentRow
      if (row) {
        if (row.checkStatus === '1' || row.checkStatus === '2' || row.checkStatus === '3') {
          this.visibleDialogProcess = true
        } else {
          this.$message.warning('未提转复核!')
        }
      }
    },

    // 复制
    handleCopy ({ currentRow }) {
      this.$confirm('确定要复制记录吗？', '复制').then(() => {
        api.copyZcAtaApphead(currentRow.oid, currentRow.dataNo).then(res => {
          this.$message.success('复制成功!')
          this.query()
        })
      }).catch(_ => _)
    },

    // 导出
    handleExport () {
      this.$refs.tableCard.getFormData()
    },

    // 补填单证册号
    handleFillInfo ({ currentRow }) {
      this.toDetail({
        id: currentRow.oid,
        action: 'view',
        fillAction: true,
      })
    },
  },
}
</script>

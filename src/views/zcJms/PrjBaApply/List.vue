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

    <!-- 提转复核 -->
    <dialog-review
      :visible.sync="dialogReviewSettingVisible"
      :params="currentRow"
      reviewrType="13"
      @success="refresh()"
    />

    <!-- 查看复核过程 -->
    <dialog-review-flow
      v-if="currentRow && currentRow.oid"
      :visible.sync="visibleDialogProcess"
      :params="{billOid: currentRow.oid}"
    />
  </the-page>
</template>

<script>
import listMixin from '@/mixins/listMixin'
import * as api from '@/api/crrc/zcJmsPrjbahead'
import DialogReviewFlow from '@/views/sas/reviewMan/ReviewFlow/DialogReviewFlow'
import tableOption from './data'
import DialogReview from '@/views/zcJms/components/DialogReview'

export default {
  name: 'PrjBaApplyList',
  components: {
    DialogReview,
    DialogReviewFlow
  },
  mixins: [listMixin({
    api: {
      delete: api.deleteZcJmsPrjbaheadByList,
      deleteById: api.deleteZcJmsPrjbaheadById
    }
  })],
  data () {
    return {
      tableOption: tableOption.call(this),
      visibleDialogProcess: false,
      dialogReviewSettingVisible: false,
      currentRow: null
    }
  },
  methods: {
    fetchData: api.selectZcJmsPrjbaheadList,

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

    // 同步报关单信息
    handleFillCusInfo ({ currentRow }) {
      if (currentRow.cutId === null || currentRow.cutId === '') {
        this.$message.warning('征免税证明编号不能为空，请先通过”查阅“功能进行填补！')
      } else {
        api.sync(currentRow.oid, currentRow.cutId).then(res => {
          this.$message.success(res.message)
        })
      }
    }
  }
}
</script>

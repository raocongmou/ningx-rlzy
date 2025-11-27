<template>
  <el-dialog
    class="el-dialog--table"
    title="流程选择"
    width="800px"
    :visible.sync="dialogVisible"
    :append-to-body="true"
    @opened="handleOpened"
  >
    <table-card
      ref="vcTableCard"
      border
      stripe
      class="noBox"
      show-radio
      no-auto-load
      :extraParam="extraParam"
      :columns="tableColumns"
      :getList="fetchData"
      @currentChange="handleRowClick"
      @load="handleLoad"
    >
    </table-card>
    <div slot="footer" style="text-align: center">
      <el-button @click="done()">取消</el-button>
      <el-button
        type="primary"
        :loading="btnLoading"
        :disabled="!currentRow"
        @click="handSave"
      >选择
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
import { selectSasReviewSettingStartList as getList } from '@/api/sas/reviewFlow'

export default {
  name: 'DialogReviewSettingStartList',
  props: {
    visible: Boolean,
    reviewrType: String,
    status: {
      type: String,
      default: 'A' // 默认启用状态的流程
    }
  },
  data () {
    return {
      btnLoading: false,
      currentRow: null,
      extraParam: {},
      tableColumns: [
        { 'label': '序号', 'type': 'index', 'width': '48', 'align': 'center' },
        { 'prop': 'reviewrName', 'label': '流程名称', 'align': 'center', 'width': '120' },
        { 'prop': 'reviewrTypeNm', 'label': '复核类型', 'align': 'center', 'width': '100' },
        { 'prop': 'statusNm', 'label': '状态', 'align': 'center', 'width': '60' },
        { 'prop': 'reviewSettingPerson', 'label': '复核流程' },
        { 'prop': 'updateTime', 'label': '修改时间', 'align': 'center', 'width': '140' },
      ],
    }
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      },
    },
  },
  methods: {
    fetchData: getList,
    done (dialogVisible = false) {
      this.dialogVisible = dialogVisible
      this.btnLoading = false
    },
    handleLoad (list) {
      if (list.length === 0) {
        this.currentRow = null
      }
    },
    handleRowClick (row, event, column) {
      this.currentRow = row
    },
    handleOpened () {
      this.extraParam.status = this.status
      this.extraParam.reviewrType = this.reviewrType
      this.$refs.vcTableCard.query()
    },
    handSave () {
      if (this.currentRow) {
        this.btnLoading = true
        this.$emit('save', this.$refs.vcTableCard.getCurrentRow(), this.done)
      }
    },
  },
}
</script>

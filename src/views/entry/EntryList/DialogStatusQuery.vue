<template>
  <el-dialog
    width="960px"
    title="报关状态"
    :visible.sync="dialogVisible"
    :close-on-click-modal="true"
    :append-to-body="true"
    @opened="handleOpened"
  >
    <table-card
      ref="tableCard"
      class="x-table-card--inside"
      border
      stripe
      no-auto-load
      :defaultCkFirstItem="false"
      size="small"
      label-width="100px"
      btn-group="refresh,search"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      btnGroup="refresh"
      :columns="columns"
      :get-list="fetchData"
      :extraParam="extraParam"
    ></table-card>
  </el-dialog>
</template>
<script>
import { entryHeadStatusList } from '@/api/entry'
import { dataDictionaryFormatter } from '@/api/redis'

export default {
  data () {
    return {
      dialogVisible: false,
      btnGroup: [
        { key: 'handleBack', label: '返回', type: 'default' },
      ],
      columns: [
        { minWidth: '60', prop: 'channel', label: '状态', formatter: dataDictionaryFormatter('CHK_STATUS_P') },
        { minWidth: '80', prop: 'noticeDate', label: '处理时间' },
        { minWidth: '300', prop: 'note', label: '处理意见', showOverflowTooltip: true },
      ],
      extraParam: {
        seqNo: ''
      }
    }
  },
  methods: {
    fetchData: entryHeadStatusList,
    open (seqNo) {
      this.extraParam.seqNo = seqNo
      this.dialogVisible = true
    },
    handleOpened () {
      this.$refs.tableCard.query()
    }
  },
}
</script>

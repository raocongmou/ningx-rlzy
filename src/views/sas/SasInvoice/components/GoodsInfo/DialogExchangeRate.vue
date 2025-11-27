<template>
  <el-dialog
    destroy-on-close
    width="840px"
    :visible.sync="dialogVisible"
    @opened="handleOpened"
  >
    <template #title>
      汇率设置（<b><span style="color: blue">每月汇率（百元）：</span><span style="color: red">人民币</span></b>）
    </template>
    <table-card
      ref="tableCard"
      border
      stripe
      tight
      no-auto-load
      size="small"
      height="auto"
      btnGroup="refresh"
      :extraBtns="btnGroup"
      :getList="fetchData"
      :extraParam="extraParams"
      :columns="tableColumns"
      @extraBtnAction="handleToolBtnClick"
    >
    </table-card>
  </el-dialog>
</template>
<script>
import dialogMixin from '@/mixins/dialogMixin'
import { updateSasInvDtCurrRate } from '@/api/sas/sasInvDt'
import { getList } from '@/api/cop/exchangeRate'

export default {
  name: 'DialogExchangeRate',
  mixins: [dialogMixin],
  props: {
    headInfo: {
      type: Object,
      default: () => ({
        seqNo: '',
      }),
    },
  },
  data () {
    const disabledSave = ({ currentRow }) => {
      return !currentRow
    }

    return {
      btnGroup: [
        { key: 'Back', type: 'default', label: '返回' },
        { key: 'Save', type: 'primary', icon: 'el-icon-save', label: '确定', loading: false, disabled: disabledSave },
      ],
    }
  },
  computed: {
    extraParams () {
      return {
        isMonthOne: 'Y',
      }
    },
    tableColumns () {
      return [
        { minWidth: '120', prop: 'createDate', label: '汇率日期' },
        { minWidth: '120', prop: 'usd', label: '美元汇率' },
      ]
    },
  },
  methods: {
    fetchData: getList,

    handleToolBtnClick (key, btn, data) {
      if (this['handle' + key]) {
        this['handle' + key](data, btn)
      }
    },

    handleOpened () {
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    },

    handleBack () {
      this.dialogVisible = false
    },

    handleSave ({ currentRow }, btn) {
      btn.loading = true
      updateSasInvDtCurrRate({
        seqNo: this.headInfo.seqNo,
        exchangeDate: currentRow.createDate,
      }).then(res => {
        this.dialogVisible = false
        this.$message.success('汇率设置成功！')
        this.$emit('success', res)
      }).finally(() => {
        btn.loading = false
      })
    },
  },
}
</script>

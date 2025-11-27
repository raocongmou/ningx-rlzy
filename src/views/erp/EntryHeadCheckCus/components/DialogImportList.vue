<template>
  <el-dialog
    title="引入"
    destroy-on-close
    width="840px"
    :visible.sync="dialogVisible"
    @opened="handleOpened"
  >
    <table-card
      ref="tableCard"
      border
      stripe
      tight
      no-auto-load
      show-selection
      size="small"
      height="auto"
      btnGroup="refresh"
      :extraBtns="btnGroup"
      :getList="fetchData"
      :extraParam="params"
      :columns="tableColumns"
      @extraBtnAction="handleToolBtnClick"
    >
    </table-card>
  </el-dialog>
</template>
<script>
import dialogMixin from '@/mixins/dialogMixin'
import { selectEntryHead, addBatch } from '@/api/erp/entryHeadCheckCus'

export default {
  mixins: [dialogMixin],
  props: {
    entProperty: {
      type: String,
      default: ''
    },
    params: {
      type: Object,
      default: () => ({})
    }
  },
  data () {
    const disabledSave = ({ selectedRows }) => {
      return !(selectedRows && selectedRows.length > 0)
    }

    return {
      btnGroup: [
        { key: 'Back', type: 'default', label: '返回' },
        { key: 'Save', type: 'primary', icon: 'el-icon-save', label: '确定', loading: false, disabled: disabledSave }
      ]
    }
  },
  computed: {
    tableColumns () {
      const filter = function (list) {
        return list.filter(item => {
          return [undefined, true].includes(item.if)
        })
      }
      // 当前用户是否为申报单位
      const isAgent = this.entProperty === '2'

      return filter([
        { if: isAgent, minWidth: '120', prop: 'agentCode', label: '申报单位代码' },
        { if: isAgent, minWidth: '120', prop: 'agentName', label: '申报单位名称' },
        { if: !isAgent, minWidth: '120', prop: 'tradeCode', label: '境内收发货人代码' },
        { if: !isAgent, minWidth: '120', prop: 'tradeName', label: '境内收发货人名称' },
        { minWidth: '120', prop: 'entryId', label: '报关单编号' },
        { minWidth: '120', prop: 'dclTime', label: '申报日期' }
      ])
    }
  },
  methods: {
    fetchData: selectEntryHead,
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
    handleSave ({ selectedRows }, btn) {
      const rows = this.$refs.tableCard.getSelectedRows()
      btn.loading = true
      addBatch(rows).then(res => {
        this.dialogVisible = false
        this.$message.success('引入成功！')
        this.$emit('success', res)
      }).finally(() => {
        btn.loading = false
      })
    }
  }
}
</script>

<template>
  <el-dialog class="el-dialog--table" :visible.sync="dialogVisible" v-bind="$attrs" v-on="$listeners"
             @colsed="handleClosed">
    <div style="padding-bottom: 20px">
      <table-card
        ref="vcTableCard"
        class="x-table-card--normal"
        border
        stripe
        no-auto-load
        no-pagination
        size="mini"
        height="360px"
        :extraParam="formD"
        :columns="columns"
        :getList="fetchData">
      </table-card>
    </div>
  </el-dialog>
</template>
<script>
import { listRec } from '@/api/entry/ieServices'
import TableCard from '@/components/TableCard'

export default {
  name: 'ReceiptDialog',
  components: {
    TableCard,
  },
  props: {
    visible: Boolean,
  },
  data () {
    return {
      loading: false,
      formD: {
        seqNo: '',
        ytgMessageId: '',
      },
      columns: [
        {
          'label': '序号',
          'type': 'index',
          'width': '48',
          'align': 'center',
        },
        {
          'prop': 'dataTypeName',
          'label': '操作类型',
          'minWidth': '96',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'contractId',
          'label': '提运单号',
          'minWidth': '96',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'f2',
          'label': '申报状态',
          'minWidth': '96',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'createTime',
          'label': '操作日期',
          'minWidth': '96',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'f4',
          'label': '操作用户',
          'minWidth': '96',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'memo',
          'label': '状态',
          'minWidth': '96',
          'showOverflowTooltip': true,
        },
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
    fetchData (params) {
      return listRec(params).then(res => {
        res.data = [].concat(...(res.data || []))
        return res
      })
    },
    open ({ seqNo, ytgMessageId }) {
      if (seqNo) {
        this.formD = { seqNo, ytgMessageId: ytgMessageId || '' }
        this.dialogVisible = true
        this.$nextTick(() => {
          this.$refs.vcTableCard.query()
        })
      }
    },
    handleClosed () {
      this.formD = { seqNo: '', ytgMessageId: '' }
    },
  },
}
</script>

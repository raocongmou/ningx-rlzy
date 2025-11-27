<template>
  <el-dialog
    :title="title || '选择要关联的核注清单'"
    :visible.sync="dialogVisible"
    width="600px"
    @open="handleOpen"
  >
    <table-card
      ref="tableCard"
      class="x-table-card--inside"
      border
      stripe
      no-pagination
      size="mini"
      :columns="columns"
      :extraParam="formD"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      height="280"
      :getList="fetchData">
    </table-card>
    <div slot="footer">
      <el-button @click="dialogVisible=false">取消</el-button>
      <el-button type="primary" @click="handleSelect">选取</el-button>
    </div>
  </el-dialog>
</template>

<script>
import TableCard from '@/components/TableCard'
import { getInvBscList } from '@/api/erp/exportInvoiceInfo'

export default {
  name: 'DialogImportToBill',
  components: {
    TableCard,
  },
  props: {
    title: String,
    visible: Boolean,
  },
  data () {
    return {
      formD: {
        ieFlag: 'E'
      },
      columns: [
        {
          type: 'index',
          label: '序号',
          width: '50',
          align: 'center'
        },
        {
          prop: 'bondInvtNo',
          label: '保税清单编号',
          align: 'center',
          minWidth: '130'
        },
        {
          prop: 'invtDclTime',
          label: '清单申报日期',
          align: 'center',
          minWidth: '160'
        },
      ]
    }
  },
  computed: {
    dialogVisible: {
      get () {
        return this.visible
      },
      set (v) {
        this.$emit('update:visible', v)
      }
    }
  },
  methods: {
    fetchData (params) {
      return getInvBscList(params.ieFlag)
    },
    handleSelect () {
      this.$emit('select', this.$refs.tableCard.getCurrentRow() || null)
    },
    handleOpen () {
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    }
  }
}
</script>

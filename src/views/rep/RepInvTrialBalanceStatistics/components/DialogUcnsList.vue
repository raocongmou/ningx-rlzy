<template>
  <el-dialog title="单损耗选择" :visible.sync="dialogVisible" width="600px">
    <table-card
      v-if="dialogVisible"
      ref="tableCard"
      class="x-table-card--inside"
      border
      height="360"
      size="small"
      showSelection
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      :getList="fetchData"
      :extraParam="extraParam">
    </table-card>
    <div slot="footer">
      <el-button @click="dialogVisible=false">取消</el-button>
      <el-button type="primary" @click="handleSelect">选取</el-button>
    </div>
  </el-dialog>
</template>
<script>
import { emsCusUcnsDtList } from '@/api/ems/emsCusUcnsDt'
import TableCard from '@/components/TableCard/index'

export default {
  name: 'DialogUcnsList',
  components: { TableCard },
  props: {
    visible: Boolean,
    extraParam: Object,
  },
  data () {
    return {
      columns: [
        {
          prop: 'endprdSeqno',
          label: '成品序号',
          width: '110px'
        },
        {
          prop: 'endprdGdsMtno',
          label: '成品料号',
          width: '110px'
        },
        {
          prop: 'endprdGdecd',
          label: '成品编码',
          width: '110px'
        },
        {
          prop: 'endprdGdsNm',
          label: '成品名称',
          width: '110px'
        },
        {
          prop: 'mtpckSeqno',
          label: '料件序号',
          width: '110px'
        },
        {
          prop: 'mtpckGdsMtno',
          label: '料件料号',
          width: '110px'
        },
        {
          prop: 'mtpckGdecd',
          label: '料件编码',
          width: '110px'
        },
        {
          prop: 'mtpckGdsNm',
          label: '料件名称',
          width: '110px'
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
    fetchData: emsCusUcnsDtList,
    handleSelect () {
      this.$emit('select', this.$refs.tableCard.getSelectedRows() || [])
    }
  }
}
</script>

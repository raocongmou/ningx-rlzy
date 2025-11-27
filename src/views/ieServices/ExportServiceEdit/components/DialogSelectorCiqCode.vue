<template>
  <el-dialog class="el-dialog--table"
             width="720px"
             title="检验检疫编码列表"
             :visible.sync="dialogVisible"
             :before-close="handleBeforeClose"
             @opened="handleOpened">
    <table-card
      ref="vcTableCard"
      class="x-table-card--min x-table-min"
      border
      stripe
      show-radio
      no-auto-load
      no-pagination
      current-first-row
      :keyboard-change-current-row="dialogVisible"
      size="mini"
      height="240px"
      labelWidth="80px"
      actionColumnWidth="160"
      :extraParam="searchFormD"
      :columns="columns"
      :getList="fetchData"
      @currentChange="handleCurrentChange">
    </table-card>
    <div slot="footer" class="text-center">
      <el-button size="mini"
                 @click="dialogVisible=false"
                 icon="el-icon-close">关闭
      </el-button>
      <el-button ref="vcFieldFirst"
                 type="primary"
                 size="mini"
                 icon="el-icon-check"
                 @click="handleSave">确定
      </el-button>
    </div>
  </el-dialog>
</template>
<script>
import { entryBaseGoodCiqCodeList } from '@/api/entry/ieServices'
import TableCard from '@/components/TableCard'

export default {
  name: 'DialogSelectorCiqCode',
  components: {
    TableCard,
  },
  props: {
    visible: Boolean,
    params: {
      type: Object,
      default: () => ({ codeTS: '' }),
    },
  },
  data () {
    return {
      currentRow: null,
      columns: [
        {
          'label': '序号',
          'type': 'index',
          'width': '48',
          'align': 'center',
        },
        {
          'prop': 'goodsName',
          'label': '名称',
          'minWidth': '120',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'classifyCnnm',
          'label': '类型',
          'minWidth': '120',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'hsCode',
          'label': 'HS代码',
          'minWidth': '120',
          'showOverflowTooltip': true,
        },
        {
          'prop': 'hsCname',
          'label': 'HS名称',
          'minWidth': '120',
          'showOverflowTooltip': true,
        },
      ],
      formD: {
        f001: '',
        f002: '',
      },
      formR: {
        f001: [
          { required: true, message: '必填选项', trigger: 'blur' },
        ],
      },
    }
  },
  computed: {
    searchFormD () {
      return { codeTS: this.params.codeTS }
    },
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
    fetchData: entryBaseGoodCiqCodeList,
    handleBeforeClose (done) {
      done()
    },
    done () {
      this.dialogVisible = false
    },
    // 保存
    handleSave () {
      console.log('handleSave', this.currentRow)
      if (this.currentRow) {
        this.$emit('save', this.currentRow, this.done)
      } else {
        this.$message.warning('请选择一项')
      }
    },
    handleOpened () {
      this.$refs.vcFieldFirst.$el.focus()
      this.$refs.vcTableCard.query()
    },
    handleCurrentChange (row) {
      this.currentRow = row
      console.log('handleCurrentChange====', row)
    },
  },
  mounted () {
  },
}
</script>

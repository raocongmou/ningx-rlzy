<template>
  <el-dialog class="el-dialog--table"
             width="720px"
             :title="title || '选择商品'" :visible.sync="dialogVisible"
             :before-close="handleBeforeClose"
             @opened="handleOpened">
    <el-form
      :model="searchFormD"
      :inline="true"
      size="mini"
      style="padding: 5px 0">
      <el-form-item label="HsCode" prop="f001">
        <el-input v-model="searchFormD.codeTS"></el-input>
      </el-form-item>
      <el-form-item label="商品归属" prop="f001">
        <el-input v-model="searchFormD.gName"></el-input>
      </el-form-item>
      <el-button icon="el-icon-search" size="mini" type="primary" @click="$refs.vcTableCard.query()">查询</el-button>
    </el-form>

    <table-card
      ref="vcTableCard"
      class="x-table-card--min x-table-min"
      border
      stripe
      show-radio
      no-auto-load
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
      <el-button ref="vcFieldFirst" type="primary"
                 size="mini"
                 icon="el-icon-check"
                 @click="handleSave">确定
      </el-button>
    </div>
  </el-dialog>
</template>
<script>
import { entryBaseGoodChooseList } from '@/api/entry/ieServices'
import XEnterindex from '@/directives/x-enterindex'
import TableCard from '@/components/TableCard'

export default {
  name: 'DialogSelectorGName',
  components: {
    TableCard,
  },
  directives: {
    XEnterindex,
  },
  props: {
    title: String,
    visible: Boolean,
    params: {
      type: Object,
      default: () => ({
        codeTS: '',
        gName: '',
      }),
    },
  },
  data () {
    return {
      currentRow: null,
      searchFormD: {
        codeTS: '',
        gName: '',
      },
      columns: [
        {
          'label': '序号',
          'type': 'index',
          'width': '48',
          'align': 'center',
        },
        {
          'prop': 'codeTS',
          'label': 'HsCode',
          'width': '120',
        },
        {
          'prop': 'codeS',
          'label': '附加码',
          'width': '72',
        },
        {
          'prop': 'gName',
          'label': '商品归属',
          'minWidth': '120',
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
    fetchData: entryBaseGoodChooseList,
    handleBeforeClose (done) {
      done()
    },
    done () {
      this.dialogVisible = false
    },
    // 保存
    handleSave () {
      let row = this.$refs.vcTableCard.getCurrentRow()
      if (row) {
        this.$emit('save', row, this.done)
      } else {
        this.$message.warning('请选择一项')
      }
    },
    handleOpened () {
      this.$refs.vcFieldFirst.$el.focus()
      this.searchFormD.codeTS = this.params.codeTS
      this.$refs.vcTableCard.query()
    },
    handleCurrentChange (row) {
      this.currentRow = row
    },
    handleToggleCurrentRow () {
    },
  },
  mounted () {
  },
}
</script>

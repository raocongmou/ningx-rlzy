<template>
  <el-dialog class="el-dialog--table"
             width="760px"
             :visible.sync="dialogVisible"
             :before-close="handleBeforeClose"
             @opened="handleOpened">
    <div slot="title">选择卸货港<span class="text-danger">（卸货港可填目的国的任意港口）</span></div>
    <el-form
      class="x-form-min"
      ref="vcSearchForm"
      :model="searchFormD"
      :inline="true"
      size="mini"
      style="padding: 5px 0"
      @keydown.down.native="handleToggleCurrentRow">
      <el-form-item label="编码" prop="f001">
        <el-input ref="vcFieldFirst"
                  v-model="searchFormD.f001"
                  v-x-enterindex:dialogGoodForm="10"></el-input>
      </el-form-item>
      <el-form-item label="名称" prop="f001">
        <el-input v-model="searchFormD.f001"
                  v-x-enterindex:dialogGoodForm="20"></el-input>
      </el-form-item>
      <el-form-item label="国家名称" prop="f001">
        <el-input v-model="searchFormD.f001"
                  v-x-enterindex:dialogGoodForm="20"></el-input>
      </el-form-item>
      <el-button icon="el-icon-search" size="mini" type="primary">查询</el-button>
    </el-form>

    <table-card
      ref="vcTableCard"
      class="x-table-card--min x-table-min"
      border
      stripe
      show-radio
      no-auto-load
      current-first-row
      size="mini"
      height="240px"
      labelWidth="80px"
      actionColumnWidth="160"
      :columns="columns"
      :extraParam="searchFormD"
      :keyboard-change-current-row="dialogVisible"
      :getList="fetchData"
      @row-click="handleRowClick"
      @currentChange="handleCurrentChange">
    </table-card>
    <div slot="footer" class="text-center">
      <el-button size="mini" @click="dialogVisible=false" icon="el-icon-close">关闭</el-button>
      <el-button type="primary" size="mini" icon="el-icon-check">确定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import XEnterindex from '@/directives/x-enterindex'
import TableCard from '@/components/TableCard'

export default {
  name: 'DialogDischargePort',
  components: {
    TableCard,
  },
  directives: {
    XEnterindex,
  },
  props: {
    value: [String, Number],
    title: String,
    visible: Boolean,
  },
  data () {
    return {
      searchFormD: {
        f001: '',
        f002: '',
      },
      columns: [
        {
          'label': '序号',
          'type': 'index',
          'width': '48',
          'align': 'center',
        },
        {
          'prop': 'f1',
          'label': '编码',
          'minWidth': '120',
        },
        {
          'prop': 'f2',
          'label': '名称',
          'minWidth': '120',
        },
        {
          'prop': 'f3',
          'label': '国家代码',
          'minWidth': '120',
        },
        {
          'prop': 'f4',
          'label': '国家名称',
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
  watch: {
    checkedList (newV, oldV) {
      this.value = newV
    },
  },
  methods: {
    fetchData () {
      return new Promise(resolve => {
        resolve({
          data: [
            { f1: 11, f2: 11, f3: 11, f4: 11 },
            { f1: 11, f2: 11, f3: 11, f4: 11 },
            { f1: 11, f2: 11, f3: 11, f4: 11 },
            { f1: 11, f2: 11, f3: 11, f4: 11 },
            { f1: 11, f2: 11, f3: 11, f4: 11 },
          ],
          total: 10,
        })
      })
    },
    handleBeforeClose (done) {
      done()
    },
    done () {
      this.dialogVisible = false
    },
    // 保存
    handleSave () {
      console.log('handleSave', this.value)
      if (this.value.length >= 1) {
        this.$emit('save', this.value, this.done)
      } else {
        this.value = this.checkedList
        this.$message.warning('请选择至少选择一项')
      }
    },
    handleOpened () {
      this.$refs.vcSearchForm.resetFields()
      this.$refs.vcFieldFirst.focus()
      this.$refs.vcTableCard.query()
    },
    handleCurrentChange (row) {
      console.log('handleCurrentChange====', row)
    },
    handleRowClick (row) {
      console.log('handleRowClick====', row)
    },
    handleToggleCurrentRow () {
    },
  },
  mounted () {
  },
}
</script>

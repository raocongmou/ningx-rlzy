<template>
  <el-dialog
      title="数据提取"
      width="960px"
      :close-on-click-modal="false"
      :visible.sync="dialogVisible"
      :before-close="handleBeforeClose"
      :append-to-body="true"
      @opened="handleOpened"
  >
    <table-card
        ref="tableCard"
        class="x-table-card--inside"
        border
        stripe
        size="small"
        label-width="100px"
        action-column-width="160"
        btn-group="refresh,search,delete"
        row-class-name="text-center"
        header-cell-class-name="text-center"
        :extra-btns="btnGroup"
        :columns="columns"
        :form="form"
        :get-list="fetchData"
        @extraBtnAction="handleToolBtnClick"
    ></table-card>
  </el-dialog>
</template>
<script>

export default {
  data () {
    return {
      dialogVisible: false,
      btnGroup: [
        { key: 'handleBack', label: '返回', type: 'default' },
        { key: 'handleOk', label: '确定', type: 'primary' },
      ],
      form: [
        { type: 'text', name: 'f1', label: '项目号' },
        { type: 'text', name: 'f2', label: '装箱单编号' },
        { type: 'text', name: 'f3', label: '销售订单编号' },
        { type: 'text', name: 'f4', label: '发货日期' },
        { type: 'text', name: 'f5', label: '客户名称' },
      ],
      columns: [
        { minWidth: '100', prop: 'f1', label: '装箱单编号' },
        { minWidth: '100', prop: 'f2', label: '项目号' },
        { minWidth: '100', prop: 'f3', label: '合同号' },
        { minWidth: '100', prop: 'f4', label: '销售订单编号' },
        { minWidth: '120', prop: 'f5', label: '客户名称' },
        { minWidth: '120', prop: 'f6', label: '发货日期' },
        { minWidth: '140', prop: 'f7', label: '目的地' },
        { minWidth: '140', prop: 'f8', label: '出货数量' },
      ],
    }
  },
  methods: {
    fetchData: function () {
    },
    open () {
      this.dialogVisible = true
    },
    handleToolBtnClick (key) {
      this[key]()
    },
    handleBack () {
      this.dialogVisible = false
    },
    handleOk () {
    },
    handleBeforeClose () {
    },
    handleOpened () {
    }
  }
}
</script>

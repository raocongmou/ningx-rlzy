<template>
  <el-dialog title="商品信息" :modal-append-to-body="false" :visible.sync="visible" width="800px">
    <table-card
      ref="tableCard"
      class="noBox"
      border
      stripe
      rowKey="pkSeq"
      size="small"
      noAutoLoad
      :extraParam="chooseQuery"
      :extraBtns="gdecdBtnGroup"
      @current-change="handleChooseRowClick"
      @extraBtnAction="handleToolBtnClick"
      btnGroup="refresh"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="goodsColumns"
      height="360"
      :visualHeight="0"
      :getList="chooseData"
    />
  </el-dialog>
</template>
<script>
import { getChooseData } from '@/api/erp/erpMerger'

export default {
  name: 'DialogGdecd',
  props: {
    codeTS: String,
    gname: String
  },
  data () {
    return {
      visible: false,
      chooseItem: {},
      chooseQuery: {
        codeTS: ''
      },
      gdecdBtnGroup: [
        { key: 'BackGdecd', label: '返回', type: 'default', icon: 'el-icon-back' },
        { key: 'ConfirmGdecd', label: '确认', type: 'primary' },
      ],
      goodsColumns: [
        { prop: 'pkSeq', label: '序号', width: '50px', align: 'center' },
        { prop: 'codeT', label: 'HS编码', width: '80px', align: 'center' },
        { prop: 'codeS', label: '附加编码', width: '80px', align: 'center' },
        { prop: 'gName', label: '商品名称' },
        { prop: 'unitName1', label: '法定单位', width: '80px', align: 'center' },
        { prop: 'unitName2', label: '法定第二单位', width: '100px', align: 'center' }
      ]
    }
  },
  methods: {
    chooseData: getChooseData,
    open (params = {}) {
      this.chooseQuery.codeTS = this.codeTS
      this.visible = true
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    handleChooseRowClick (row) {
      if (row) {
        this.chooseItem = row
      }
    },
    handleConfirmGdecd () {
      this.visible = false
      this.$emit('confirm', this.chooseItem)
    },
    handleBackGdecd () {
      this.visible = false
    }
  }
}
</script>

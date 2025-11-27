<template>
  <div>
    <table-card
      ref="tableCard"
      class="noBox"
      border
      height="360px"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      btnGroup="refresh"
      noAutoLoad
      :columns="columns"
      :extraBtns="btnGroup"
      :getList="fetchData"
      :extraParam="extraParam"
      @currentChange="handleCurrentChange"
      @extraBtnAction="handleToolBtnClick">
      <template v-slot:toolbarExtraContent>
          <span style="margin-left: 30px;">申报日期</span>
          <el-date-picker
            v-model="declareTime"
            value-format="yyyy-MM-dd"
            size="mini"
            type="date"
            style="width: 160px;margin: 0 20px;"
          >
          </el-date-picker>
          <el-button @click="getData()" type="primary" size="mini" icon="el-icon-search">查询</el-button>
      </template>
    </table-card>
    <el-dialog  :key="(new Date()).getTime()" title="报文详情" :modal="false" :visible.sync="ediMsgInfoVisiable" width="600px">
      <message-log-info :messageUid="rowData.messageUid"></message-log-info>
    </el-dialog>
    <el-dialog  :key="(new Date()).getTime()" title="查阅" :modal="false" :visible.sync="ediMsgViewVisiable" width="600px">
      <message-log-view :oid="rowData.oid"></message-log-view>
    </el-dialog>
  </div>
</template>
<script>
import * as api from '@/api/edi/messageLog'
import MessageLogInfo from './MessageLogInfo'
import MessageLogView from './MessageLogView'
import TableCard from '@/components/TableCard'
export default {
  name: 'MessageLog',
  components: {
    TableCard,
    MessageLogInfo,
    MessageLogView
  },
  props: {
    serialNo: {
      type: String,
      default: ''
    },
    declareTime: {
      type: String,
      default: ''
    },
  },
  data () {
    return {
      rowData: {},
      ediMsgInfoVisiable: false,
      ediMsgViewVisiable: false,
      extraParam: {
        serialNo: '',
        declareTime: ''
      },
      btnGroup: [
        { key: 'Info', label: '报文详情', type: 'primary', icon: 'el-icon-info' },
        { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
        { key: 'Back', label: '返回', type: 'primary' },
      ],
      columns: [
        {
          prop: 'xmlStatus',
          label: '处理结果',
          width: '80px'
        },
        {
          prop: 'examinTime',
          label: '审批时间',
          width: '140px'
        },
        {
          prop: 'remarks',
          label: '备注',
          width: '100px',
          showOverflowTooltip: true,
        },
        {
          prop: 'processingTime',
          label: '处理时间',
          width: '140px',
          align: 'center'
        },
        {
          prop: 'status',
          label: '处理状态',
        },
        {
          prop: 'fileName',
          label: '报文名称',
          width: '180px',
          showOverflowTooltip: true,
        },
      ]
    }
  },
  created () {
    this.extraParam.serialNo = this.serialNo
    this.extraParam.declareTime = this.declareTime
  },
  methods: {
    fetchData: api.getEdiMessageLogList,
    getData () {
      this.$refs.tableCard.query()
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    handleInfo () {
      this.rowData = this.$refs.tableCard.getCurrentRow()
      if (this.rowData) {
        if (!this.rowData.messageUid) {
          this.$message.warning('该数据处理状态无报文详情！')
          return
        }
        this.ediMsgInfoVisiable = true
      } else {
        this.$message.warning('请选择一条数据')
      }
    },
    handleView () {
      this.rowData = this.$refs.tableCard.getCurrentRow()
      if (this.rowData) {
        this.ediMsgViewVisiable = true
      } else {
        this.$message.warning('请选择一条数据')
      }
    },
    handleBack () {
      this.$emit('handleBack', false)
    },
    handleCurrentChange (row) {
      this.rowData = row
    }
  },
  mounted () {
    this.$nextTick(function () {
      this.getData()
    })
  }
}
</script>

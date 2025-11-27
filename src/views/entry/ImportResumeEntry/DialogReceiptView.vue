<template>
  <div>
    <el-dialog
      class="el-dialog--table"
      width="960px" title="查看回执"
      :append-to-body="true"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="dialogVisible"
      @open="handleOpen"
    >
      <el-row style="padding-bottom: 10px;">
        <el-button @click="dialogVisible = false" size="small" icon="el-icon-back">返回</el-button>
        <el-button type="primary" @click="showReceiptData" size="small" :disabled="!currentRow">报文详情</el-button>
        <el-button type="primary" @click="showReceiptData" size="small" :disabled="!currentRow">查阅</el-button>
        <div style="float: right">
          <span>申报日期</span>
          <el-date-picker
            v-model="declareTime"
            value-format="yyyy-MM-dd"
            type="date"
            style="width: 160px;margin: 0 20px;"
          >
          </el-date-picker>
          <el-button @click="fetchData(seqNo, declareTime)" type="primary" icon="el-icon-search">查询</el-button>
        </div>
      </el-row>
      <div style="padding-bottom: 20px;">
        <el-table
          v-loading="loading"
          border
          highlight-current-row
          :data="listD"
          @current-change="handleReceiptChange">
          <el-table-column prop="xmlStatus" label="处理结果" width="80"></el-table-column>
          <el-table-column prop="examinTime" label="审批时间" width="180"></el-table-column>
          <el-table-column prop="remarks" label="备注"></el-table-column>
          <el-table-column prop="processingTime" label="处理时间" width="180"></el-table-column>
          <el-table-column prop="status" label="处理状态"></el-table-column>
          <el-table-column prop="fileName" :show-overflow-tooltip="true" width="180" label="报文名称"></el-table-column>
        </el-table>
      </div>
    </el-dialog>

    <el-dialog
      title="回执详细"
      width="800px"
      :append-to-body="true"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="dialogVisibleInfo"
    >
      <el-row style="padding-bottom: 10px;">
        <el-button @click="dialogVisibleInfo = false" size="small" icon="el-icon-back">返回</el-button>
      </el-row>
      <el-form ref="receiptInfoForm" :model="infoD" label-width="80px" disabled>
        <el-row>
          <el-col :span="8">
            <el-form-item label="编号">
              <el-input v-model="infoD.serialNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="监管场所">
              <el-input v-model="infoD.areaCode"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="单据类型">
              <el-input v-model="infoD.docType"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="业务类型">
              <el-input v-model="infoD.bizType"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="报文名称">
              <el-input v-model="infoD.fileName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="处理时间">
              <el-input v-model="infoD.processingTime"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="处理状态">
              <el-input v-model="infoD.status"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="处理结果">
              <el-input v-model="infoD.xmlStatus"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="审批时间">
              <el-input v-model="infoD.examinTime"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注">
              <el-input type="textarea" :autosize="{ minRows: 2}" v-model="infoD.remarks"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="检查信息">
              <el-input type="textarea" :autosize="{ minRows: 2}" v-model="infoD.checkInfoStr"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="处理原因">
              <el-input type="textarea" :autosize="{ minRows: 2}" v-model="infoD.processingLogStr"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>

    <el-dialog
      title="报文详细"
      width="800px"
      :append-to-body="true"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :visible.sync="dialogVisibleMessage"
    >
      <el-row style="padding-bottom: 10px;">
        <el-button @click="dialogVisibleMessage = false" size="small" icon="el-icon-back">返回</el-button>
      </el-row>
      <el-input type="textarea" :autosize="{ minRows: 4}" readonly v-model="messageD"></el-input>
    </el-dialog>
  </div>
</template>

<script>
import {
  getEdiMessageLogList,
  getEdiMessageLogInfo,
  getEdiMessageData,
} from '@/api/entry'
import { objectFill } from '@/utils/commonFn'

export default {
  name: 'DialogReceiptView',
  props: {
    visible: Boolean,
    queryParams: {
      type: Object,
      default: () => ({
        seqNo: '',
        declareTime: '',
      }),
    },
  },
  data () {
    return {
      dialogVisibleInfo: false,
      dialogVisibleMessage: false,
      loading: false,
      currentRow: null,
      declareTime: '',
      seqNo: '',
      listD: [],
      infoD: {
        serialNo: '',
        areaCode: '',
        docType: '',
        bizType: '',
        fileName: '',
        processingTime: '',
        status: '',
        xmlStatus: '',
        examinTime: '',
        remarks: '',
        checkInfoStr: '',
        processingLogStr: '',
      },
      messageD: '',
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
    fetchData (seqNo, declareTime) {
      this.loading = true
      this.currentRow = null
      this.declareTime = declareTime
      this.seqNo = seqNo
      getEdiMessageLogList({
        serialNo: this.seqNo || this.queryParams.seqNo,
        declareTime: this.declareTime || this.queryParams.declareTime
      }).then(res => {
        if (res.data) {
          this.listD = res.data
          this.currentRow = this.listD[0] || null
          this.loading = false
        }
      }).catch(e => {
        this.loading = false
      })
    },
    getCurrentRow (callback) {
      if (this.currentRow) {
        callback(this.currentRow)
      } else {
        this.$message({
          type: 'warning',
          message: '请选择一条数据',
        })
      }
    },
    showReceiptInfo () {
      this.getCurrentRow(({ oid }) => {
        this.dialogVisibleInfo = true
        getEdiMessageLogInfo({ id: oid }).then(res => {
          this.infoD = objectFill(this.infoD, res.data)
        })
      })
    },
    showReceiptData () {
      this.getCurrentRow(({ messageUid }) => {
        this.dialogVisibleMessage = true
        getEdiMessageData({ oid: messageUid }).then(res => {
          if (res.data) {
            this.messageD = res.data.bigDataStr || ''
          }
        })
      })
    },
    handleReceiptChange (row) {
      this.currentRow = row
    },
    handleOpen () {
      // this.fetchData()
    },
    open (seqNo, declareTime) {
      this.dialogVisible = true
      this.fetchData(seqNo, declareTime)
    },
  },
}
</script>

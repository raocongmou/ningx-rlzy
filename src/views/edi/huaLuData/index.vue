<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title"><span>查询条件</span></div>
      <el-form ref="searchForm" :model="searchForm" label-width="130px" size="small">
        <el-row>
          <el-col :span="8">
            <el-form-item label="企业内部编号" prop="etpsPreentNo">
              <el-input v-model="searchForm.etpsPreentNo"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="传输类型" prop="transType">
              <el-select v-model="searchForm.transType">
                <el-option label="报文上传" value="upload"></el-option>
                <el-option label="回执下载" value="download"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="处理日期" prop="updateTime" class="full-width-datepicker">
              <x-date-range-picker :start.sync="searchForm.createTimeStart" :end.sync="searchForm.createTimeEnd"></x-date-range-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="处理状态" prop="status">
              <el-input v-model.trim="searchForm.status"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="单据类型" prop="docType">
              <el-select v-model="searchForm.docType">
                <el-option label="加贸账册" value="A0403"></el-option>
                <el-option label="加贸核注清单" value="A0602"></el-option>
                <el-option label="加贸账册报核" value="A0803"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24" style="text-align: right">
            <el-button @click="handleSearch" size="small" type="primary">搜索</el-button>
            <el-button size="small" @click="reSet">清除</el-button>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <table-card
      ref="tableCard"
      border
      stripe
      size="small"
      btnGroup="refresh"
      :extraParam="searchForm"
      :extraBtns="btnGroup"
      @extraBtnAction="handleToolBtnClick"
      row-class-name="text-center"
      header-cell-class-name="text-center"
      :columns="columns"
      :getList="fetchData">
    </table-card>
    <el-dialog title="处理日志" :visible.sync="logDialogVisble" width="600px">
      <el-form ref="form">
        <el-row>
          <el-col :span="24">
            <el-form-item>
              <el-input readonly="true" type="textarea" :autosize="{ minRows: 3, maxRows: 16}" v-model="bigData" ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
    <el-dialog @close="handleInfoClose" title="手工审批" :visible.sync="infoDialogVisble" width="1000px">
      <el-form ref="infoForm" size="small" :model="infoForm" :rules="rules" label-width="140px">
        <el-row style="padding-bottom: 10px">
          <el-button @click="handleApproveCofirm" type="primary" size="small">确认</el-button>
          <el-button @click="infoDialogVisble = false" size="small">返回</el-button>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="单据编号" prop="seqNo">
              <el-input v-model="infoForm.seqNo" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="变更次数" prop="chgTmsCnt">
              <el-input v-model="infoForm.chgTmsCnt" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="业务编号" prop="bizNo">
              <el-input v-model="infoForm.bizNo" ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="企业内部编号" prop="etpsPreentNo">
              <el-input v-model="infoForm.etpsPreentNo" ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="数据中心统一编号" prop="seqNoReal">
              <el-input v-model="infoForm.seqNoReal" ></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="审批时间" prop="receiptTime">
              <el-date-picker
                style="width: 100%"
                v-model="infoForm.receiptTime"
                value-format="yyyy-MM-dd HH:mm:ss"
                type="datetime">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/edi/messageLog'
export default {
  name: 'huaLuData',
  data () {
    const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
    return {
      logDialogVisble: false,
      infoDialogVisble: false,
      searchForm: {
        etpsPreentNo: '',
        transType: '',
        createTimeEnd: '',
        createTimeStart: '',
        status: '',
        docType: ''
      },
      infoForm: {
        oid: '',
        seqNo: '',
        chgTmsCnt: '',
        bizNo: '',
        etpsPreentNo: '',
        seqNoReal: '',
        receiptTime: ''
      },
      rules: {
        seqNo: [noEmpty],
        chgTmsCnt: [noEmpty],
        bizNo: [noEmpty],
        etpsPreentNo: [noEmpty],
        seqNoReal: [noEmpty],
        receiptTime: [noEmpty],
      },
      bigData: '',
      titleText: '上下传处理日志',
      columns: [
        { prop: 'seqNo', label: '单据编号', width: '140px' },
        { prop: 'etpsPreentNo', label: '企业内部编号', width: '130px' },
        { prop: 'bizNo', label: '业务编号', width: '120px' },
        { prop: 'chgTmsCnt', label: '变更次数', width: '80px', align: 'center' },
        { prop: 'fileName', label: '文件名称', width: '160px', showOverflowTooltip: true },
        { prop: 'status', label: '处理状态', width: '120px', showOverflowTooltip: true },
        { prop: 'createTime', label: '创建时间', width: '140px' },
        { prop: 'transType',
          label: '传输类型',
          formatter: (row, column, cellValue, index) => {
            if (cellValue === 'upload') {
              return '报文上传'
            } else if (cellValue === 'download') {
              return '回执下载'
            }
          }
        },
        { prop: 'docType',
          label: '单据类型',
          formatter: (row, column, cellValue, index) => {
            if (cellValue === 'A0403') {
              return '加贸账册'
            } else if (cellValue === 'A0602') {
              return '加贸核注清单'
            } else if (cellValue === 'A0803') {
              return '加贸账册报核'
            }
          }
        },
        { prop: 'receiptTime', label: '回执时间', width: '140px' },
        { prop: 'buildReceipt',
          label: '生成回执',
          width: '80px',
          align: 'center',
          formatter: (row, column, cellValue, index) => {
            if (cellValue === '9') {
              return '无需生成'
            } else if (cellValue === 'N') {
              return '未生成'
            } else if (cellValue === 'Y') {
              return '已生成'
            } else if (cellValue === '1') {
              return '生成失败'
            }
          }
        }
      ],
      btnGroup: [
        { key: 'ViewLog', label: '查看处理日志', type: 'primary', icon: 'el-icon-view' },
        { key: 'Approve', label: '手工下发', type: 'primary' },
      ],
    }
  },
  methods: {
    fetchData: api.getHuaLuDataLogList,
    handleSearch () {
      this.$refs.tableCard.query()
    },
    reSet () {
      this.searchForm.createTimeStart = ''
      this.searchForm.createTimeEnd = ''
      this.$refs.searchForm.resetFields()
    },
    handleViewLog () {
      let currRow = this.$refs.tableCard.getCurrentRow()
      if (currRow) {
        if (currRow.oid) {
          api.getHuaLuDataLogInfo(currRow.oid).then(res => {
            if (res.data) {
              this.logDialogVisble = true
              this.bigData = res.data.data
            }
          })
        }
      } else {
        this.$message.warning('请选择一条数据！')
      }
    },
    handleApprove () {
      let currRow = this.$refs.tableCard.getCurrentRow()
      if (currRow) {
        this.$confirm('是否进行手工下发？').then(() => {
          api.updataLogInfo(currRow.oid).then(res => {
            this.$message.success('修改成功')
            this.$refs.tableCard.query()
          })
        })
      } else {
        this.$message.warning('请选择一条数据！')
      }
    },
    handleApproveCofirm () {
      this.$refs.infoForm.validate((valid, errorFiled) => {
        api.updataLogInfo(this.infoForm).then(res => {
          this.infoDialogVisble = false
          this.$message.success('修改成功')
          this.$refs.tableCard.query()
        })
      })
    },
    handleInfoClose () {
      this.$refs.infoForm.resetFields()
    },
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
  }
}
</script>

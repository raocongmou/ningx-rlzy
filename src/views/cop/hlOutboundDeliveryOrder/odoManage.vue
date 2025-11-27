<template>
  <the-page>
    <transition name="slide" mode="out-in">
      <div v-if="indexFlag">
        <div class="formBox topForm">
          <div class="formBox-title"><span>查询条件</span></div>
          <el-form ref="form" :model="form" label-width="100px" size="small">
            <el-row>
              <el-col :span="8">
                <el-form-item label="出库单编号" prop="copListNo">
                  <el-input :maxlength="20" v-model="form.copListNo"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="企业物品编号" prop="copGNo">
                  <el-input :maxlength="20" v-model="form.copGNo"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="企业资料编号" prop="vou">
                  <el-input :maxlength="20" v-model="form.vou"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="出库日期" prop="docDate">
                  <el-date-picker
                    v-model="form.docDate"
                    type="daterange"
                    range-separator="-"
                    value-format="yyyy-MM-dd"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="操作日期" prop="updateTime">
                  <el-date-picker
                    v-model="form.updateTime"
                    type="daterange"
                    range-separator="-"
                    value-format="yyyy-MM-dd"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期">
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item label=" " prop="isFilterVouEmpty">
                  <el-checkbox v-model="form.isFilterVouEmpty" true-label="1" false-label="0">资料编号为空</el-checkbox>
                </el-form-item>
              </el-col>
              <el-col :span="4" style="text-align: right">
                <el-button @click="getData" type="primary" size="small">搜索</el-button>
                <el-button @click="resetForm" type="defalut" size="small">清除</el-button>
              </el-col>
            </el-row>
          </el-form>
        </div>
        <table-card
          ref="tableCard"
          class="x-table-card--normal"
          border
          stripe
          size="small"
          :extraParam="extraFormParam"
          :extraBtns="pageData.extraGroup"
          :showSelection="true"
          :noAutoLoad="true"
          :paginationParam="paginationParam"
          @extraBtnAction="handleToolBtnClick"
          @currentChange="handleCurrentChange"
          @selectionChange="selectionChange"
          @rowDbclick="rowDbclick"
          btnGroup="refresh,delete"
          row-class-name="text-center"
          header-cell-class-name="text-center"
          actionColumnWidth="80"
          :columns="tableColumns"
          :deleteList="deleteData"
          :getList="fetchData">
          <div slot="footer" class="total-box">
            <p class="total-title">小计：</p>
            <div class="total-item" v-for="item in total" :key="item.exgVeitemrsion">
              <div class="total-top">
                <span>版本号：<i>{{item.exgVersion}}</i></span><span>账册序号：<i>{{item.gNo}}</i></span>
              </div>
              <div class="total-bottom">
                <span>出库数量：<i>{{item.sumQty}}</i></span><span>总金额：<i>{{item.sumTotal}}</i></span><span>净重：<i>{{item.sumNetWt}}</i></span><span>毛重：<i>{{item.sumGrossWt}}</i></span>
              </div>
            </div>
          </div>
        </table-card>
      </div>
      <add v-if="addFlag" @back=back></add>
      <update ref="update" v-if="updateFlag" @back=back></update>
      <annotationSetting v-if="annotationSettingFlag" @back=back></annotationSetting>
      <syncCop v-if="syncCopDataFlag" @back=back></syncCop>
      <bacthUpdate ref="bacthUpdate" v-if="bacthUpdateFlag" @back=back></bacthUpdate>
    </transition>
    <el-dialog
      title="选择模板"
      width="500px"
      :visible.sync="createAnnotationFlag">
      <createAnnotation ref="createAnnotation" v-if="createAnnotationFlag" @back="back"></createAnnotation>
    </el-dialog>
  </the-page>
</template>
<script>
import pageData, { fnClumns } from './data'
import * as api from '@/api/cop/hlOutboundDeliveryOrder'
import add from './add'
import update from './update'
import annotationSetting from './annotationSetting'
import createAnnotation from './createAnnotation'
import syncCop from './syncCop'
import bacthUpdate from './batchUpdate'
export default {
  name: 'odoManage',
  components: { add, update, annotationSetting, createAnnotation, syncCop, bacthUpdate },
  data () {
    return {
      pageData: pageData,
      tableColumns: fnClumns(this),
      form: {
        copListNo: '',
        copGNo: '',
        vou: '',
        docDate: [],
        updateTime: [],
        isFilterVouEmpty: ''
      },
      rowData: {},
      selectionRows: [],
      total: [],
      indexFlag: true,
      addFlag: false,
      updateFlag: false,
      annotationSettingFlag: false,
      createAnnotationFlag: false,
      syncCopDataFlag: false,
      bacthUpdateFlag: false,
      paginationParam: {
        pageSize: 50,
        pageSizes: [10, 20, 50, 100]
      }
    }
  },
  computed: {
    extraFormParam () {
      let temForm = Object.assign({}, this.form)
      if (temForm.docDate.length > 0) {
        temForm.docDateStart = temForm.docDate[0]
        temForm.docDateEnd = temForm.docDate[1]
      } else {
        temForm.docDateStart = ''
        temForm.docDateEnd = ''
      }
      delete temForm.docDate
      if (temForm.updateTime.length > 0) {
        temForm.updateTimeStart = temForm.updateTime[0]
        temForm.updateTimeEnd = temForm.updateTime[1]
      } else {
        temForm.updateTimeStart = ''
        temForm.updateTimeEnd = ''
      }
      delete temForm.updateTime
      return temForm
    }
  },
  watch: {
    'form.docDate': function (val) {
      if (val === '' || !val) {
        this.form.docDate = []
      }
    },
    'form.updateTime': function (val) {
      if (val === '' || !val) {
        this.form.updateTime = []
      }
    }
  },
  mounted () {
    this.initFormValue()
    this.$nextTick(_ => {
      this.getData()
    })
  },
  methods: {
    fetchData: api.getCopHlErpStkList,
    deleteData: api.deleteCopHlErpStk,
    getData () {
      setTimeout(_ => {
        this.$refs.tableCard.query()
      }, 500)
      api.getCopHlErpStkTotal(this.extraFormParam).then(res => {
        this.total = res.data || []
      }).catch(_ => {})
    },
    resetForm () {
      this.$refs.form.resetFields()
      this.initFormValue()
    },
    handleToolBtnClick (key) {
      this['hand' + key]()
    },
    handleCurrentChange (row) {
      this.rowData = row
    },
    handAdd () {
      this.indexFlag = false
      this.$nextTick(_ => {
        this.addFlag = true
      })
    },
    initFormValue () {
      let now = new Date()
      let preZero = function (monthCount) {
        if (monthCount < 10) return '0' + '' + monthCount
        else return monthCount
      }
      let today = now.getFullYear() + '-' + preZero(now.getMonth() + 1) + '-' + now.getDate()
      this.form.updateTime = [today, today]
    },
    handUpdate () {
      let keys = Object.keys(this.rowData)
      if (keys.length < 1) {
        this.$message.warning('请点选一条数据')
        return
      }
      if (this.rowData.vou) {
        this.$message.warning('当前记录已经产生核注清单，不能修改')
        return
      }
      this.indexFlag = false
      this.updateFlag = true
      setTimeout(_ => {
        this.$refs.update.formDisabled = false
        this.$refs.update.echoData(this.rowData)
      }, 500)
    },
    rowDbclick (row, column, cell, event) {
      this.indexFlag = false
      this.updateFlag = true
      setTimeout(_ => {
        this.$refs.update.formDisabled = true
        this.$refs.update.echoData(row)
      }, 500)
    },
    handCopy () {
      let keys = Object.keys(this.rowData)
      if (keys.length < 1) {
        this.$message.warning('请点选一条数据')
        return
      }
      this.$confirm('确认复制这条数据?', '复制', { type: 'warning' }).then(_ => {
        return api.copyCopHlErpStkList({ idList: this.rowData.oid })
      }).then(res => {
        this.$message.success(res.message)
        this.getData()
      }).catch(_ => {})
    },
    handReportView () {
      if (this.$refs.tableCard.list.length === 0) {
        this.$message.warning('没有可进行操作的资料')
        return
      }
      let inputCopNo = this.$refs.tableCard.list[0].inputCopNo
      if (inputCopNo) {
        let params = Object.assign({}, this.extraFormParam)
        params.inputCopNo = this.$refs.tableCard.list[0].inputCopNo
        let newArr = []
        for (let key in params) {
          if (params[key] || params[key] === 0) {
            newArr.push(`${key}=${params[key]}`)
          }
        }
        window.open(`/iframe/rqReport/reportJsp/showReport.jsp?rpx=hyOutboundOrder.rpx&${newArr.join('&')}`)
      } else {
        this.$message.warning('没有inputCopNo')
      }
    },
    handAnnotationSetting () {
      this.indexFlag = false
      this.annotationSettingFlag = true
    },
    handCreateAnnotation () {
      if (this.$refs.tableCard.list.length === 0) {
        this.$message.warning('没有可进行操作的资料')
        return
      } else if (this.selectionRows.length === 0) {
        this.$message.warning('请勾选至少一条数据')
        return
      }
      let emsList = this.selectionRows.map(e => {
        return e.emsNo
      })
      if (this.unique(emsList).length > 1) {
        this.$message.warning('不能同时勾选多个账册号数据')
        return
      }
      let erpStkOidList = this.selectionRows.map(e => {
        return e.oid
      }).join(',')
      this.createAnnotationFlag = true
      this.$nextTick(_ => {
        this.$refs.createAnnotation.erpStkOidList = erpStkOidList
      })
    },
    handBatchUpdate () {
      let keys = Object.keys(this.rowData)
      if (keys.length < 1) {
        this.$message.warning('请点选一条数据')
        return
      }
      if (this.rowData.vou) {
        this.$message.warning('当前记录已经产生核注清单，不能修改')
        return
      }
      this.indexFlag = false
      this.bacthUpdateFlag = true
      setTimeout(_ => {
        this.$refs.bacthUpdate.infoForm.oid = this.rowData.oid
        this.$refs.bacthUpdate.infoForm.countryCode = this.rowData.countryCode
        this.$refs.bacthUpdate.getData()
      }, 500)
    },
    handSyncCopData () {
      this.indexFlag = false
      this.syncCopDataFlag = true
    },
    selectionChange (rows) {
      this.selectionRows = rows
    },
    unique (arr) {
      return Array.from(new Set(arr))
    },
    toInv (row) {
      api.getInvData({ etpsInnerInvtNo: row.etpsInnerInvtNo }).then(res => {
        this.$router.push({
          path: '/inv/invPage',
          query: {
            id: res.data.oid,
            seqNo: res.data.seqNo,
            invTab: res.data.tabType === 'cus' ? 'cusTab' : 'invTab',
            docType: 'A0602',
            optype: 'view',
          }
        })
      })
    },
    back (flag) {
      this.addFlag = false
      this.updateFlag = false
      this.annotationSettingFlag = false
      this.createAnnotationFlag = false
      this.syncCopDataFlag = false
      this.bacthUpdateFlag = false
      this.indexFlag = true
      this.$nextTick(_ => {
        this.getData()
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.extraBtn-span {
  display: inline-block;
}
.extraBtn-span + .extraBtn-span {
  margin-left: 10px;
}
.tight-box-card .el-card__body {
  padding: 0;
}
.total-box {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  border-top: 1px solid #ddd;
}
.total-title {
  flex: 0 0 100%;
  font-size: 16px;
  font-weight: 600;
  margin-top: 10px;
  margin-bottom: 5px;
}
.total-item {
  flex: 0 0 33.33%;
  font-size: 14px;
  margin-bottom: 20px;
  & >div {
    padding-left: 20px;
    span {
      margin-right: 20px;
    }
  }
}
.total-top {
  i {
    font-style: normal;
    font-weight: 600;
    color: #cb4450;
  }
}
.total-bottom {
  i {
    font-style: normal;
    font-weight: 550;
    color: #2573a7;
  }
}
</style>

<template>
  <the-page v-loading="loading">
    <div class="tab-box">
    <div class="pageHeader">不作价设备使用情况</div>
    <el-tabs v-if="states===0" v-model="activeName" type="card">
      <el-tab-pane label="预录入申报" name="future"></el-tab-pane>
      <el-tab-pane label="审批正式数据" name="curre"></el-tab-pane>
      <el-tab-pane label="申报历史记录" name="history"></el-tab-pane>
    </el-tabs>
    <table-card
      ref="tableCard"
      v-if="states===0"
      border
      style="margin:0 20px 20px; margin-top:-20px;"
      class="noBox"
      showSelection
      btnGroup="refresh, search"
      :paginationParam="paginationParam"
      :form="searchForm"
      @selection-change="handleSeletChange"
      :columns="oriData.columns"
      :extraBtns="btnGroup"
      @extraBtnAction="handleToolBtnClick"
      :getList="fetchData">
        <!--<span slot="header">不作价设备使用情况</span>-->
    </table-card>
    <div class="info-box" v-if="states!==0">
      <div class="btn-group">
        <el-button v-if="activeTabName==='billHead'" :disabled="states === 1" @click="saveData" type="primary" size="mini">暂存表头</el-button>
        <el-button @click="backList" type="primary" size="mini">返回</el-button>
        <el-button style="float: right;" :disabled="states === 1" @click="declare" type="primary" size="mini">申报</el-button>
      </div>
      <el-tabs style="padding:0" type="border-card" v-model="activeTabName" :before-leave="needSave" @tab-click="handleTabClick">
        <el-tab-pane name="billHead" label="表头">
          <bill-head :states="states" ref="tableHead"></bill-head>
        </el-tab-pane>
        <el-tab-pane v-if="states===3 || states === 1" name="billBody" label="表体">
          <bill-body :checkType="activeName" :viewLook="states === 1" ref="tableBody"></bill-body>
        </el-tab-pane>
      </el-tabs>
    </div>
    </div>
    <el-dialog :key="(new Date()).getTime()" title="查看回执" :visible.sync="dialogEdiMsgVisiable" width="900px">
      <message-log @handleBack="dialogEdiMsgVisiable = false" :serialNo="serialNo"></message-log>
    </el-dialog>
  </the-page>
</template>

<script>
import oriData from './data.js'
import ThePage from '@/components/ThePage'
import TableCard from '@/components/TableCard'
import * as api from '@/api/sas/deviceMeger'
import { getBillCode, getDataSource, getEmlNoList, getDictionary } from '@/api/common'
import BillHead from './partMent/billHead'
import billBody from './partMent/billBody'
import { dateFormat } from '@/utils'
import MessageLog from '@/views/edi/MessageLog'

export default {
  name: 'deviceMeger',
  components: {
    ThePage,
    TableCard,
    BillHead,
    billBody,
    MessageLog
  },
  watch: {
    // states (val) {
    //   console.log(val)
    //   this.$refs.tableHead.states = val
    // }
    activeName (val) {
      this.$nextTick(() => {
        this.$refs.tableCard.query()
      })
    }
  },
  data () {
    return {
      oriData,
      states: 0, // 0隐藏， 1查阅， 2新增， 3修改
      activeTabName: 'billHead',
      filterObj: {},
      docType: 'A1404',
      loading: false,
      selectArr: [],
      URldocType: '',
      dialogEdiMsgVisiable: false,
      serialNo: '',
      activeName: 'future',
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [50, 100, 200, 500, 1000],
        'pageSize': 50,
        'pageNum': 1,
        'total': 0
      },
    }
  },
  computed: {
    information () {
      return this.$store.getters.userInfo.copEnt
    },
    areaCode () {
      return this.information.areaCode
    },
    inputCopNo () { // 录入单位代码
      return this.information.tradeCode
    },
    inputCreditCode () { // 录入单位社会信用代码
      return this.information.copGbCode
    },
    inputName () { // 录入单位名称
      return this.information.entName
    },
    choiseLength () {
      return this.selectArr.length === 1
    },
    searchForm () {
      return [
        {
          name: 'docType',
          label: 'docType',
          type: 'hidden',
          value: this.URldocType
        },
        {
          name: 'currType',
          label: 'currType',
          type: 'hidden',
          value: this.activeName
        },
        {
          name: 'seqNo',
          label: '预录入统一编号',
          type: 'text',
          value: ''
        },
        {
          name: 'emlNo',
          label: '设备备案号',
          labelWidth: '130px',
          type: 'text',
          value: ''
        },
        {
          name: 'etpsPreentNo',
          label: '企业内部编号',
          type: 'text',
          value: ''
        },
        {
          name: 'reportYear',
          label: '使用年份',
          type: 'year',
          value: ''
        },
        {
          name: 'inputDate',
          groupName: ['dclTimeStart', 'dclTimeEnd'],
          label: '申报日期',
          type: 'daterange'
        },
        {
          name: 'inputDate2',
          groupName: ['inputTimeStart', 'inputTimeEnd'],
          label: '录入日期',
          type: 'daterange'
        }
      ]
    },
    btnGroup () {
      if (this.activeName === 'future') {
        return [
          // {key: 'Refresh', label: '刷新', type: 'primary', icon: 'el-icon-refresh'},
          { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
          { key: 'Add', label: '新增', type: 'primary', icon: 'el-icon-plus' },
          { key: 'Edit', label: '修改', type: 'primary' },
          { key: 'Delete', label: '删除', type: 'danger', icon: 'el-icon-delete' },
          { key: 'Receipt', label: '查看回执', type: 'primary' },
        ]
      } else {
        return [
          { key: 'View', label: '查阅', type: 'primary', icon: 'el-icon-view' },
          { key: 'Receipt', label: '查看回执', type: 'primary' },
        ]
      }
    }
  },
  methods: {
    fetchData: api.deviceDataList,
    handleToolBtnClick (key) {
      if (this['handle' + key]) {
        this['handle' + key]()
      }
    },
    needSave () {
      return true
      // if (this.states === 2) {
      //   return true
      // } else {
      //   return false
      // }
    },
    handleTabClick (tab) {
      // console.log(tab.name)
      if (tab.name === 'billBody') {
        this.$refs.tableBody['emlNo'] = this.selectArr[0]['emlNo']
        this.$refs.tableBody['seqNo'] = this.selectArr[0]['seqNo']
        this.$nextTick(() => {
          this.$refs.tableBody.getQuery()
        })
      }
    },
    comPlay () {
      this.$nextTick(() => {
        this.activeTabName = 'billHead'
        for (let i in this.$refs.tableHead.form) {
          this.$refs.tableHead.form[i] = this.selectArr[0][i]
        }
        this.$refs.tableBody['searchForm'][0]['value'] = this.selectArr[0]['emlNo']
        this._initF()
      })
    },
    handleView () {
      if (this.selectArr.length === 1) {
        this.states = 1
        this.comPlay()
      } else {
        this.$message.warning('请选择一条数据进行修改')
      }
    },
    handleEdit () {
      if (this.selectArr.length === 1) {
        if (this.selectArr[0].chkStatus === '申报') {
          this.$message.warning('申报中的数据不能进行修改')
        } else {
          this.states = 3
          this.comPlay()
        }
      } else {
        this.$message.warning('请选择一条数据进行修改')
      }
    },
    handleDelete () {
      if (this.selectArr.length === 0) {
        this.$message.warning('请先选择需要删除的数据')
      } else {
        let doIt = true
        for (let i = 0; i < this.selectArr.length; i++) {
          if (this.selectArr[i].chkStatus === '申报') {
            doIt = false
            break
          }
        }
        if (doIt) {
          this.$confirm(`确定删除当前选中的${this.selectArr.length}条记录?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }).then(() => {
            let str = []
            for (let i = 0; i < this.selectArr.length; i++) {
              str.push(this.selectArr[i]['oid'])
            }
            this.loading = true
            api.deleteDeviceHead(str.join(',')).then(res => {
              this.$message({
                message: '删除成功',
                type: 'success'
              })
              this.$refs.tableCard.query()
              this.loading = false
            }).catch(() => {
              this.loading = false
            })
          })
        } else {
          this.$message.warning('申报中的数据不能删除')
        }
      }
    },
    handleReceipt () {
      if (this.selectArr.length === 1) {
        this.dialogEdiMsgVisiable = true
        this.serialNo = this.selectArr[0]['seqNo']
      } else {
        this.$message.warning('请选择一条数据进行查看')
      }
    },
    handleAdd () {
      this.states = 2
      this.$nextTick(() => {
        for (let i in this.$refs.tableHead.form) {
          this.$refs.tableHead.form[i] = ''
        }
        let obj = {
          inputCopNo: this.inputCopNo,
          inputEtpsSccd: this.inputCreditCode,
          inputCopName: this.inputName,
          dclTime: dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss'),
          inputTime: dateFormat(new Date(), 'yyyy-MM-dd HH:mm:ss'),
          dclEtpsTypecd: '1',
        }
        Promise.all([
          getBillCode(this.areaCode, this.docType, 'seqNo'),
          getBillCode(this.areaCode, this.docType, 'copNo')
        ]).then(res => {
          obj.seqNo = res[0].data
          obj.etpsPreentNo = res[1].data
          this.addSetData(this.$refs.tableHead.form, obj)
        })
        this._initF()
      })
    },
    addSetData (o, d) {
      for (let i in d) {
        o[i] = d[i]
      }
    },
    _initF () {
      getDataSource('codCusCustomsfec,codCusDistrictrel').then(res => {
        this.$refs.tableHead.fecArr = res.data.codCusCustomsfec
        this.$refs.tableHead.relArr = res.data.codCusDistrictrel
      })
      getEmlNoList('3').then(res => {
        this.$refs.tableHead.emlArr = res.data
      })
      getDictionary('DCL_ETPS_TYPE').then(res => {
        this.$refs.tableHead.typeArr = res.data.DCL_ETPS_TYPE
      })
    },
    saveData () {
      if (this.activeTabName === 'billHead') {
        this.saveTableHead()
      } else if (this.activeTabName === 'billBody') {

      }
    },
    saveTableHead () {
      this.$refs.tableHead.$refs.msgForm.validate((valid) => {
        if (valid) {
          this.loading = true
          if (this.states === 2) {
            // console.log(this.$refs.tableHead.form)
            let obj = Object.assign({ docType: this.URldocType }, this.$refs.tableHead.form)
            api.addDeviceHead(obj).then(res => {
              this.saveSuc()
              this.states = 3
              this.selectArr.push(res.data)
              for (let i in this.$refs.tableHead.form) {
                this.$refs.tableHead.form[i] = this.selectArr[0][i]
              }
            }).catch(() => {
              this.loading = false
            })
          } else if (this.states === 3) {
            api.updateDeviceHead(this.$refs.tableHead.form).then(res => {
              this.saveSuc()
            }).catch(() => {
              this.loading = false
            })
          }
        } else {
          // let Timer = setTimeout(() => {
          //   this.$refs.tableHead.$refs.msgForm.clearValidate()
          //   clearTimeout(Timer)
          // }, 3000)
        }
      })
    },
    saveSuc () {
      this.$message({
        message: '保存成功',
        type: 'success'
      })
      this.loading = false
    },
    saveTableBody () {

    },
    declare () {
      const isTd = this.selectArr[0].retChannel ? (this.selectArr[0].retChannel.indexOf('退单') > -1) : false
      if (isTd) {
        this.$confirm('该单据之前被退过单，请先至单一窗口删除该单后再重新申报，直接申报可能会造成企业端数据和单一窗口不一致，请确认是否继续？确认则继续申报操作，否则不处理', '提示', { type: 'warning' }).then(() => {
          for (let i in this.$refs.tableHead.form) {
            this.$refs.tableHead.form[i] = this.selectArr[0][i]
          }
          // 申报需要表体数据
          this.loading = true
          api.declareDeviceHead(this.$refs.tableHead.form).then(res => {
            this.$message({
              message: '已发送申报',
              type: 'success'
            })
            this.loading = false
            this.backList()
          }).catch(() => {
            this.loading = false
          })
        })
      } else {
        for (let i in this.$refs.tableHead.form) {
          this.$refs.tableHead.form[i] = this.selectArr[0][i]
        }
        // 申报需要表体数据
        this.loading = true
        api.declareDeviceHead(this.$refs.tableHead.form).then(res => {
          this.$message({
            message: '已发送申报',
            type: 'success'
          })
          this.loading = false
          this.backList()
        }).catch(() => {
          this.loading = false
        })
      }
    },
    backList () {
      this.states = 0
      this.activeTabName = 'billHead'
      this.selectArr = []
      // this.$refs.tableCard.query()
    },
    handleSeletChange (val) {
      this.selectArr = val
    },
    GetQueryString (name) {
      var after = window.location.hash.split('?')[1]
      if (after) {
        var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)')
        var r = after.match(reg)
        if (r != null) {
          return decodeURIComponent(r[2])
        } else {
          return null
        }
      }
    }
  },
  created () {
    this.URldocType = this.GetQueryString('docType')
  }
}
</script>
<style lang="scss" scoped>
.formBox {
  border: 1px solid #ebeef5;
  padding: 20px;
  background: #fff;
  margin-bottom: 10px;
  .formBox-title {
    padding-bottom: 10px;
  }
}
.info-box {
  background-color: #fff;
  padding: 15px;
  margin: 0 auto;
  min-height: 100%;
  .btn-group {
    padding-bottom: 10px;
  }
}
.btns-div {
  padding-bottom: 10px;
}
</style>

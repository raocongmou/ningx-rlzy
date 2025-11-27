<template>
  <div class="entry-list-box">
    <div class="search-box">
      <div class="title-bar">
        <span>查询条件</span>
      </div>
      <div class="form-box">
        <el-form ref="searchForm" :model="form" label-width="100px">
          <el-row>
            <el-col :span="8">
              <el-form-item label="统一编号" prop="SeqNo">
                <el-input v-model.trim="form.SeqNo" clearable></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="报关单号" prop="entryId">
                <el-input v-model.trim="form.entryId" clearable></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="单据类型" prop="docType">
                <el-select v-model.trim="form.docType" clearable>
                  <el-option
                  key="docType0"
                  label="报关单"
                  :value="0"
                  ></el-option>
                  <el-option
                  key="docType1"
                  label="核注清单"
                  :value="1"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="进出口标志" prop="ieFlag">
                <el-select v-model.trim="form.ieFlag" clearable>
                  <el-option
                  key="ieFlagI"
                  label="进口"
                  value="I"
                  ></el-option>
                  <el-option
                  key="ieFlagE"
                  label="出口"
                  value="E"
                  ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="进出境关别" prop="iePort">
                <el-autocomplete
                  style="width: 100%;"
                  class="no-mouse"
                  @focus="onfocus('iePort')"
                  v-model="form.iePort"
                  @select="handleSelect"
                  placeholder="请输入内容"
                  clearable
                  :fetch-suggestions="querySearch">
                  <template slot-scope="{ item }">
                    <div class="name">{{item.id}}-{{item.text}}</div>
                  </template>
                </el-autocomplete>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="申报日期" prop="date">
                <el-date-picker
                  style="width: 100%;"
                  v-model="form.date"
                  value-format="yyyy-MM-dd"
                  type="daterange"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期">
                </el-date-picker>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="单据状态" prop="chkStatus">
                <el-select v-model.trim="form.chkStatus" filterable placeholder="请选择">
                  <el-option
                    v-for="item in chkStatus"
                    :key="item.id"
                    :label="item.text"
                    :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="申报地海关" prop="masterCuscd">
                <el-autocomplete
                 style="width: 100%;"
                  class="no-mouse"
                  @focus="onfocus('masterCuscd')"
                  v-model="form.masterCuscd"
                  @select="handleSelect"
                  placeholder="请输入内容"
                  clearable
                  :fetch-suggestions="querySearch2">
                  <template slot-scope="{ item }">
                    <div class="name">{{item.id}}-{{item.text}}</div>
                  </template>
                </el-autocomplete>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <!-- <el-col :span="12" style="text-align: left;">
              <el-button @click="showEntryerInfo" type="primary">编辑报关员信息</el-button>
            </el-col> -->
            <el-col style="text-align: right;">
              <el-button @click="hanldeQuery" type="primary">搜索</el-button>
              <el-button @click="resetFiled">清除</el-button>
            </el-col>
          </el-row>
        </el-form>
      </div>
    </div>
    <div class="table-box">
      <div class="title-bar" style="border-bottom: none;">
        <span>数据列表</span>
      </div>
        <el-tabs type="border-card" v-model="activeName" @tab-click="handleTabClick">
          <el-tab-pane label="预录入申报" name="pre">
             <el-table
              v-loading="preLoading"
              :data="preTableData"
              border
              height="300"
              style="width: 100%">
              <el-table-column
                prop="realSeqNo"
                label="统一编号"
                width="170">
              </el-table-column>
              <el-table-column
                prop="etpsPreentNo"
                label="预录入号"
                width="160">
              </el-table-column>
              <el-table-column
                prop="entryId"
                width="170"
                label="报关单号">
              </el-table-column>
              <el-table-column
                prop="tradeCode"
                width="140"
                label="收发货人代码">
              </el-table-column>
              <el-table-column
                prop="iePortName"
                width="120"
                label="进出关别">
              </el-table-column>
              <el-table-column
                prop="chkStatusName"
                align="center"
                width="100"
                label="单据状态">
              </el-table-column>
              <el-table-column
                prop="ieFlag"
                width="100"
                align="center"
                :formatter="(row, column, cellValue, index)=>({'I': '进口', 'E':'出口'}[cellValue] || '')"
                label="进出口标志">
              </el-table-column>
              <el-table-column
                prop="tradeModeName"
                width="120"
                label="监管方式">
              </el-table-column>
              <el-table-column
                prop="iEdate"
                width="100"
                align="center"
                label="进出口日期">
              </el-table-column>
              <el-table-column
                prop="dclTime"
                width="100"
                align="center"
                label="申报日期">
              </el-table-column>
              <el-table-column
                prop="distinatePortName"
                width="140"
                label="指运港">
              </el-table-column>
              <el-table-column
                fixed="right"
                label="操作"
                width="140">
                <template slot-scope="scope">
                  <el-button @click="handleEdit(scope.row)" type="text" size="small">编辑</el-button>
                  <el-button @click="handleViewReceipt(scope.row)" type="text" size="small">查看回执</el-button>
                </template>
              </el-table-column>
            </el-table>
            <div style="margin-top: 15px;text-align: right;">
              <el-pagination
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
                :current-page="prePagination.pageSizeNumber"
                :page-sizes="[10, 20, 50, 100]"
                :page-size="prePagination.pageSize"
                layout="prev, pager, next, total, sizes, jumper"
                :total="prePagination.total">
              </el-pagination>
            </div>
          </el-tab-pane>
          <el-tab-pane label="审批（正式）数据" name="zs">
            <el-table
              v-loading="loading"
              :data="tableData"
              border
              height="300"
              style="width: 100%">
              <el-table-column
                prop="realSeqNo"
                label="统一编号"
                width="170">
              </el-table-column>
              <el-table-column
                prop="etpsPreentNo"
                label="预录入号"
                width="160">
              </el-table-column>
              <el-table-column
                prop="entryId"
                width="170"
                label="报关单号">
              </el-table-column>
              <el-table-column
                prop="tradeCode"
                width="140"
                label="收发货人代码">
              </el-table-column>
              <el-table-column
                prop="iEPort"
                width="120"
                label="进出关别">
              </el-table-column>
              <el-table-column
                prop="chkStatusName"
                align="center"
                width="100"
                label="单据状态">
              </el-table-column>
              <el-table-column
                prop="ieFlag"
                width="100"
                align="center"
                :formatter="(row, column, cellValue, index)=>({'I': '进口', 'E':'出口'}[cellValue] || '')"
                label="进出口标志">
              </el-table-column>
              <el-table-column
                prop="tradeModeName"
                width="120"
                label="监管方式">
              </el-table-column>
              <el-table-column
                prop="iEDate"
                width="100"
                align="center"
                label="进出口日期">
              </el-table-column>
              <el-table-column
                prop="dclTime"
                width="100"
                align="center"
                label="申报日期">
              </el-table-column>
              <el-table-column
                prop="distinatePortName"
                width="140"
                label="指运港">
              </el-table-column>
              <el-table-column
                fixed="right"
                label="操作"
                width="140">
                <template slot-scope="scope">
                  <el-button @click="handleEdit(scope.row)" type="text" size="small">编辑</el-button>
                  <el-button @click="handleViewReceipt(scope.row)" type="text" size="small">查看回执</el-button>
                </template>
              </el-table-column>
            </el-table>
            <div style="margin-top: 15px;text-align: right;">
              <el-pagination
                @size-change="handleSizeChange"
                @current-change="handleCurrentChange"
                :current-page="pagination.pageSizeNumber"
                :page-sizes="[10, 20, 50, 100]"
                :page-size="pagination.pageSize"
                layout="prev, pager, next, total, sizes, jumper"
                :total="pagination.total">
              </el-pagination>
            </div>
          </el-tab-pane>
        </el-tabs>
        <el-dialog title="查看回执" :visible.sync="dialogReceiptVisible" width="900px">
          <el-row style="padding-bottom: 10px;">
            <el-button type="primary" @click="showReceiptData" size="small">报文详情</el-button>
            <el-button type="primary" @click="showReceiptInfo" size="small">查阅</el-button>
            <el-button type="primary" @click="dialogReceiptVisible = false" size="small">返回</el-button>
          </el-row>
          <el-table :data="receiptData" border highlight-current-row  @current-change="handleReceiptChange">
            <el-table-column property="xmlStatus" label="处理结果" width="80"></el-table-column>
            <el-table-column property="examinTime" label="审批时间" width="180"></el-table-column>
            <el-table-column property="remarks" label="备注"></el-table-column>
            <el-table-column property="processingTime" label="处理时间" width="180"></el-table-column>
            <el-table-column property="status" label="处理状态"></el-table-column>
            <el-table-column property="fileName" :show-overflow-tooltip="true" width="180" label="报文名称"></el-table-column>
          </el-table>
        </el-dialog>
        <el-dialog title="回执详细" :visible.sync="receiptInfoVisible" width="800px">
          <el-row style="padding-bottom: 10px;">
            <el-button type="primary" @click="receiptInfoVisible = false" size="small">返回</el-button>
          </el-row>
          <el-form ref="receiptInfoForm" :model="receiptInfo" label-width="80px" disabled>
            <el-row>
              <el-col :span="8">
                <el-form-item label="编号">
                  <el-input v-model="receiptInfo.serialNo"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="监管场所">
                  <el-input v-model="receiptInfo.areaCode"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="单据类型">
                  <el-input v-model="receiptInfo.docType"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="业务类型">
                  <el-input v-model="receiptInfo.bizType"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="报文名称">
                  <el-input v-model="receiptInfo.fileName"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="处理时间">
                  <el-input v-model="receiptInfo.processingTime"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="处理状态">
                  <el-input v-model="receiptInfo.status"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="处理结果">
                  <el-input v-model="receiptInfo.xmlStatus"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="审批时间">
                  <el-input v-model="receiptInfo.examinTime"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="备注">
                  <el-input type="textarea" :autosize="{ minRows: 2}" v-model="receiptInfo.remarks"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="检查信息">
                  <el-input type="textarea" :autosize="{ minRows: 2}" v-model="receiptInfo.checkInfoStr"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="24">
                <el-form-item label="处理原因">
                  <el-input type="textarea" :autosize="{ minRows: 2}" v-model="receiptInfo.processingLogStr"></el-input>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-dialog>
        <el-dialog title="报文详细" :visible.sync="receiptDataVisible" width="800px">
          <el-row style="padding-bottom: 10px;">
            <el-button type="primary" @click="receiptDataVisible = false" size="small">返回</el-button>
          </el-row>
          <el-input type="textarea" :autosize="{ minRows: 4}" readonly v-model="bigDataStr"></el-input>
        </el-dialog>
    </div>
  </div>
</template>
<script>
import request from '@/utils/request'
import { GetQueryString } from '@/utils'
import { getEntryList, getPreEntryList, getEdiMessageLogList, getEdiMessageLogInfo, getEdiMessageData } from '@/api/entry/entry'
export default {
  name: 'Entry',
  data () {
    return {
      preLoading: false,
      dialogReceiptVisible: false,
      receiptInfoVisible: false,
      receiptDataVisible: false,
      loading: false,
      currentPage: 1,
      activeFiled: '',
      sysType: '',
      userId: '',
      receiptOid: '',
      bigDataStr: '',
      form: {
        SeqNo: '',
        entryId: '',
        docType: '',
        ieFlag: '',
        iePort: '',
        date: '',
        chkStatus: '',
        masterCuscd: '',
        dclTimeStart: '',
        dclTimeEnd: '',
        pageSize: 20,
        pageSizeNumber: 1
      },
      formData: {
        iePort: '',
        masterCuscd: ''
      },
      receiptInfo: {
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
        processingLogStr: ''
      },
      activeName: 'pre',
      iePorts: [],
      tableData: [],
      chkStatus: [],
      preTableData: [],
      customMaster: [],
      receiptData: [],
      prePagination: {
        total: 0,
        pageSizeNumber: 1,
        pageSize: 20
      },
      pagination: {
        total: 0,
        pageSizeNumber: 1,
        pageSize: 20
      }
    }
  },
  watch: {
    'form.masterCuscd': function (v) {
      if (!v) {
        this.formData['masterCuscd'] = ''
      }
    },
    'form.iePort': function (v) {
      if (!v) {
        this.formData['iePort'] = ''
      }
    }
  },
  created () {
    this.userId = this.GetQueryString('userId') || this.$route.query.userId || ''
    this.sysType = this.GetQueryString('sysType') || this.$route.query.sysType || ''
    request.interceptors.request.use(config => {
      config.headers['sysType'] = this.sysType
      return config
    }, error => {
      console.log(error) // for debug
      Promise.reject(error)
    })
    let url = '/redis/getDataSource?tableNames=codCusCustomsrel,codCusCustomsfec'
    request({
      url: url,
      method: 'get'
    }).then(res => {
      this.iePorts = res.data.codCusCustomsfec
      this.customMaster = res.data.codCusCustomsfec
    })
    let url2 = '/redis/getDictionary?dictionaryValue=CHK_STATUS_P'
    request({
      url: url2,
      method: 'get'
    }).then(res => {
      this.chkStatus = res.data.CHK_STATUS_P
    })
    this.getData(this.form)
  },
  methods: {
    getData (params) {
      params.sysType = this.GetQueryString('sysType') || this.$route.query.sysType || ''
      params.userId = this.GetQueryString('userId') || this.$route.query.userId || ''
      if (this.activeName === 'pre') {
        this.preLoading = true
        params.pageSizeNumber = this.prePagination.pageSizeNumber
        params.pageSize = this.prePagination.pageSize
        getPreEntryList(params).then(res => {
          this.preTableData = res.data
          this.prePagination.total = res.total
          this.preLoading = false
        }).catch(() => {
          this.preLoading = false
        })
      } else {
        this.loading = true
        params.pageSizeNumber = this.pagination.pageSizeNumber
        params.pageSize = this.pagination.pageSize
        getEntryList(params).then(res => {
          this.tableData = res.data
          this.pagination.total = res.total
          this.loading = false
        }).catch(() => {
          this.loading = false
        })
      }
    },
    handleEdit (row) {
      this.$router.push({ path: '/entryForBls', query: { seqNo: row.seqNo, sysType: this.sysType, userId: this.userId, ieFlag: row.ieFlag, chkStatus: row.chkStatus } })
    },
    showEntryerInfo () {
      this.$router.push({ path: '/entrySignList', query: { sysType: this.sysType, userId: this.userId, userToken: GetQueryString('userToken') } })
    },
    handleViewReceipt (row) {
      this.dialogReceiptVisible = true
      this.receiptOid = ''
      this.bigDataStr = ''
      let params = {
        serialNo: row.seqNo
      }
      getEdiMessageLogList(params).then(res => {
        if (res.data) {
          this.receiptData = res.data
          if (this.receiptData.length === 1) {
            this.receiptOid = this.receiptData[0].oid
          }
        }
      })
    },
    handleReceiptChange (v) {
      this.receiptOid = v.oid
    },
    showReceiptInfo () {
      if (this.receiptOid !== '') {
        this.receiptInfoVisible = true
        let params = {
          id: this.receiptOid
        }
        getEdiMessageLogInfo(params).then(res => {
          for (let key in this.receiptInfo) {
            this.receiptInfo[key] = res.data[key]
          }
        })
      } else {
        this.$message({
          type: 'warning',
          message: '请选择一条数据'
        })
      }
    },
    showReceiptData () {
      if (this.receiptOid !== '') {
        this.receiptDataVisible = true
        let params = {
          oid: this.messageUid
        }
        getEdiMessageData(params).then(res => {
          if (res.data) {
            this.bigDataStr = res.data.bigDataStr
          }
        })
      } else {
        this.$message({
          type: 'warning',
          message: '请选择一条数据'
        })
      }
    },
    // 输入框下拉匹配
    querySearch (queryString, cb) {
      let results
      let restaurants
      restaurants = this.iePorts
      results = queryString ? restaurants.filter(this.createFilter(queryString)) : restaurants
      cb(results)
    },
    querySearch2 (queryString, cb) {
      let results
      let restaurants
      restaurants = this.customMaster
      results = queryString ? restaurants.filter(this.createFilter(queryString)) : restaurants
      cb(results)
    },
    handleSelect (item) {
      this.formData[this.activeFiled] = item.id
      this.form[this.activeFiled] = item.text
    },
    createFilter (queryString) {
      return (restaurant) => {
        return (restaurant.id.indexOf(queryString) !== -1 || restaurant.text.indexOf(queryString) !== -1)
      }
    },
    resetFiled () {
      this.$refs.searchForm.resetFields()
      this.formData.iePort = ''
      this.formData.masterCuscd = ''
    },
    handleTabClick (v) {
      this.hanldeQuery()
    },
    hanldeQuery () {
      this.form.dclTimeStart = this.form.date[0] || ''
      this.form.dclTimeEnd = this.form.date[1] || ''
      let params = {}
      for (let key in this.form) {
        params[key] = this.form[key]
      }
      params.masterCuscd = this.formData.masterCuscd
      params.iePort = this.formData.iePort
      this.getData(params)
    },
    handleSizeChange (v) {
      if (this.activeName === 'pre') {
        this.prePagination.pageSize = v
      } else {
        this.pagination.pageSize = v
      }
      this.hanldeQuery()
    },
    handleCurrentChange (v) {
      if (this.activeName === 'pre') {
        this.prePagination.pageSizeNumber = v
      } else {
        this.pagination.pageSizeNumber = v
      }
      this.hanldeQuery()
    },
    onfocus (filed) {
      this.activeFiled = filed
    },
    GetQueryString (name) {
      let after = window.location.hash.split('?')[1]
      if (after) {
        let reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)')
        let r = after.match(reg)
        if (r != null) {
          return decodeURIComponent(r[2])
        } else {
          return null
        }
      }
    }
  }
}
</script>
<style lang="scss" scoped>
  .entry-list-box {
    .title-bar {
      line-height: 48px;
      border-top: 3px solid #e7eaec;
      border-bottom: 1px solid #e7eaec;
      padding: 0 15px;
    }
    .search-box {
      background: #fff;
      margin-bottom: 15px;
      .form-box {
        padding: 15px;
      }
    }
    .table-box {
      background: #fff;
      .tab-box {
        padding: 15px;
      }
    }
  }
</style>

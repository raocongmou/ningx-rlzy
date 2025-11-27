<template>
  <the-page>
    <div class="formBox topForm" v-show="stepFlag === 2">
      <div class="formBox-title">
        <span>料件执行情况表</span>
      </div>
      <el-form ref="infoForm" :model="infoForm" :rules="{}" label-width="180px" size="small">
        <el-row>
          <el-col :span="12" class="cus-with-check">
            <el-form-item label="账册编号" label-width="90px" prop="emsNo">
              <el-select v-model="infoForm.emsNo" :disabled="onlyEdit" @change="searchTable">
                <el-option
                  v-for="item in emsNoOptions"
                  :label="item.text"
                  :value="item.id"
                  :key="''+item.id"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-checkbox v-model="isAll" class="cus-with-case" false-label="0" true-label="1">全部</el-checkbox>
          </el-col>
          <el-col label-width="90px" :span="12" class="cus-with-check" style="padding-right:120px">
            <el-form-item label="申报时间" class="full-width-datepicker" required>
              <el-date-picker
                v-model="infoForm.dclTime"
                type="daterange"
                value-format="yyyy-MM-dd"
                range-separator="至"
                unlink-panels
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              ></el-date-picker>
            </el-form-item>
            <el-checkbox
              v-model="isDclTime"
              class="cus-with-case"
              false-labe="0"
              true-label="1"
            >本期期初日期</el-checkbox>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label-width="90px" label="商品料号" prop="gdsMtno">
              <el-input v-model.trim="infoForm.gdsMtno" placeholder></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label-width="90px" label="备案序号" prop="gdsSeqnos">
              <el-input v-model.trim="infoForm.gdsSeqnos" placeholder="格式：1,3,5-10,18......"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label-width="90px" label="核扣标志" prop="vrfdedMarkcd">
              <el-select v-model="infoForm.vrfdedMarkcd" multiple placeholder="请选择">
                <el-option
                  v-for="item in vrfdedMarkcdList"
                  :key="item.id"
                  :label="item.text"
                  :value="item.id"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="包括未审核的清单" prop="isInClude">
              <el-select v-model="infoForm.isInClude">
                <el-option label="否" value="0"></el-option>
                <el-option label="是" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="未进出口的料件不显示" prop="isShow">
              <el-select v-model="infoForm.isShow">
                <el-option label="否" value="0"></el-option>
                <el-option label="是" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label-width="90px" label="统计币" prop="dclCurrcd">
              <x-filter-select
                size="small"
                v-model="infoForm.dclCurrcd"
                :list="optionDataSource.codCusCurr"
              ></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="text-align:right">
          <el-button type="primary" size="small" @click="conutEmlCusExgList">统计</el-button>
          <el-button type size="small" @click="resetForm">清除</el-button>
        </el-row>
      </el-form>
      <el-form ref="infoForm" :model="infoForm" label-width="120px" size="small" v-show="false">
        <el-row>
          <el-col :span="8">
            <el-form-item label="企业名称" prop="comName">
              <el-input :value="inputCopName" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="账册编号" prop="emsNo">
              <el-input v-model="countForm.emsNo" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="申报时间" prop="dclTime" class="full-width-datepicker">
              <el-date-picker
                disabled
                v-model="countForm.dclTime"
                type="daterange"
                value-format="yyyy-MM-dd"
                range-separator="至"
                unlink-panels
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              ></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div class="primary-table-box">
      <el-tabs v-model="activeName" type="border-card">
        <el-tab-pane label="明细" name="detail">
          <div class="toolbar-btn">
            <el-button type="primary" size="small" @click="fieldFlag=true">显示字段配置</el-button>
            <el-button type="primary" size="small" @click="exportCount">导出</el-button>
          </div>
          <el-table
            highlight-current-row
            stripe
            ref="table"
            size="small"
            align="center"
            border
            @cell-click="openDetail"
            :data="countTableData"
            style="width: 100%"
            height="360px"
          >
            <template v-for="col in countColumns">
              <el-table-column
                v-if="col.htmlRender"
                :prop="col.prop"
                :key="col.prop"
                :type="col.type"
                :label="col.label"
                :width="col.width"
              >
                <template slot-scope="scope">
                  <a
                    style="text-decoration:underline"
                    v-if="parseFloat(scope.row[col.prop]) > 0"
                  >{{scope.row[col.prop] | fixed5}}</a>
                  <span v-else>{{scope.row[col.prop] | fixed5}}</span>
                </template>
              </el-table-column>
              <el-table-column
                v-else
                :prop="col.prop"
                :key="col.prop"
                :type="col.type"
                :label="col.label"
                :formatter="col.formatter"
                :width="col.width"
              ></el-table-column>
            </template>
          </el-table>
          <el-pagination
            class="table-pagination"
            layout="->, prev, pager, next, jumper, total, sizes"
            :current-page="pagination.pageNumber"
            :page-sizes="pagination.pageSizes"
            :page-size="pagination.pageSize"
            :total="pagination.total"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          ></el-pagination>
        </el-tab-pane>
        <el-tab-pane label="清单" name="invDetail">
          <table-card
            ref="invTable"
            border
            stripe
            class="noBox"
            size="small"
            :extraParam="countTableParams"
            :extraBtns="invBtnGroup"
            @extraBtnAction="handleToolBtnClick"
            noAutoLoad
            row-class-name="text-center"
            header-cell-class-name="text-center"
            :columns="invColumns"
            height="360px"
            :getList="fetchInvData"
          ></table-card>
        </el-tab-pane>
      </el-tabs>
    </div>
    <el-dialog
      title="显示字段配置"
      @open="openDialog(1)"
      width="650px"
      :modal-append-to-body="false"
      :visible.sync="fieldFlag"
    >
      <el-checkbox-group v-model="fields">
        <template v-for="(item, index) in oriData.countTableData.columns">
          <el-checkbox
            :label="item.prop"
            :key="index"
            :disabled="['gdsSeqno', 'gdsMtno', 'gdecd', 'gdsNm', 'dclUnitnm'].indexOf(item.prop)!==-1?true:false"
          >{{item.label}}</el-checkbox>
        </template>
      </el-checkbox-group>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="changeField">确 定</el-button>
        <el-button @click="fieldFlag = false">取 消</el-button>
      </span>
    </el-dialog>
    <el-dialog
      title="料件进出明细"
      @open="openDialog(2)"
      :modal-append-to-body="false"
      :visible.sync="detailFlag"
    >
      <table-card
        ref="detailTable"
        border
        tight
        class="noBox"
        noAutoLoad
        :extraParam="detailTableParams"
        :getList="fetchDetailData"
        :columns="detailColumns"
      ></table-card>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="exportDetail">导出</el-button>
        <el-button @click="detailFlag = false">取 消</el-button>
      </span>
    </el-dialog>
    <el-dialog
      title="料件耗用明细"
      @open="openDialog(3)"
      :modal-append-to-body="false"
      :visible.sync="cloutFlag"
    >
      <table-card
        ref="cloutTable"
        border
        tight
        noAutoLoad
        :extraParam="cloutTableParams"
        :getList="fetchCloutData"
        :columns="cloutColumns"
      ></table-card>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="exportClout">导出</el-button>
        <el-button @click="cloutFlag = false">取 消</el-button>
      </span>
    </el-dialog>
  </the-page>
</template>
<script>
import * as api from '@/api/rep/repExecution'
import { getDictionary, getDataSource, getValueByCode } from '@/api/common'
import oriData from './data.js'
export default {
  name: 'imgExecution',
  components: {},
  data () {
    return {
      oriData,
      activeName: 'detail',
      vrfdedMarkcdList: [],
      isAll: '0', // 显示全部账册
      isDclTime: '0', // 获取初期日期
      infoForm: {
        emsNo: '',
        dclTime: [],
        isInClude: '0',
        vrfdedMarkcd: [],
        isShow: '1',
        gdsSeqnos: '',
        gdsMtno: '',
        dclCurrcd: '',
        impexpMarkcd: 'I'
      },
      tableNames: 'codCusCurr',
      optionDataSource: {
        codCusUnit: []
      },
      stepFlag: 2,
      emsNoOptions: [],
      tableData: [],
      tableSelection: [],
      onlyEdit: false,
      /* 统计界面字段 */
      countForm: {
        comName: '',
        emsNo: '',
        dclTime: []
      },
      countTableData: [], // 料件执行情况表
      fieldFlag: false, // 配置字段弹窗标识
      detailFlag: false, // 明细弹窗标识
      cloutFlag: false, // 耗料明细弹窗标识
      userFields: {}, // 用户后台储存的配置
      fields: [], // 弹窗的字段配置勾选
      submitFields: ['gdsSeqno', 'gdsMtno', 'gdecd', 'gdsNm', 'dclUnitnm'], // 提交的字段配置勾选
      detailFields: [
        'impTotalQty',
        'directImpQty',
        'transImpQty',
        'cloutImpQty',
        'replaceImpQty',
        'insaleQty',
        'backOutQty',
        'followUpQty',
        'leftoverInsaleQty',
        'bondInGoodsQty',
        'returnOfMaterial',
        'cloutExpQty',
        'replaceExpQty',
        'leftoverReturn',
        'otherQty',
        'stockControlQty',
        'stockControlQtySub',
        'leftoverOutQty'
      ], // 可显示详细数据的字段数组
      cloutFields: [
        'exgExpendQty',
        'wastage'
      ], // 显示料件耗用明细的字段数组
      activeFields: '', // 当前点击的详细字段名
      activeGdsSeqNo: '', // 当前点击的序号
      activeGdsMtno: '', // 当前点击的料号
      pagination: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [10, 20, 30, 40],
        'pageSize': 10,
        'pageNumber': 1,
        'total': 0
      },
      countColumns: [],
      invColumns: [
        { prop: 'bondInvtNo', label: '清单编号', align: 'center', minWidth: '90px' },
        { prop: 'entrySeqNo', label: '报关单统一编号', align: 'center', minWidth: '90px' },
        { prop: 'entryNo', label: '对应报关单编号', align: 'center', minWidth: '90px' },
        { prop: 'invtDclTime', label: '申报日期', align: 'center', minWidth: '90px' },
        { prop: 'supvModecdName', label: '监管方式', align: 'center', minWidth: '90px' },
        { prop: 'duMark', label: '核扣方式', align: 'center', minWidth: '90px' },
      ],
      invBtnGroup: [
        { key: 'ExportInv', label: '导出', type: 'primary', icon: 'el-icon-downLoad' },
      ]
    }
  },
  computed: {
    inputCopName () {
      return this.$store.getters.inputCopName
    },
    columns () {
      return oriData.tableData.columns
    },
    detailColumns () {
      return oriData.detailTableData.columns
    },
    cloutColumns () {
      return oriData.cloutTableData.columns
    },
    countTableParams () {
      let params = Object.assign({}, this.infoForm)
      params.dclTimeStart = params.dclTime[0]
      params.dclTimeEnd = params.dclTime[1]
      delete params.dclTime
      let gdsSeqnoList = this.tableSelection.map(e => {
        e = e.gdsSeqno
        return e
      })
      params.gdsSeqnoList = gdsSeqnoList.join(',')
      params.vrfdedMarkcd = params.vrfdedMarkcd.join(',')
      let obj = {
        pageSize: this.pagination.pageSize,
        pageNum: this.pagination.pageNumber,
        sort: this.pagination.sort,
        sortOrder: this.pagination.sortOrder,
        ...params
      }
      return obj
    },
    detailTableParams () {
      let duCodeList
      switch (this.activeFields) {
        case 'impTotalQty':
          duCodeList = 'I1,I2,I3,I5,I6,I13'
          break
        case 'directImpQty':
          duCodeList = 'I1'
          break
        case 'transImpQty':
          duCodeList = 'I2'
          break
        case 'cloutImpQty':
          duCodeList = 'I3'
          break
        case 'replaceImpQty':
          duCodeList = 'I5'
          break
        case 'insaleQty':
          duCodeList = 'I8'
          break
        case 'backOutQty':
          duCodeList = 'I9'
          break
        case 'followUpQty':
          duCodeList = 'I10'
          break
        case 'leftoverInsaleQty':
          duCodeList = 'I11'
          break
        case 'bondInGoodsQty':
          duCodeList = 'I13'
          break
        case 'returnOfMaterial':
          duCodeList = 'I7'
          break
        case 'cloutExpQty':
          duCodeList = 'I4'
          break
        case 'replaceExpQty':
          duCodeList = 'I6'
          break
        case 'leftoverReturn':
          duCodeList = 'I12'
          break
        case 'otherQty':
          duCodeList = 'I4,I7,I8,I9'
          break
        case 'stockControlQty':
          duCodeList = 'I16'
          break
        case 'stockControlQtySub':
          duCodeList = 'I17'
          break
        case 'leftoverOutQty':
          duCodeList = 'I18'
          break
      }
      let params = Object.assign({}, this.infoForm)
      params.duCodeList = duCodeList
      params.gdsSeqno = this.activeGdsSeqNo
      params.gdsMtno = this.activeGdsMtno
      params.dclTimeStart = params.dclTime[0]
      params.dclTimeEnd = params.dclTime[1]
      params.vrfdedMarkcd = params.vrfdedMarkcd.join(',')
      delete params.dclTime
      return params
    },
    cloutTableParams () {
      let params = Object.assign({}, this.infoForm)
      params.gdsSeqno = this.activeGdsSeqNo
      params.gdsMtno = this.activeGdsMtno
      params.dclTimeStart = params.dclTime[0]
      params.dclTimeEnd = params.dclTime[1]
      params.vrfdedMarkcd = params.vrfdedMarkcd.join(',')
      delete params.dclTime
      return params
    }
  },
  watch: {
    'activeName': function (val) {
      if (val === 'invDetail') {
        this.$refs.invTable.doLayout()
      }
    },
    isAll () {
      this.getEmlNoList()
    },
    isDclTime (val) {
      if (val === '1') {
        this.getDclTime()
      }
    },
    userFields (val) {
      let arr = []
      for (let el in val) {
        if (val[el] === '1') {
          arr.push(el)
        }
      }
    }
  },
  methods: {
    fetchEmlData: api.getEmsCusImgList,
    fetchCountData: api.conutEmsCusImgList,
    fetchDetailData: api.showInvImgList,
    fetchCloutData: api.showImgExpendList,
    fetchInvData: api.selectInvList,
    getEmlNoList () {
      api.emsNoImgList(this.isAll).then(res => {
        if (res.data.length === 1) {
          this.onlyEdit = true
          this.infoForm.emsNo = res.data[0].id
          this.$nextTick(_ => {
            this.getDclTime()
          })
        } else {
          this.onlyEdit = false
        }
        this.emsNoOptions = res.data
      })
    },
    getDclTime () {
      if (!this.infoForm.emsNo) {
        this.$message.error('请选择一个账册')
        return
      }
      api.selectImgdclTime(this.infoForm.emsNo).then(res => {
        this.infoForm.dclTime = []
        if (!res.data) {
          return
        }
        let now = new Date()
        let today = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`
        let arr = [res.data, today]
        this.infoForm.dclTime = arr
      })
    },
    searchTable () {
      this.$nextTick(_ => {
        this.getDclTime()
      })
    },
    conutEmlCusExgList () {
      if (!this.infoForm.emsNo) {
        this.$message.error('请先选择账册编号')
        return
      } else if (this.infoForm.dclTime.length === 0) {
        this.$message.error('请选择申报时间')
        return
      }
      this.stepFlag = 2
      this.countForm.emsNo = this.infoForm.emsNo
      this.countForm.dclTime = this.infoForm.dclTime
      this.fetchCountTableData()
      this.$refs.invTable.query()
      this.$refs.invTable.doLayout()
    },
    // 统计表格获取数据
    fetchCountTableData () {
      api.conutEmsCusImgList(this.countTableParams).then(res => {
        this.countTableData = res.data
        this.pagination.total = res.total
      })
    },
    resetForm () {
      this.infoForm.dclTime = []
      this.infoForm.gdsSeqnos = ''
      this.infoForm.gdsMtno = ''
      this.infoForm.isInClude = '0'
      this.infoForm.isShow = '1'
      this.isAll = '0'
      this.isDclTime = '0'
    },
    // 获取用户字段
    getUserField () {
      api.viewRepImgConfig().then(res => {
        let arr = []
        for (let el in res.data) {
          if (res.data[el] === '1') {
            arr.push(el)
          }
        }
        this.submitFields = arr
        let newColumns = []
        oriData.countTableData.columns.forEach((el, index) => {
          if (this.submitFields.indexOf(el.prop) > -1) {
            newColumns.push(el)
          }
        })
        this.countColumns = newColumns
        this.$refs.table.doLayout()
      }).catch(_ => { })
    },
    // 改变字段显示
    changeField () {
      let obj = {}
      oriData.countTableData.columns.forEach(e => {
        obj[e.prop] = 0
      })
      this.fields.forEach(e => {
        obj[e] = 1
      })
      api.updateRepImgConfig(obj).then(res => {
        this.$message.success(res.message)
        return this.getUserField()
      }).catch(res => {
        this.$message.error(res.message)
      })
      this.fieldFlag = false
    },
    handleExport () { },
    // 导出统计
    exportCount () {
      api.exportImgExcel(this.countTableParams)
    },
    // 导出详细
    exportDetail () {
      api.exportImgInvListExcel(this.detailTableParams)
    },
    // 导出耗料明细
    exportClout () {
      api.exportImgExpendListExcel(this.cloutTableParams)
    },
    openDialog (flag) {
      this.$nextTick(_ => {
        if (flag === 1) {
          this.fields = this.submitFields
        } else if (flag === 2) {
          this.$refs.detailTable.fetchData()
        } else if (flag === 3) {
          this.$refs.cloutTable.fetchData()
        }
      })
    },
    openDetail (row, column, cell, event) {
      if (this.detailFields.indexOf(column.property) !== -1 && parseFloat(row[column.property]) !== 0) {
        this.activeFields = column.property
        this.activeGdsSeqNo = row.gdsSeqno
        this.activeGdsMtno = row.gdsMtno
        this.detailFlag = true
      } else if (this.cloutFields.indexOf(column.property) !== -1 && parseFloat(row[column.property]) !== 0) {
        this.activeFields = column.property
        this.activeGdsSeqNo = row.gdsSeqno
        this.activeGdsMtno = row.gdsMtno
        this.cloutFlag = true
      }
    },
    handleSizeChange (val) {
      this.pagination.pageSize = val
      this.fetchCountTableData()
    },
    handleCurrentChange (val) {
      this.pagination.pageNumber = val
      this.fetchCountTableData()
    },
    handleToolBtnClick (key) {
      if (key === 'ExportInv') { // 导出
        api.exportInvExcel(this.countTableParams)
      }
    }
  },
  created () {
    // 获取核扣标志下拉
    getDictionary('VRFDED_MARKCD').then(res => {
      this.vrfdedMarkcdList = res.data['VRFDED_MARKCD']
    })
  },
  mounted () {
    getDataSource(this.tableNames).then(res => {
      this.optionDataSource = res.data
    })
    // 获取企业参数--本位币
    getValueByCode('standardMoney').then(res => {
      if (res.data) {
        this.infoForm.dclCurrcd = res.data.setupValue || ''
      }
    })
    this.getEmlNoList()
    this.getUserField()
  },
}
</script>
<style lang="scss" scoped>
.el-checkbox-group > label {
  width: 180px;
  margin: 0 0 10px 20px;
}
.cus-with-check {
  position: relative;
  padding-right: 80px;
}
.cus-with-check .cus-with-case {
  position: absolute;
  top: 6px;
  right: 0px;
}
.table-pagination {
  margin-top: 10px;
}
</style>

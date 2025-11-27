<template>
  <the-page>
    <div class="formBox topForm">
      <div class="formBox-title">
        <span>料件执行情况表</span>
      </div>
      <el-form ref="infoForm" :model="infoForm" label-width="90px" size="small">
        <el-row>
          <el-col :span="8" class="cus-with-check">
            <el-form-item label="手册编号" prop="emlNo">
              <el-select v-model="infoForm.emlNo" :disabled="onlyEdit">
                <el-option
                  v-for="item in emlNoOptions"
                  :label="item.text"
                  :value="item.id"
                  :key="''+item.id"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-checkbox v-model="isAll" class="cus-with-case" false-label="0" true-label="1">全部</el-checkbox>
          </el-col>
          <el-col :span="8">
            <el-form-item label="申报时间" prop="dclTime" class="full-width-datepicker">
              <el-date-picker
                v-model="infoForm.dclTime"
                type="daterange"
                unlink-panels
                value-format="yyyy-MM-dd"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              ></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="商品料号" prop="gdsMtno">
              <el-input v-model.trim="infoForm.gdsMtno" placeholder></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="备案序号" prop="gdsSeqnos">
              <el-input v-model.trim="infoForm.gdsSeqnos" placeholder="格式：1,3,5-10,18......"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="核扣标志" prop="vrfdedMarkcd">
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
            <el-form-item label="统计币" prop="dclCurrcd">
              <x-filter-select
                size="mini"
                v-model="infoForm.dclCurrcd"
                :list="optionDataSource.codCusCurr"
              ></x-filter-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label-width="160px" label="未进出口的料件不显示" prop="isShow">
              <el-select v-model="infoForm.isShow">
                <el-option label="否" value="0"></el-option>
                <el-option label="是" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label-width="140px" label="包括未审核的清单" prop="isInClude">
              <el-select v-model="infoForm.isInClude">
                <el-option label="否" value="0"></el-option>
                <el-option label="是" value="1"></el-option>
              </el-select>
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
            <el-form-item label="企业名称" prop="emlNo">
              <el-input :value="inputCopName" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="手册编号" prop="emlNo">
              <el-input v-model="countForm.emlNo" disabled></el-input>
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
            <el-dropdown style="margin-left: 10px;">
              <el-button size="small" type="primary">
                打印
                <i class="el-icon-arrow-down el-icon--right"></i>
              </el-button>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item @click.native="exportData('print')">直接打印</el-dropdown-item>
                <el-dropdown-item @click.native="exportData('exportExcel')">导出Excel</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div>
          <el-table
            highlight-current-row
            fit
            stripe
            size="small"
            align="center"
            border
            @cell-click="openDetail"
            :data="countTableData"
            style="width: 100%"
          >
            <template v-for="col in countColumns">
              <el-table-column
                v-if="col.htmlRender"
                :prop="col.prop"
                :key="col.prop"
                :type="col.type"
                :showOverflowTooltip="col.showOverflowTooltip"
                :align="col.align"
                :label="col.label"
                :width="col.width"
              >
                <template slot-scope="scope">
                  <a
                    style="text-decoration:underline"
                    v-if="parseFloat(scope.row[col.prop]) !== 0"
                  >{{scope.row[col.prop] | fixed5}}</a>
                  <span v-else>{{scope.row[col.prop] | fixed5}}</span>
                </template>
              </el-table-column>
              <el-table-column
                v-else
                :prop="col.prop"
                :key="col.prop"
                :type="col.type"
                :showOverflowTooltip="col.showOverflowTooltip"
                :align="col.align"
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
            :disabled="['emlNo', 'gdsSeqno', 'gdsMtno', 'gdecd', 'gdsNm', 'dclUnitnm'].indexOf(item.prop)!==-1?true:false"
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
        class="noBox"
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
    <img-print-excel v-show="false" :key="Date.now()" ref="imgPrintExcel" :data="imgPrintData"></img-print-excel>
    <img-print-page v-show="false" :key="Date.now()" ref="imgPrintPage" :data="imgPrintData"></img-print-page>
    <print-page v-show="false">
      <table class="print-table" borderthin="true" border="0">
        <col width="42" />
        <col width="124" />
        <col width="19" />
        <col width="78" />
        <col width="80" />
        <col width="68" />
        <col width="80" span="2" />
        <col width="49" />
        <col width="41" />
        <col width="124" />
        <col width="19" />
        <col width="80" span="3" />
        <col width="47" />
        <tr class="noBorder" height="69" style="height:51.75pt;">
          <td align="center" colspan="16" class="print-page-title">
            <b>成品/料件执行情况表</b>
          </td>
        </tr>
        <tr class="noBorder">
          <td align="center" colspan="16">皆利士多层线路版(中山)有限公司(4420941605)</td>
        </tr>
        <tr class="noBorder" height="20" style="height:15.00pt;">
          <td height="25" colspan="3">手册编号:C57206451081</td>
          <td>进口合同号：BMC2005-11</td>
          <td colspan="3">ZS2016-01</td>
          <td colspan="3">统计币制:美元</td>
          <td></td>
          <td colspan="5">申报日期 从:2015-04-03 到 2019-05-07</td>
        </tr>
        <tr height="28">
          <td height="58" rowspan="2">手册序号</td>
          <td rowspan="2">料件名称</td>
          <td rowspan="2">单位</td>
          <td>备案数量</td>
          <td>进口总数</td>
          <td>余料转入</td>
          <td>总耗用量</td>
          <td>余料数量</td>
          <td>
            达成率>
            <span>
              <span>
                <a>[1]</a>
              </span>
            </span>
          </td>
          <td rowspan="2">手册序号</td>
          <td rowspan="2">成品名称</td>
          <td rowspan="2">单位</td>
          <td>备案数量</td>
          <td>出口总数</td>
          <td>备案金额</td>
          <td>达成率</td>
        </tr>
        <tr height="30">
          <td>进口余量</td>
          <td>剩余库存</td>
          <td>国内采购</td>
          <td>损耗量</td>
          <td>余料转出</td>
          <td>用料率</td>
          <td>出口余量</td>
          <td>出口金额</td>
          <td>余量金额</td>
          <td></td>
        </tr>
        <slot v-for="(item, index) in 10">
          <tr :key="index">
            <td height="51" rowspan="2">1</td>
            <td rowspan="2">双面覆铜板/单面铜厚≤0.15MM,精炼铜,有衬背(74102110)</td>
            <td rowspan="2">千克</td>
            <td>2723228.09</td>
            <td>42351.23</td>
            <td></td>
            <td></td>
            <td>42351.23</td>
            <td>1.5551</td>
            <td rowspan="2">1</td>
            <td rowspan="2">单层线路版/空白/(0.008-0.11KG/块)(85340090)</td>
            <td rowspan="2">千克</td>
            <td>3000</td>
            <td></td>
            <td>238205.1</td>
            <td>0</td>
          </tr>
          <tr :key="index+'a'">
            <td>2680876.86</td>
            <td>42351.23</td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>3000</td>
            <td></td>
            <td>238205.1</td>
            <td></td>
          </tr>
        </slot>
      </table>
    </print-page>
  </the-page>
</template>
<script>
import * as api from '@/api/rep/repNptsExecution.js'
import { getNptsInfoByEmlNo, getDictionary, getDataSource, getValueByCode } from '@/api/common.js'
import lodopPrint from '@/utils/lodopPrint'
import oriData from './data.js'
import PrintPage from '@/components/PrintPage'
import ImgPrintExcel from './components/ImgPrintExcel'
import ImgPrintPage from './components/ImgPrintPage'
export default {
  name: 'nptsImgExecution',
  components: {
    ImgPrintExcel,
    ImgPrintPage,
    PrintPage
  },
  data () {
    return {
      oriData,
      activeName: 'detail',
      vrfdedMarkcdList: [],
      isAll: '0', // 显示全部账册
      pagePrintCss: '',
      infoForm: {
        emlNo: '',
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
      emlNoOptions: [],
      tableData: [],
      tableSelection: [],
      onlyEdit: false,
      imgPrintData: {
        emlNo: '', // 手册编号
        copName: '', // 企业名称
        copCode: '', // 企业海关编码
        expCtrtNo: '', // 合同号
        dclTimeStart: '', // 申报开始时间查询条件
        dclTimeEnd: '', // 申报结束时间查询条件
        list: [], // 列表数据
        dclCurrcd: ''
      },
      /* 统计界面字段 */
      countForm: {
        emlNo: '',
        dclTime: []
      },
      countTableData: [], // 料件执行情况表
      fieldFlag: false, // 配置字段弹窗标识
      detailFlag: false, // 明显弹窗标识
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
      printParams: {}, // 打印数据参数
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
    countColumns () {
      let arr = []
      oriData.countTableData.columns.forEach(el => {
        for (let i = 0; i < this.submitFields.length; i++) {
          if (el.prop === this.submitFields[i]) {
            arr.push(el)
            break
          }
        }
      })
      return arr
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
    fetchEmlData: api.getEmlCusImgList,
    fetchCountData: api.conutEmlCusImgList,
    fetchDetailData: api.showInvImgList,
    fetchCloutData: api.showNptsImgExpendList,
    fetchInvData: api.selectInvList,
    getEmlNoList () {
      api.emlNoImgList(this.isAll).then(res => {
        if (res.data.length === 1) {
          this.onlyEdit = true
          this.infoForm.emlNo = res.data[0].id
        } else {
          this.onlyEdit = false
        }
        this.emlNoOptions = res.data
      })
    },
    conutEmlCusExgList () {
      if (!this.infoForm.emlNo) {
        this.$message.error('请先选择手册编号')
        return
      }
      this.countForm.emlNo = this.infoForm.emlNo
      this.countForm.dclTime = this.infoForm.dclTime
      this.fetchCountTableData()
      this.$refs.invTable.query()
      this.$refs.invTable.doLayout()
    },
    resetForm () {
      if (this.emlNoOptions.length > 1) {
        this.infoForm.emlNo = ''
      }
      this.infoForm.isInClude = '0'
      this.infoForm.isShow = '1'
      this.isAll = '0'
      this.infoForm.dclTime = []
      this.infoForm.gdsSeqnos = ''
      this.infoForm.gdsMtno = ''
    },
    // 统计表格获取数据
    fetchCountTableData () {
      api.conutEmlCusImgList(this.countTableParams).then(res => {
        this.printParams = Object.assign({}, this.countTableParams)
        this.countTableData = res.data
        this.pagination.total = res.total
        // 获取手册出口合同号
        getNptsInfoByEmlNo(this.infoForm.emlNo).then(res => {
          if (res.data) {
            this.imgPrintData.expCtrtNo = res.data.expCtrtNo
          }
        })
      })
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
      api.exportNptsImgExpendListExcel(this.cloutTableParams)
    },
    handleExportExcel () {
      const options = {
        title: '料件执行情况表',
        css: this.pagePrintCss,
        content: this.$refs.imgPrintExcel.$el.innerHTML,
        fileName: `料件执行情况表_${Date.now()}.xls`
      }
      lodopPrint.saveToFile(options)
    },
    handlePrint (title = '料件执行情况表', el, showMode = 2, pageSize = true) {
      const pages = this.$refs.imgPrintPage.$el.querySelectorAll('.lodop-print-page__body')
      let content = ''
      pages.forEach(el => {
        content += el.outerHTML
      })
      const LODOP = lodopPrint.initPrint({
        css: this.pagePrintCss,
        title,
        content,
        showMode,
        pageSize,
      })
      // LODOP.PRINT_DESIGN()
      return LODOP.PREVIEW()
    },
    // 数据输出 打印/导出Excel
    exportData (exportType) {
      api.printNptsImgExecution(this.printParams).then(res => {
        if (res.data) {
          if (res.data.length !== 0) {
            this.imgPrintData.list = res.data
            this.imgPrintData.emlNo = this.infoForm.emlNo
            this.imgPrintData.dclTimeStart = this.countTableParams.dclTimeStart
            this.imgPrintData.dclTimeEnd = this.countTableParams.dclTimeEnd
            this.$nextTick(function () {
              if (exportType === 'print') {
                this.handlePrint()
              } else if (exportType === 'exportExcel') {
                this.handleExportExcel()
              }
            })
          } else {
            this.$message('暂无数据')
          }
        }
      })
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
    /* webpackChunkName: "lodopPrintCss" */
    /* webpackMode: "lazy" */
    import('@/styles/dart/prints.scss').then(res => {
      this.pagePrintCss += res.default[0][1]
    })
    this.imgPrintData.copName = this.$store.getters.userInfo.copEnt.entName
    this.imgPrintData.copCode = this.$store.getters.userInfo.copEnt.tradeCode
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

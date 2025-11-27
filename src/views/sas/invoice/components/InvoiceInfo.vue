<template>
  <the-page>
    <div class="info-title">外发加工{{pageOptypeText}}</div>
    <div class="info-box">
      <div class="bill--box">
        <!-- 按钮 -->
        <el-row class="btns-div">
          <el-col :span="12">
            <el-button v-if="pageOptype !== 'view' && activeName === 'head'" type="primary" @click="handleSave" size="mini">暂存</el-button>
            <el-button type="primary" size="mini" @click="goBack">返回</el-button>
          </el-col>
          <el-col :span="12" style="text-align: right">
            <el-button v-if="pageOptype !== 'view'" :disabled="!infoForm.oid" type="primary" @click="handleSubmit"
                       size="mini">申报
            </el-button>
            <el-button type="primary" @click="handlePrint" :disabled="!infoForm.oid" size="mini" icon="el-icon-printer">
              打印
            </el-button>
          </el-col>
        </el-row>
        <el-tabs v-model="activeName" type="border-card">
          <el-tab-pane label="表头" name="head">
            <el-form ref="infoForm" :model="infoForm" :show-message="false" @validate="handleValidate" size="mini"
                     :rules="rules" :disabled="pageOptype === 'view'">
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="seqNoReal" label="预录入统一编号" label-width="160px" prop="seqNoReal">
                    <el-input v-model.trim="infoForm.seqNoReal" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="gcdNo" label="备案表编号" label-width="160px" prop="gcdNo">
                    <x-filter-select :disabled="pageOptype !== 'add'" ref="gcdNo" @change="getDataByGcdNo" size="mini"
                                     hiddenId v-model="infoForm.gcdNo" :list="gcdNoList"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="billNo" label="收发货单编号" label-width="160px" prop="billNo">
                    <el-input v-model.trim="infoForm.billNo" disabled></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfoutOriactNo" label="委托备案编号" label-width="160px" prop="trfoutOriactNo">
                    <el-input v-model.trim="infoForm.trfoutOriactNo" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutPlcCuscd" label="委托地主管海关" label-width="160px" prop="trfoutPlcCuscd">
                    <x-filter-select disabled size="mini" v-model="infoForm.trfoutPlcCuscd"
                                     :list="optionDataSource.codCusCustomsfec"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutEtpsInnerNo" label="企业内部编号" label-width="160px" prop="trfoutEtpsInnerNo">
                    <el-input disabled v-model.trim="infoForm.trfoutEtpsInnerNo"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfoutEtpsno" label="委托方海关编码" label-width="160px" prop="trfoutEtpsno">
                    <el-input disabled v-model.trim="infoForm.trfoutEtpsno"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutEtpsSccd" label="委托方企业社会信用代码" label-width="160px" prop="trfoutEtpsSccd">
                    <el-input disabled v-model.trim="infoForm.trfoutEtpsSccd"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutEtpsNm" label="委托方企业名称" label-width="160px" prop="trfoutEtpsNm">
                    <el-input disabled v-model.trim="infoForm.trfoutEtpsNm"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfinEtpsno" label="承揽者海关编码" label-width="160px" prop="trfinEtpsno">
                    <el-input disabled v-model.trim="infoForm.trfinEtpsno"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfinEtpsSccd" label="承揽者社会信用代码" label-width="160px" prop="trfinEtpsSccd">
                    <el-input disabled v-model.trim="infoForm.trfinEtpsSccd"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfinEtpsNm" label="承揽者名称" label-width="160px" prop="trfinEtpsNm">
                    <el-input disabled v-model.trim="infoForm.trfinEtpsNm"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="plsCuscd" label="主管海关" label-width="160px" prop="plsCuscd">
                    <x-filter-select disabled size="mini" v-model="infoForm.plsCuscd"
                                     :list="optionDataSource.codCusCustomsfec"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="inputDate" label="录入日期" label-width="160px" prop="inputDate">
                    <el-date-picker
                      v-model="infoForm.inputDate"
                      :editable="true"
                      value-format="yyyy-MM-dd"
                      type="date"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutDclTime" label="申报日期" label-width="160px" prop="trfoutDclTime">
                    <el-date-picker
                      v-model="infoForm.trfoutDclTime"
                      :editable="true"
                      value-format="yyyy-MM-dd"
                      type="date"
                      disabled
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="billTypecd" label="收发货类型" label-width="160px" prop="billTypecd">
                    <el-select v-model.trim="infoForm.billTypecd" disabled>
                      <el-option label="收货" value="S"></el-option>
                      <el-option label="发货" value="F"></el-option>
                      <el-option label="撤销" value="C"></el-option>
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="billDecEr" label="收发货申报人" label-width="160px" prop="billDecEr">
                    <el-input type="text" v-model.trim="infoForm.billDecEr" :maxlength="20"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="revSndTime" label="实际收货（发货）日期" label-width="160px" prop="revSndTime">
                    <el-date-picker
                      v-model="infoForm.revSndTime"
                      :editable="true"
                      value-format="yyyy-MM-dd"
                      type="date"
                    >
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfoutDclEtpsno" label="申报单位编码" label-width="160px" prop="trfoutDclEtpsno">
                    <el-input v-model.trim="infoForm.trfoutDclEtpsno" :maxlength="10"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutDclEtpsSccd" label="申报单位社会信用代码" label-width="160px" prop="trfoutDclEtpsSccd">
                    <el-input v-model.trim="infoForm.trfoutDclEtpsSccd" :maxlength="18"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutDclEtpsNm" label="申报单位名称" label-width="160px" prop="trfoutDclEtpsNm">
                    <el-input v-model.trim="infoForm.trfoutDclEtpsNm" :maxlength="512"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="inputCopNo" label="录入单位编码" label-width="160px" prop="inputCopNo">
                    <el-input v-model.trim="infoForm.inputCopNo" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="inputEtpsSccd" label="录入单位社会信用代码" label-width="160px" prop="inputEtpsSccd">
                    <el-input v-model.trim="infoForm.inputEtpsSccd" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="inputEtpsNm" label="录入单位名称" label-width="160px" prop="inputEtpsNm">
                    <el-input v-model.trim="infoForm.inputEtpsNm" disabled></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="finiQty" label="已申报数量" label-width="160px" prop="finiQty">
                    <el-input v-model.number="infoForm.finiQty" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="16">
                  <el-form-item ref="rmk" label="备注" label-width="160px" prop="rmk">
                    <el-input v-model.trim="infoForm.rmk" :maxlength="255"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </el-tab-pane>
          <el-tab-pane label="表体" name="body" :disabled="!infoForm.oid">
            <el-form ref="bodyForm" :model="bodyForm" :show-message="false" @validate="handleValidate" size="mini"
                     :rules="bodyRules" :disabled="bodyOptype === 'view'">
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="gdsSeqno" label="商品序号" label-width="100px" prop="gdsSeqno">
                    <el-input v-model.trim="bodyForm.gdsSeqno" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="oriactGdsSeqno" style="height: 26px;" label="备案序号" label-width="130px"
                                prop="oriactGdsSeqno">
                    <x-filter-select @change="getSelectByEmlNoAndGdsSeqno" size="mini" v-model="bodyForm.oriactGdsSeqno"
                                     :list="oriactGdsSeqnoList"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="gdecd" label="商品编码" label-width="140px" prop="gdecd">
                    <el-input v-model.trim="bodyForm.gdecd" disabled></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="16">
                  <el-form-item ref="gdsNm" label="商品名称" label-width="100px" prop="gdsNm">
                    <el-input v-model.trim="bodyForm.gdsNm" :maxlength="255"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item style="height: 26px;" ref="dclUnitcd" label="申报计量单位" label-width="140px"
                                prop="dclUnitcd">
                    <x-filter-select size="mini" v-model="bodyForm.dclUnitcd" :list="optionDataSource.codCusUnit"
                                     disabled></x-filter-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="dclCurr" style="height: 26px;" label="币制" label-width="100px" prop="dclCurr">
                    <x-filter-select size="mini" v-model.trim="bodyForm.dclCurr" placeholder=""
                                     :list="optionDataSource.codCusCurr"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="dclQty" label="外发/收回货物数量" label-width="130px" prop="dclQty">
                    <el-input v-model.trim="bodyForm.dclQty"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="dclAmt" label="外发/收回货物金额" label-width="140px" prop="dclAmt">
                    <el-input v-model.trim="bodyForm.dclAmt"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="syQty" label="可申报数量" label-width="100px" prop="syQty">
                    <el-input v-model.trim="bodyForm.syQty" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="16">
                  <el-form-item ref="rmk" label="备注" label-width="130px" prop="rmk">
                    <el-input v-model.trim="bodyForm.rmk" :maxlength="255"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
            <table-card
              style="margin-top: 15px;"
              ref="bodyTableCard"
              class="noBox"
              border
              v-model="list"
              height="auto"
              row-class-name="text-center"
              header-cell-class-name="text-center"
              :btnGroup="btnGroupStr"
              noAutoLoad
              :paginationParam="paginationParam"
              :columns="oriData.tableData.bodyColumns"
              :extraBtns="bodyBtnGroup"
              :getList="bodyFetchData"
              :deleteList="bodyDeleteData"
              :extraParam="extraParam"
              @currentChange="handleCurrentChange"
              @currentChangeBefore="handleChangeBefore"
              @extraBtnAction="handleToolBtnClick">
            </table-card>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </the-page>
</template>
<script>
import * as api from '@/api/sas/invoice'
import * as common from '@/api/common'
import { getData, getPullDown } from '@/api/sas/sasApply'
import oriData from './data.js'

const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
export default {
  name: '',
  components: {},
  props: {
    billTypecd: {
      type: String,
      default: ''
    },
    docType: {
      type: String,
      default: ''
    },
    oid: { // 数据主键
      type: String,
      default: ''
    },
    optype: {// 页面类型（新增:add，修改:edit，查阅:view，变更:change）
      type: String,
      default: 'view'
    },
    tabType: {// tab类型（预录入:Bsc，正式:CusBsc，历史:HisBsc）
      type: String,
      default: 'Bsc'
    },
    retChannel: { // 回执状态（用于“退单”数据申报提醒）
      type: String,
      default: ''
    }
  },
  data () {
    // 校验外发/收回货物数量
    const ckDclQty = (rule, value, callback) => {
      if (this.docType === 'A1304') {
        if (value > this.bodyForm.syQty) {
          callback(new Error('不能超过可申报数量'))
        } else {
          callback()
        }
      } else {
        callback()
      }
    }
    return {
      oriData,
      bodyOptype: '', // 表体类型（新增，修改，查阅，变更）
      areaCode: '', // 企业主管海关
      activeName: 'head',
      tableNames: 'codCusCustomsfec,codCusCurr,codCusUnit',
      dictionaryValue: 'DCL_TYPE',
      optionDataSource: {},
      optionDictionary: {},
      oriactGdsSeqnoList: [], // 表体备案序号下拉数据
      extraParam: {
        seqNo: '',
        tabType: 'Bsc'
      },
      // bodyBtnGroup: [],
      gcdNoList: [],
      infoForm: {
        seqNo: '',
        seqNoReal: '',
        docType: '',
        gcdNo: '',
        billNo: '',
        trfoutOriactNo: '',
        trfoutPlcCuscd: '',
        trfoutEtpsInnerNo: '',
        trfoutEtpsno: '',
        trfoutDclEtpsNo: '',
        trfoutEtpsSccd: '',
        trfoutEtpsNm: '',
        trfinEtpsno: '',
        trfinEtpsSccd: '',
        trfinEtpsNm: '',
        plsCuscd: '',
        inputDate: '',
        trfoutDclTime: '',
        billTypecd: '',
        billDecEr: '',
        revSndTime: '',
        trfoutDclEtpsno: '',
        trfoutDclEtpsSccd: '',
        trfoutDclEtpsNm: '',
        inputCopNo: '',
        inputEtpsSccd: '',
        inputEtpsNm: '',
        finiQty: '',
        rmk: '',
        oid: ''
      },
      list: [],
      bodyForm: {
        oid: '',
        gdsSeqno: '',
        oriactGdsSeqno: '',
        gdecd: '',
        gdsNm: '',
        dclUnitcd: '',
        dclCurr: '',
        dclQty: '',
        dclAmt: '',
        syQty: '',
        rmk: ''
      },
      bodyFormBak: {}, // 表体备份对比数据
      rules: {
        seqNoReal: [],
        billNo: [],
        revSndTime: [noEmpty],
        gcdNo: [noEmpty],
        trfoutOriactNo: [noEmpty],
        trfoutPlcCuscd: [noEmpty],
        trfoutEtpsInnerNo: [noEmpty],
        trfoutEtpsno: [noEmpty],
        trfoutEtpsNm: [noEmpty],
        trfinEtpsNm: [noEmpty],
        plcCuscd: [noEmpty],
        billDecEr: [noEmpty],
        trfoutDclEtpsno: [noEmpty],
        trfoutDclEtpsNm: [noEmpty],
        inputCopNo: [noEmpty],
        inputEtpsNm: [noEmpty],
      },
      bodyRules: {
        gdsSeqno: [noEmpty],
        gdsNm: [noEmpty],
        dclUnitcd: [noEmpty],
        dclCurr: [noEmpty],
        dclQty: [noEmpty, { validator: this.$utils.ckDec19N5, trigger: 'blur' }, {
          validator: ckDclQty,
          trigger: 'blur'
        }],
        dclAmt: [noEmpty, { validator: this.$utils.ckDec19N5, trigger: 'blur' }],
        syQty: []
      },
      paginationParam: {
        'sort': '',
        'sortOrder': '',
        'pageSizes': [10, 20, 30, 40],
        'pageSize': 40,
        'pageNum': 1,
        'total': 0
      }
    }
  },
  computed: {
    pageOptypeText: function () {
      let billTypecdTxt = this.billTypecd === 'F' ? '发货单' : '收货单'
      switch (this.pageOptype) {
        case 'add':
          billTypecdTxt += '-新增'
          break
        case 'edit':
          billTypecdTxt += '-修改'
          break
        case 'view':
          billTypecdTxt += '-查阅'
          break
        case 'change':
          billTypecdTxt += '-变更'
          break
      }
      return billTypecdTxt
    },
    btnGroupStr: function () {
      let str = 'refresh,delete'
      if (this.pageOptype === 'view') {
        str = 'refresh'
      }
      return str
    },
    bodyBtnGroup: function () {
      let isView = this.bodyOptype === 'view'
      let btnArr = [
        { key: 'BodyAdd', label: '新增', type: 'primary', icon: 'el-icon-plus' },
        { key: 'BodyEdit', label: '修改', type: 'primary', icon: 'el-icon-edit', disabled: !isView },
        { key: 'BodySave', label: '保存', type: 'primary', disabled: isView }
      ]
      if (this.pageOptype === 'view') {
        btnArr = []
      }
      return btnArr
    },
    bodyInfoHasChange: function () {
      let flag = false
      if (this.bodyOptype === 'view') {
        return flag
      }
      for (let key in this.bodyForm) {
        if (key !== 'oid') {
          if (this.bodyForm[key] !== this.bodyFormBak[key]) {
            flag = true
            break
          }
        }
      }
      return flag
    }
  },
  watch: {
    activeName: function (v) {
      this.$nextTick(function () {
        if (v === 'body') {
          this.extraParam.tabType = this.tabType
          this.getBodyTableData()
          if (this.oriactGdsSeqnoList.length === 0) {
            if (this.billTypecd === 'F') {
              if (this.docType === 'A1303') {
                common.getSelectErpGoodsTenByGdsSeqnoList().then(res => {
                  if (res.data) {
                    this.oriactGdsSeqnoList = res.data
                  }
                })
              } else if (this.docType === 'A1304') {
                common.getSelectNptsEmlCusBscByGdsSeqnoList(this.infoForm.trfoutOriactNo).then(res => {
                  if (res.data) {
                    this.oriactGdsSeqnoList = res.data
                  }
                })
              }
            } else {
              api.geSelectSasInvoiceCusBscByOriactGdsSeqnoList(this.infoForm.gcdNo).then(res => {
                if (res.data) {
                  this.oriactGdsSeqnoList = res.data
                }
              })
            }
          }
        }
      })
    },
    'infoForm.seqNo': function (v) {
      this.extraParam.seqNo = v
    },
    list: function (v) {
      if (v.length === 0) { // 无数据时默认新增
        this.clearBodyForm()
      } else { // 列表加载数据默认查阅第一条
        for (let key in this.bodyForm) {
          this.bodyForm[key] = v[0][key]
        }
        this.bodyOptype = 'view'
        this.bodyFormBak = Object.assign({}, this.bodyForm)
      }
    }
  },
  methods: {
    // 初始化参数
    initParams () {
      this.infoForm.billTypecd = this.billTypecd
      this.infoForm.oid = this.oid
      this.pageOptype = this.optype
      this.infoForm.docType = this.docType
      this.infoForm.inputDate = this.$utils.dateFormat(Date.now(), 'yyyy-MM-dd')
      this.infoForm.revSndTime = this.$utils.dateFormat(Date.now(), 'yyyy-MM-dd')
      this.infoForm.trfoutDclTime = this.$utils.dateFormat(Date.now(), 'yyyy-MM-dd')
      this.extraParam.tabType = this.tabType === 'Bsc' ? '' : this.tabType
      this.infoForm.billDecEr = this.$store.getters.userInfo.copEnt.entName
      this.areaCode = this.$store.getters.userInfo.areaCode
      if (this.billTypecd === 'F') {
        this.rules.seqNoReal.push(noEmpty)
        this.rules.billNo.push(noEmpty)
      }
      // 账册可申报数量为空 不做控制,手册必填
      if (this.docType === 'A1304') {
        this.bodyRules.syQty.push(noEmpty)
      }
    },
    setDefalut () {
      // 生成企业内部编号
      common.getBillCode(this.areaCode, this.docType, 'copNo').then(res => {
        this.infoForm.trfoutEtpsInnerNo = res.data
      })
    },
    // 初始化下拉
    initDropdown () {
      common.getDataSource(this.tableNames).then(res => {
        this.optionDataSource = res.data
      })
      // 获取备案表下拉数据
      let _docType = this.docType === 'A1304' ? 'A1302' : 'A1301'
      getPullDown(_docType).then(res => {
        if (res.data) {
          this.gcdNoList = res.data
        }
      })
    },
    // 通过备案表编号获取相关信息
    getDataByGcdNo (v) {
      if (v) {
        const nowDate = new Date()
        this.infoForm.billNo = v + this.billTypecd + nowDate.getMinutes() + nowDate.getSeconds()
      } else {
        this.infoForm.billNo = ''
        return
      }
      getData(v).then(res => {
        if (res.data) {
          const data = res.data
          this.infoForm.seqNoReal = data.seqNoReal
          this.infoForm.trfoutOriactNo = data.trfoutOriactNo
          this.infoForm.trfoutPlcCuscd = data.trfoutPlcCuscd
          this.infoForm.trfoutEtpsno = data.trfoutEtpsno
          this.infoForm.trfoutEtpsSccd = data.trfoutEtpsSccd
          this.infoForm.trfoutEtpsNm = data.trfoutEtpsNm
          this.infoForm.trfinEtpsno = data.trfinEtpsno
          this.infoForm.trfinEtpsSccd = data.trfinEtpsSccd
          this.infoForm.trfinEtpsNm = data.trfinEtpsNm
          this.infoForm.plsCuscd = data.trfoutPlcCuscd
          this.infoForm.trfoutDclEtpsno = data.trfoutDclEtpsno
          this.infoForm.trfoutDclEtpsSccd = data.trfoutDclEtpsSccd
          this.infoForm.trfoutDclEtpsNm = data.trfoutDclEtpsNm
          this.infoForm.inputCopNo = data.inputCopNo
          this.infoForm.inputEtpsSccd = data.inputEtpsSccd
          this.infoForm.inputEtpsNm = data.inputCopName
        }
      })
    },
    // 获取表单数据
    initFormData () {
      api.viewInvoiceBscList(this.oid, this.tabType).then(res => {
        if (res.data) {
          for (let key in this.infoForm) {
            this.infoForm[key] = res.data[key]
          }
          // 获取表体数据避免申报检查无数据
          this.extraParam.seqNo = this.infoForm.seqNo
          this.extraParam.tabType = this.tabType
          api.getInvoiceDtList(this.extraParam).then(res => {
            this.list = res.data
          })
        }
      })
    },
    bodyFetchData: api.getInvoiceDtList,
    bodyDeleteData: api.deleteInvoiceDtList,
    initFormByData (data) {
      if (data) {
        for (let key in this.infoForm) {
          this.infoForm[key] = data[key]
        }
        this.$refs.infoForm.clearValidate()
      } else {
        this.$message.error('数据异常')
      }
    },
    // 暂存事件
    handleSave () {
      this.$refs.infoForm.validate((valid, errorFiled) => {
        if (valid) {
          if (this.infoForm.oid) {
            api.updateInvoiceBscList(this.infoForm).then(res => {
              this.$message({
                type: 'success',
                message: '暂存成功'
              })
              this.initFormByData(res.data)
            })
          } else {
            common.getBillCode(this.areaCode, this.docType, 'seqNo').then(res => {
              if (res.data) {
                this.infoForm.seqNo = res.data
                api.addInvoiceBscList(this.infoForm).then(res => {
                  this.$message({
                    type: 'success',
                    message: '暂存成功'
                  })
                  this.pageOptype = 'edit'
                  this.initFormByData(res.data)
                })
              }
            })
          }
        }
      })
    },
    // 申报事件
    handleSubmit () {
      if (this.list.length === 0) {
        this.$message.warning('请添加至少一条商品数据！')
        return
      }
      this.$refs.infoForm.validate((valid, errorFiled) => {
        if (valid) {
          const isTd = this.retChannel ? (this.retChannel.indexOf('退单') > -1) : false
          if (isTd) {
            this.$confirm('该单据之前被退过单，请先至单一窗口删除该单后再重新申报，直接申报可能会造成企业端数据和单一窗口不一致，请确认是否继续？确认则继续申报操作，否则不处理', '提示', { type: 'warning' }).then(() => {
              // 申报前检查
              api.declareCheck(this.infoForm.billNo).then(res => {
                if (res.code === 1) {
                  this.declare()
                } else if (res.code === 9998) {
                  let message = res.message + '<b>是否继续申报？</b>'
                  this.$confirm(`<span>${message}</span>`, {
                    confirmButtonText: '是',
                    cancelButtonText: '否',
                    dangerouslyUseHTMLString: true,
                    type: 'warning'
                  }).then(() => {
                    this.declare(true)
                  }).catch(() => {
                    this.$message('已取消申报')
                  })
                }
              })
            })
          } else {
            // 申报前检查
            api.declareCheck(this.infoForm.billNo).then(res => {
              if (res.code === 1) {
                this.declare()
              } else if (res.code === 9998) {
                let message = res.message + '<b>是否继续申报？</b>'
                this.$confirm(`<span>${message}</span>`, {
                  confirmButtonText: '是',
                  cancelButtonText: '否',
                  dangerouslyUseHTMLString: true,
                  type: 'warning'
                }).then(() => {
                  this.declare(true)
                }).catch(() => {
                  this.$message('已取消申报')
                })
              }
            })
          }
        }
      })
    },
    declare (noConfirm) {
      if (noConfirm) {
        api.declare(this.infoForm).then(res => {
          this.$message({
            type: 'success',
            message: '申报成功'
          })
          this.goBack()
        })
      } else {
        this.$confirm('是否确认申报？', '提示').then(() => {
          api.declare(this.infoForm).then(res => {
            this.$message({
              type: 'success',
              message: '申报成功'
            })
            this.goBack()
          })
        }).catch(() => {
        })
      }
    },
    // 打印事件
    handlePrint () {
      const tabObj = {
        Bsc: '1',
        CusBsc: '2',
        HisBsc: '3'
      }
      api.exportInvoiceList(this.infoForm.oid, tabObj[this.tabType])
    },
    // 获取表体数据
    getBodyTableData () {
      this.$refs.bodyTableCard.query()
    },
    // 表体查阅
    handleCurrentChange (row) {
      if (row.oid) {
        const tabKey = this.tabType === 'Bsc' ? '' : this.tabType.replace('Bsc', '')
        api.viewInvoiceDtList(row.oid, tabKey).then(res => {
          if (res.data) {
            for (let key in this.bodyForm) {
              this.bodyForm[key] = res.data[key]
            }
          }
        })
      }
    },
    // 获取商品序号
    getMaxGdsSeqno () {
      api.getMaxGdsSeqno(this.infoForm.seqNo).then(res => {
        if (res.data) {
          this.bodyForm.gdsSeqno = res.data
          this.bodyFormBak.gdsSeqno = res.data
        }
      })
    },
    // 根据备案序号 获取相关数据
    getSelectByEmlNoAndGdsSeqno (v) {
      if (!v) {
        return
      }
      if (this.docType === 'A1304') {
        api.getSelectByEmlNoAndGdsSeqno(this.infoForm.trfoutOriactNo, this.bodyForm.oriactGdsSeqno).then(res => {
          if (res.data) {
            // 获取可申报数量
            let _params1 = this.billTypecd === 'F' ? this.infoForm.trfoutOriactNo : this.infoForm.gcdNo
            api.getSelectSasInvoiceBscDclQty(_params1, this.bodyForm.oriactGdsSeqno, this.infoForm.seqNo, this.billTypecd, this.bodyForm.oid).then(resPonse => {
              if (resPonse.data !== null && resPonse.data !== undefined) {
                const _data = res.data
                _data.syQty = resPonse.data
                _data.dclQty = resPonse.data
                this.setDataByOriactGdsSeqno(_data)
              }
            })
          }
        })
      } else if (this.docType === 'A1303') {
        api.getSelectByGMarkAndGdsSeqno(this.bodyForm.oriactGdsSeqno).then(res => {
          if (res.data) {
            this.setDataByOriactGdsSeqno(res.data)
          }
        })
      }
    },
    // 设置备案序号关联信息
    setDataByOriactGdsSeqno (data) {
      if (data) {
        this.bodyForm.gdecd = data.gdecd
        this.bodyForm.gdsNm = data.gdsNm
        this.bodyForm.dclUnitcd = data.dclUnitcd
        this.bodyForm.dclCurr = data.dclCurrcd
        this.bodyForm.dclQty = data.dclQty
        this.bodyForm.syQty = data.syQty
        if (data.dclUprcAmt && this.bodyForm.dclQty) {
          this.bodyForm.dclAmt = data.dclUprcAmt * this.bodyForm.dclQty
        }
      }
    },
    // 表体新增
    handleBodyAdd () {
      if (this.bodyInfoHasChange) {
        this.$confirm('是否保存已编辑数据？', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        }).then(() => {
          this.handleBodySave()
        }).catch(() => {
          this.clearBodyForm()
        })
      } else {
        this.clearBodyForm()
      }
    },
    // 新增清空表体表单
    clearBodyForm () {
      this.bodyOptype = 'add'
      for (let key in this.bodyForm) {
        this.bodyForm[key] = ''
      }
      this.bodyFormBak = Object.assign({}, this.bodyForm)
      this.getMaxGdsSeqno()
    },
    // 表体修改
    handleBodyEdit () {
      this.bodyOptype = 'edit'
      // 重新获取可申报数量
      let _params1 = this.billTypecd === 'F' ? this.infoForm.trfoutOriactNo : this.infoForm.gcdNo
      api.getSelectSasInvoiceBscDclQty(_params1, this.bodyForm.oriactGdsSeqno, this.infoForm.seqNo, this.billTypecd, this.bodyForm.oid).then(resPonse => {
        if (resPonse.data !== null && resPonse.data !== undefined) {
          this.bodyForm.syQty = resPonse.data
        }
      })
    },
    // 表体保存
    handleBodySave () {
      this.$refs.bodyForm.validate((valid, errorFiled) => {
        if (valid) {
          let extraFormParams = {
            seqNo: this.infoForm.seqNo,
            seqNoReal: this.infoForm.seqNoReal,
          }
          let params = {
            ...extraFormParams,
            ...this.bodyForm
          }
          if (this.bodyOptype === 'add') {
            api.addInvoiceDtList(params).then(res => {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.bodyOptype = 'view'
              this.getBodyTableData()
            })
          } else if (this.bodyOptype === 'edit') {
            api.updateInvoiceDtList(params).then(res => {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.bodyOptype = 'view'
              this.getBodyTableData()
            })
          }
        }
      })
    },
    // 列表选中行变化监听
    handleChangeBefore (row, next, oldRow) {
      let _this = this
      if (_this.bodyInfoHasChange && oldRow) {
        _this.$confirm('数据有修改, 是否保存?', '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        }).then(() => {
          _this.handleBodySave()
        }).catch(() => {
          this.bodyOptype = 'view'
          next()
        })
      } else {
        this.bodyOptype = 'view'
        next()
      }
    },
    handleToolBtnClick (key) {
      this['handle' + key]()
    },
    handleValidate (prop, isValid, errMsg) {
      this.$utils.setValidateTip(prop, isValid, errMsg, this.$refs[prop].$el)
    },
    // 返回
    goBack () {
      this.$emit('handleInfoBack')
    },
  },
  created () {
    this.initParams()
  },
  mounted () {
    this.$nextTick(function () {
      if (this.pageOptype === 'add') {
        this.setDefalut()
      }
      this.initDropdown()
      if (this.oid && this.pageOptype !== 'add') {
        this.initFormData()
      }
    })
  }
}
</script>
<style lang="scss" scoped>
.info-box {
  background-color: #fff;
  padding: 15px;
  margin: 0 auto;
  min-height: 100%;
  border: 1px solid #ccc;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.12), 0 0 3px 0 rgba(0, 0, 0, 0.04);
  .btn-group {
    padding-bottom: 10px;
  }
  .info-title {
    padding-bottom: 10px;
  }
  .error-tip {
    background-color: #F56C6C;
    color: #fff;
    font-size: 12px;
    line-height: 22px;
    padding: 5px 10px;
    min-width: 12px;
    max-width: 100px;
    position: absolute;
    top: 30px;
  }
}
.btns-div {
  padding-bottom: 10px;
}
.info-title {
  background-color: #fff;
  padding: 12px 15px;
  font-size: 15px;
  border: 1px solid #ccc;
  border-bottom: none;
}
</style>

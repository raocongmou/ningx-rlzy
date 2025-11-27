<template>
  <the-page>
    <div class="info-title">外发加工申请表 - {{pageOptypeText}}</div>
    <div class="info-box">
      <!-- 按钮 -->
      <el-row class="btns-div">
        <el-col :span="12">
          <el-button type="success" @click="handleSave" v-if="pageOptype !== 'view' && activeTabName !== 'fileTab'"
            size="mini">暂存</el-button>
          <el-button icon="el-icon-back" size="mini" @click="goBack">返回</el-button>
        </el-col>
        <el-col :span="12" style="text-align: right">
          <el-button type="success" :disabled="!this.infoForm.oid" @click="handleSubmit" v-if="pageOptype !== 'view'"
            size="mini">申报
          </el-button>
          <el-button type="primary" @click="handlePrint" v-if="pageOptype !== 'add'" size="mini" icon="el-icon-printer">
            打印
          </el-button>
        </el-col>
      </el-row>
      <el-tabs type="border-card" v-model="activeTabName">
        <el-tab-pane name="headTab" label="表头信息">
          <div class="bill--box">
            <el-form ref="infoForm" :model="infoForm" :show-message="false" @validate="handleValidate" size="mini"
              :rules="rules" :disabled="pageOptype === 'view'">
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="seqNoReal" label="预录入统一编号" label-width="160px" prop="seqNoReal">
                    <el-input v-model.trim="infoForm.seqNoReal" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="gcdNo" label="外发加工申报表编号" label-width="160px" prop="gcdNo">
                    <el-input v-model.trim="infoForm.gcdNo" :disabled="pageOptype !== 'change'"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="chgTmsCnt" label="变更次数" label-width="160px" prop="chgTmsCnt">
                    <el-input v-model.number="infoForm.chgTmsCnt" disabled></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfoutOriactNo" label="委托方底账编号" label-width="160px" prop="trfoutOriactNo">
                    <x-filter-select @change="handleTrfoutOriactNoChange" size="mini" v-model="infoForm.trfoutOriactNo"
                      :list="emlNoList"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutPlcCuscd" label="委托地主管海关" label-width="160px" prop="trfoutPlcCuscd">
                    <x-filter-select size="mini" v-model="infoForm.trfoutPlcCuscd"
                      :list="optionDataSource.codCusCustomsfec" disabled></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutEtpsInnerNo" label="企业内部编号" label-width="160px" prop="trfoutEtpsInnerNo">
                    <el-input v-model.trim="infoForm.trfoutEtpsInnerNo" :disabled="innerNodisabled"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfoutEtpsno" label="委托方海关编码" label-width="160px" prop="trfoutEtpsno">
                    <el-input v-model.trim="infoForm.trfoutEtpsno" :maxlength="10" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="decDocNo" label="委托方企业社会信用代码" label-width="160px" prop="trfoutEtpsSccd">
                    <el-input v-model.trim="infoForm.trfoutEtpsSccd" :maxlength="18" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutEtpsNm" label="委托方企业名称" label-width="160px" prop="decDocNo">
                    <el-input v-model.trim="infoForm.trfoutEtpsNm" disabled></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfoutDclEtpsno" label="申报单位编码" label-width="160px" prop="trfoutDclEtpsno">
                    <el-input @blur="handleCopNoBlur('trfoutDclEtpsno')" v-model.trim="infoForm.trfoutDclEtpsno"
                      :maxlength="10"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutDclEtpsSccd" label="申报单位社会信用代码" label-width="160px" prop="trfoutDclEtpsSccd">
                    <el-input v-model.trim="infoForm.trfoutDclEtpsSccd" :maxlength="18"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutDclEtpsNm" label="申报单位名称" label-width="160px" prop="trfoutDclEtpsNm">
                    <el-input v-model.trim="infoForm.trfoutDclEtpsNm"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfoutEtpsConcErName" label="委托法人/电话" label-width="160px"
                    prop="trfoutEtpsConcErName">
                    <el-input v-model.trim="infoForm.trfoutEtpsConcErName" :maxlength="255"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutEtpsLinkErName" label="委托方联系人/电话" label-width="160px"
                    prop="trfoutEtpsLinkErName">
                    <el-input v-model.trim="infoForm.trfoutEtpsLinkErName" :maxlength="255"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutDclConcErName" label="委托方申报人/电话" label-width="160px"
                    prop="trfoutDclConcErName">
                    <el-input v-model.trim="infoForm.trfoutDclConcErName" :maxlength="255"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfoutDstcd" label="委托方地区代码" label-width="160px" prop="trfoutDstcd">
                    <x-filter-select size="mini" v-model="infoForm.trfoutDstcd"
                      :list="optionDataSource.codCusDistrictrel"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfoutCtrtNo" label="委托加工合同号" label-width="160px" prop="trfoutCtrtNo">
                    <el-input v-model.trim="infoForm.trfoutCtrtNo" :maxlength="255"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="dclTime" label="申报日期" label-width="160px" prop="dclTime">
                    <el-date-picker v-model="infoForm.dclTime" :editable="true" value-format="yyyy-MM-dd" type="date"
                      disabled>
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfinEtpsno" label="承揽者海关编码" label-width="160px" prop="trfinEtpsno">
                    <el-input @blur="handleCopNoBlur('trfinEtpsno')" v-model.trim="infoForm.trfinEtpsno"
                      :maxlength="10"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfinPlcCuscd" label="承揽者所在地主管海关" label-width="160px" prop="trfinPlcCuscd">
                    <x-filter-select size="mini" v-model="infoForm.trfinPlcCuscd"
                      :list="optionDataSource.codCusCustomsfec"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="trfinDstcd" label="承揽者所在地地区代码" label-width="160px" prop="trfinDstcd">
                    <x-filter-select size="mini" v-model="infoForm.trfinDstcd"
                      :list="optionDataSource.codCusDistrictrel"></x-filter-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfinEtpsSccd" label="承揽者社会信用代码" label-width="160px" prop="trfinEtpsSccd">
                    <el-input v-model.trim="infoForm.trfinEtpsSccd" :maxlength="18"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="16">
                  <el-form-item ref="trfinEtpsNm" label="承揽者名称" label-width="160px" prop="trfinEtpsNm">
                    <el-input v-model.trim="infoForm.trfinEtpsNm"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="trfinEtpsConcNameTel" label="承揽者法人/电话" label-width="160px"
                    prop="trfinEtpsConcNameTel">
                    <el-input v-model.trim="infoForm.trfinEtpsConcNameTel" :maxlength="255"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="16">
                  <el-form-item ref="contrEtpsConcErName" label="承揽者联系人/电话" label-width="160px"
                    prop="contrEtpsConcErName">
                    <el-input v-model.trim="infoForm.contrEtpsConcErName" :maxlength="255"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="validDate" label="外发申报表有效期" label-width="160px" prop="validDate">
                    <el-date-picker v-model="infoForm.validDate" :editable="true" value-format="yyyy-MM-dd" type="date"
                      :picker-options="pickerOptions">
                    </el-date-picker>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="allTrfoutMarkcd" label="全工序外发标志" label-width="160px" prop="allTrfoutMarkcd">
                    <x-filter-select size="mini" v-model="infoForm.allTrfoutMarkcd"
                      :list="optionDictionary.WHETHER_SIGN"></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="inputDate" label="录入日期" label-width="160px" prop="inputDate">
                    <el-date-picker v-model.trim="infoForm.inputDate" :editable="true" disabled
                      value-format="yyyy-MM-dd" type="date">
                    </el-date-picker>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="levyBlAmt" label="外发申报金额(人民币)" label-width="160px" prop="levyBlAmt">
                    <el-input v-model.trim="infoForm.levyBlAmt"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="actTrfinAmt" label="实际发货总金额(人民币)" label-width="160px" prop="actTrfinAmt">
                    <el-input v-model.number="infoForm.actTrfinAmt" disabled></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="actTrfoutAmt" label="实际收货总金额(人民币)" label-width="160px" prop="actTrfoutAmt">
                    <el-input v-model.number="infoForm.actTrfoutAmt" disabled></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item ref="trfoutGoods" label="外发主要货物" label-width="160px" prop="trfoutGoods">
                    <el-input v-model.trim="infoForm.trfoutGoods" :maxlength="512"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item ref="trfinGoods" label="收回主要货物" label-width="160px" prop="trfinGoods">
                    <el-input v-model.trim="infoForm.trfinGoods" :maxlength="512"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="inputCopNo" label="录入单位编码" label-width="160px" prop="inputCopNo">
                    <el-input @blur="handleCopNoBlur('inputCopNo')" v-model.trim="infoForm.inputCopNo" :maxlength="10">
                    </el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="inputEtpsSccd" label="录入单位社会信用代码" label-width="160px" prop="inputEtpsSccd">
                    <el-input v-model.trim="infoForm.inputEtpsSccd" :maxlength="18"></el-input>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item ref="inputCopName" label="录入单位名称" label-width="160px" prop="inputCopName">
                    <el-input v-model.trim="infoForm.inputCopName" :maxlength="512"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="8">
                  <el-form-item ref="dclTypecd" label="申报类型" label-width="160px" prop="dclTypecd">
                    <x-filter-select size="mini" v-model="infoForm.dclTypecd" :list="optionDictionary.DCL_TYPE"
                      disabled></x-filter-select>
                  </el-form-item>
                </el-col>
                <el-col :span="16">
                  <el-form-item ref="actlvyAmt" label="已征收保证金标志" label-width="160px" prop="actlvyAmt">
                    <x-filter-select size="mini" v-model="infoForm.actlvyAmt" :list="optionDictionary.WHETHER_SIGN">
                    </x-filter-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="24">
                  <el-form-item ref="rmk" label="备注" label-width="160px" prop="rmk">
                    <el-input v-model.trim="infoForm.rmk" :maxlength="255"></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </el-tab-pane>
        <el-tab-pane name="fileTab" v-if="infoForm.oid" label="随附单证">
          <file-tab ref="fileTab" :chgTmsCnt="infoForm.chgTmsCnt" :seqNo="infoForm.seqNo" :optype="optype"
            :tabType="tabType"></file-tab>
        </el-tab-pane>
      </el-tabs>
    </div>
  </the-page>
</template>
<script>
  import * as api from '@/api/sas/sasApply'
  import * as common from '@/api/common'
  import fileTab from './components/fileTab'

  const noEmpty = { required: true, message: '此项不能为空', trigger: 'blur' }
  export default {
    name: '',
    components: {
      fileTab
    },
    data() {
      const cklevyBlAmtOthers = (rule, value, callback) => {
        if (value) {
          if (this.pageOptype === 'change' && (this.infoForm.actTrfinAmt || this.infoForm.actTrfoutAmt)) {
            if (value < this.infoForm.actTrfinAmt || value < this.infoForm.actTrfoutAmt) {
              callback(new Error('申报金额不能小于实际收发货总金额'))
            } else {
              callback()
            }
          } else {
            callback()
          }
        } else {
          callback()
        }
      }
      return {
        activeTabName: 'headTab',
        areaCode: '', // 企业主管海关
        tableNames: 'codCusCustomsfec,codCusDistrictrel',
        dictionaryValue: 'DCL_TYPE,WHETHER_SIGN',
        emlNoList: [],
        optionDataSource: {},
        optionDictionary: {},
        pickerOptions: {
          disabledDate(time) {
            return time.getTime() < Date.now() - 8.64e7
          }
        },
        infoForm: {
          seqNo: '',
          seqNoReal: '',
          gcdNo: '',
          docType: this.docType,
          trfoutOriactNo: '',
          trfoutPlcCuscd: '',
          trfoutEtpsno: '',
          trfoutEtpsSccd: '',
          trfoutEtpsNm: '',
          trfoutEtpsInnerNo: '',
          trfoutDclEtpsno: '',
          trfoutDclEtpsSccd: '',
          trfoutDclEtpsNm: '',
          trfoutEtpsConcErName: '',
          trfoutEtpsLinkErName: '',
          trfoutDclConcErName: '',
          trfoutDstcd: '',
          trfoutCtrtNo: '',
          trfinPlcCuscd: '',
          trfinEtpsno: '',
          trfinEtpsSccd: '',
          trfinEtpsNm: '',
          trfinEtpsConcNameTel: '',
          trfinDstcd: '',
          contrEtpsConcErName: '',
          validDate: '',
          allTrfoutMarkcd: '0',
          actlvyAmt: '',
          levyBlAmt: '',
          actTrfinAmt: '',
          actTrfoutAmt: '',
          trfoutGoods: '',
          trfinGoods: '',
          inputCopNo: '',
          inputEtpsSccd: '',
          inputCopName: '',
          dclTypecd: '',
          rmk: '',
          dclTime: '',
          inputDate: '',
          chgTmsCnt: 0,
          dataType: '',
          oid: ''
        },
        rules: {
          seqNoReal: [],
          trfoutOriactNo: [noEmpty],
          trfoutPlcCuscd: [noEmpty],
          trfoutEtpsInnerNo: [noEmpty],
          trfoutEtpsno: [noEmpty],
          trfoutDclEtpsno: [noEmpty],
          trfoutDclEtpsNm: [noEmpty],
          trfoutEtpsConcErName: [noEmpty],
          trfoutEtpsLinkErName: [noEmpty],
          trfoutDclConcErName: [noEmpty],
          trfoutDstcd: [noEmpty],
          trfinPlcCuscd: [noEmpty],
          trfinDstcd: [noEmpty],
          trfinEtpsNm: [noEmpty],
          trfinEtpsConcNameTel: [noEmpty],
          contrEtpsConcErName: [noEmpty],
          validDate: [noEmpty],
          trfoutGoods: [noEmpty],
          trfinGoods: [noEmpty],
          levyBlAmt: [{ validator: this.$utils.ckDec19N5, trigger: 'blur' }, {
            validator: cklevyBlAmtOthers,
            trigger: 'blur'
          }],
          inputCopNo: [noEmpty],
          inputEtpsSccd: [noEmpty],
          inputCopName: [noEmpty],
        },
      }
    },
    props: {
      docType: {// 手账册标志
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
      },
    },
    watch: {
      activeTabName: function (newV, oldV) {
        if (newV === 'fileTab') {
          this.$refs.fileTab.getData()
        }
      }
    },
    computed: {
      pageOptypeText: function () {
        return {
          'add': '新增',
          'edit': '修改',
          'view': '查阅',
          'change': '变更',
        }[this.pageOptype] || ''
      },
      innerNodisabled: function () {
        if (this.optype !== 'add') {
          if (this.optype === 'view') {
            return true
          } else {
            return this.retChannel
          }
        } else {
          return false
        }
      },
    },
    methods: {
      // 初始化参数
      initParams() {
        this.areaCode = this.$store.getters.userInfo.areaCode
        this.pageOptype = this.optype
        if (this.pageOptype === 'change') {
          this.rules.seqNoReal.push(noEmpty)
        }
      },
      initDropdown() {
        const docTypecdObj = {
          A1301: '1',
          A1302: '2',
        }
        common.getEmlNoList(docTypecdObj[this.docType]).then(res => {
          if (res.data) {
            this.emlNoList = res.data
          }
        })
        common.getDataSource(this.tableNames).then(res => {
          this.optionDataSource = res.data
        })
        common.getDictionary(this.dictionaryValue).then(res => {
          this.optionDictionary = res.data
        })
      },
      setDefalut() {
        const copEnt = this.$store.getters.userInfo.copEnt
        // 委托方信息默认取企业基本信息
        this.infoForm.trfoutEtpsno = copEnt.tradeCode
        // 委托申报方信息默认取企业基本信息
        this.infoForm.trfoutDclEtpsno = copEnt.tradeCode
        this.handleCopNoBlur('trfoutEtpsno')
        this.handleCopNoBlur('trfoutDclEtpsno')
        // this.infoForm.trfoutEtpsConcErName = copEnt.telCo
        // this.infoForm.trfoutEtpsLinkErName = this.$store.getters.userInfo.telephone
        // this.infoForm.trfoutDclConcErName = this.$store.getters.userInfo.telephone
        // 录入方信息默认取企业基本信息
        this.infoForm.inputCopNo = copEnt.tradeCode
        this.infoForm.inputEtpsSccd = copEnt.copGbCode
        this.infoForm.inputCopName = copEnt.entName
        // 申报类型默认备案
        this.infoForm.dclTypecd = '1'
        this.infoForm.dclTime = this.$utils.dateFormat(Date.now(), 'yyyy-MM-dd')
        this.infoForm.inputDate = this.$utils.dateFormat(Date.now(), 'yyyy-MM-dd')
        // 获取企业内部编号
        common.getBillCode(this.areaCode, this.docType, 'copNo').then(res => {
          this.infoForm.trfoutEtpsInnerNo = res.data
        })
      },
      initFormData() {
        if (this.pageOptype === 'change') {
          api.getChgData(this.oid).then(res => {
            if (res.data) {
              for (let key in this.infoForm) {
                if (key === 'inputDate') {
                  this.infoForm[key] = res.data.createTime
                } else {
                  this.infoForm[key] = res.data[key]
                }
              }
            }
          })
        }
        api.viewApplyBscList(this.oid, this.tabType).then(res => {
          if (res.data) {
            for (let key in this.infoForm) {
              if (key === 'inputDate') {
                this.infoForm[key] = res.data.createTime
              } else {
                this.infoForm[key] = res.data[key]
              }
            }
          }
        })
      },
      initFormByData(data) {
        if (data) {
          for (let key in this.infoForm) {
            this.infoForm[key] = data[key]
          }
        }
      },
      // 暂存事件
      handleSave() {
        this.$confirm('确认保存' + this.infoTitle + '?', '保存', { type: 'warning' })
          .then(() => {
            this.$refs.infoForm.validate((valid, errorFiled) => {
              if (valid) {
                if (this.infoForm.oid) {
                  api.updateApplyBscList(this.infoForm).then(res => {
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
                    }
                  }).then(res => {
                    if (this.infoForm.seqNo) {
                      api.addApplyBscList(this.infoForm).then(res => {
                        this.$message({
                          type: 'success',
                          message: '暂存成功'
                        })
                        this.initFormByData(res.data)
                        this.pageOptype = 'edit'
                      })
                    }
                  }).catch(err => {
                    this.$message({
                      type: 'success',
                      message: err.message
                    })
                  })
                }
              }
            })
          })
      },
      // 申报事件
      handleSubmit() {
        this.$refs.infoForm.validate((valid, errorFiled) => {
          if (valid) {
            const isTd = this.retChannel ? (this.retChannel.indexOf('退单') > -1) : false
            if (isTd) {
              this.$confirm('该单据之前被退过单，请先至单一窗口删除该单后再重新申报，直接申报可能会造成企业端数据和单一窗口不一致，请确认是否继续？确认则继续申报操作，否则不处理', '提示', { type: 'warning' }).then(() => {
                api.submitApplyBscList(this.infoForm).then(res => {
                  this.$message({
                    type: 'success',
                    message: '申报成功'
                  })
                  this.goBack()
                })
              })
            } else {
              if (this.infoForm.oid) {
                api.submitApplyBscList(this.infoForm).then(res => {
                  this.$message({
                    type: 'success',
                    message: '申报成功'
                  })
                  this.goBack()
                })
              }
            }
          }
        })
      },
      // 手册下根据委托方底账编号带出委托方地区代码
      handleTrfoutOriactNoChange() {
        if (this.docType === 'A1302' && this.infoForm.trfoutOriactNo) {
          common.getNptsInfoByEmlNo(this.infoForm.trfoutOriactNo).then(res => {
            if (res.data) {
              this.infoForm.trfoutDstcd = res.data.rcvgdEtpsDtcd
            }
          })
        }
      },
      // 企业编码字段失去焦点事件
      handleCopNoBlur(field) {
        if (this.infoForm[field]) {
          let params = {
            tradeCode: this.infoForm[field]
          }
          common.getEntInfo(params).then(res => {
            if (res.data) {
              const data = res.data
              const concNameTel = `${res.data.lawMan} ${res.data.telCo}` // 法人/电话
              const concErName = `${res.data.contacCo} ${res.data.telCo}` // 联系人/电话
              if (field === 'trfinEtpsno') { // 承揽方海关编码
                this.infoForm.trfinPlcCuscd = data.customsCode
                this.infoForm.trfinDstcd = data.districtCode
                this.infoForm.trfinEtpsSccd = data.copGbCode
                this.infoForm.trfinEtpsNm = data.entName
                this.infoForm.trfinEtpsConcNameTel = concNameTel
                this.infoForm.contrEtpsConcErName = concErName
              } else if (field === 'inputCopNo') { // 录入单位编码
                this.infoForm.inputEtpsSccd = data.copGbCode
                this.infoForm.inputCopName = data.entName
              } else if (field === 'trfoutDclEtpsno') { // 申报单位编码
                this.infoForm.trfoutDclEtpsSccd = data.copGbCode
                this.infoForm.trfoutDclEtpsNm = data.entName
                this.infoForm.trfoutDclConcErName = concErName
              } else if (field === 'trfoutEtpsno') {
                this.infoForm.trfoutPlcCuscd = data.customsCode
                this.infoForm.trfoutEtpsSccd = data.copGbCode
                this.infoForm.trfoutEtpsNm = data.entName
                this.infoForm.trfoutEtpsConcErName = concNameTel
                this.infoForm.trfoutEtpsLinkErName = concErName
              }
            }
          })
        }
      },
      // 打印事件
      handlePrint() {
        const tabObj = {
          Bsc: '1',
          CusBsc: '2',
          HisBsc: '3'
        }
        api.printApplyBscList(this.infoForm.oid, tabObj[this.tabType]).then(res => {
        })
      },
      // 表单点击事件（清除验证）
      handFiledClick(e, str) {
        let aim = e.srcElement || e.target
        if (aim.className === 'el-form-item__error') {
          this.$refs[str].clearValidate()
          this.$refs[str].$el.querySelector('input').focus()
        }
      },
      handleValidate(prop, isValid, errMsg) {
        if (!isValid && errMsg) {
          const errMsgTip = document.createElement('div')
          errMsgTip.innerText = errMsg
          errMsgTip.id = prop + '_error-tip'
          errMsgTip.className = 'error-tip bounceIn'
          const tipI = document.createElement('i')
          errMsgTip.appendChild(tipI)
          this.$refs[prop].$el.querySelector('.el-form-item__content').appendChild(errMsgTip)
          setTimeout(function () {
            errMsgTip.className = 'error-tip bounceOut'
          }, 2700)
          setTimeout(function () {
            if (navigator.userAgent.indexOf('Trident') > -1) {
              errMsgTip.removeNode(true)
            } else {
              errMsgTip.remove()
            }
          }, 3000)
        }
      },
      // 返回
      goBack() {
        this.$emit('handleInfoBack')
      },
    },
    created() {
      this.initParams()
    },
    mounted() {
      this.$nextTick(function () {
        this.initDropdown()
        if (this.oid && this.pageOptype !== 'add') {
          this.initFormData()
        } else if (this.pageOptype === 'add') {
          this.setDefalut()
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